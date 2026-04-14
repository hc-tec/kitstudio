import http from "node:http";
import path from "node:path";
import { createHash, randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";
import { pipeline } from "node:stream/promises";
import fs from "node:fs";
import { mkdir, readFile, readdir, rename, rm, stat, writeFile } from "node:fs/promises";
import yazl from "yazl";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA_ROOT = path.join(REPO_ROOT, ".kitstudio-data");
const FILESTORE_DIR = path.join(DATA_ROOT, "filestore");
const FILESTORE_INDEX_PATH = path.join(FILESTORE_DIR, "index.json");
const KIT_PACKAGES_DIR = path.join(DATA_ROOT, "kit-packages");
const MAX_FILE_BYTES = 25 * 1024 * 1024;
const MAX_RESPONSE_BYTES = 512 * 1024;
const ATTACH_EVENT_LIMIT = 600;
const ATTACH_PAIR_CODE_TTL_SECONDS = 10 * 60;
const ATTACH_PAIR_TOKEN_TTL_SECONDS = 7 * 24 * 60 * 60;
const ATTACH_PAIR_CODE_MAX = 200;
const ATTACH_PAIR_TOKEN_MAX = 200;
const KIT_PACKAGE_MAX_BYTES = 96 * 1024 * 1024;
const SERVER_STARTED_AT_EPOCH_MS = Date.now();
const SERVER_STARTED_AT_ISO = new Date(SERVER_STARTED_AT_EPOCH_MS).toISOString();

const ATTACH_AUTH_CTX_KEY = "__kitstudioAttachAuth";

let fileIndex = {};
let lastE2EEcho = null;
let attachEventSeq = 0;
const attachEventsByChannel = new Map();
const attachClients = new Set();
const attachPairCodes = new Map();
const attachPairTokens = new Map();
const kitPackageBuilds = new Map();
let serverMeta = { name: "kit-studio", version: null, gitCommit: null };

function safeJsonParse(raw, fallback = null) {
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function safeText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isCapabilityAllowed(config, capability) {
  const name = safeText(capability);
  if (!name) {
    return true;
  }

  const allow = config?.capabilities?.allow;
  const deny = config?.capabilities?.deny;

  if (Array.isArray(deny) && deny.includes(name)) {
    return false;
  }

  if (Array.isArray(allow) && allow.length > 0) {
    return allow.includes(name);
  }

  return true;
}

function resolveMaybeRelative(baseDir, value) {
  if (typeof value !== "string" || !value.trim()) {
    return null;
  }
  const trimmed = value.trim();
  if (path.isAbsolute(trimmed)) {
    return trimmed;
  }
  return path.resolve(baseDir, trimmed);
}

async function loadConfig() {
  const configPath = path.join(REPO_ROOT, "kitstudio.config.json");
  let config = {};
  try {
    config = safeJsonParse(await readFile(configPath, "utf8"), {});
  } catch {
    config = {};
  }

  const host = process.env.KITSTUDIO_HOST || config.host || "127.0.0.1";
  const port = Number.parseInt(process.env.KITSTUDIO_PORT || config.port || "39001", 10);

  const mounts = config.mounts && typeof config.mounts === "object" ? config.mounts : {};
  const functionKitsRoot =
    resolveMaybeRelative(
      REPO_ROOT,
      process.env.KITSTUDIO_FUNCTION_KITS_ROOT || mounts.functionKitsRoot || "../../../function-kits"
    ) ?? null;
  const runtimeSdkRoot =
    resolveMaybeRelative(
      REPO_ROOT,
      process.env.KITSTUDIO_RUNTIME_SDK_ROOT || mounts.runtimeSdkRoot || "../../../function-kit-runtime-sdk"
    ) ?? null;

  const attach = config.attach && typeof config.attach === "object" ? config.attach : {};
  const token = safeText(process.env.KITSTUDIO_ATTACH_TOKEN || attach.token) || null;
  const allowOrigins = Array.isArray(attach.allowOrigins) ? attach.allowOrigins.map((v) => safeText(v)).filter(Boolean) : null;
  const allowClientIds = Array.isArray(attach.allowClientIds) ? attach.allowClientIds.map((v) => safeText(v)).filter(Boolean) : null;
  const allowKitIds = Array.isArray(attach.allowKitIds) ? attach.allowKitIds.map((v) => safeText(v)).filter(Boolean) : null;

  const capabilities = config.capabilities && typeof config.capabilities === "object" ? config.capabilities : {};
  const capAllow = Array.isArray(capabilities.allow) ? capabilities.allow.map((v) => safeText(v)).filter(Boolean) : null;
  const capDeny = Array.isArray(capabilities.deny) ? capabilities.deny.map((v) => safeText(v)).filter(Boolean) : null;

  return {
    host,
    port: Number.isFinite(port) ? port : 39001,
    mounts: {
      functionKitsRoot,
      runtimeSdkRoot
    },
    attach: {
      token,
      allowOrigins: allowOrigins && allowOrigins.length ? allowOrigins : null,
      allowClientIds: allowClientIds && allowClientIds.length ? allowClientIds : null,
      allowKitIds: allowKitIds && allowKitIds.length ? allowKitIds : null
    },
    capabilities: {
      allow: capAllow && capAllow.length ? capAllow : null,
      deny: capDeny && capDeny.length ? capDeny : null
    }
  };
}

async function loadServerMeta() {
  let meta = { name: "kit-studio", version: null, gitCommit: null };

  try {
    const pkgRaw = await readFile(path.join(REPO_ROOT, "package.json"), "utf8");
    const pkg = safeJsonParse(pkgRaw, {}) || {};
    meta = {
      ...meta,
      name: safeText(pkg.name) || meta.name,
      version: safeText(pkg.version) || null
    };
  } catch {
    // ignore
  }

  try {
    const headRaw = await readFile(path.join(REPO_ROOT, ".git", "HEAD"), "utf8");
    const head = safeText(headRaw);
    if (head.startsWith("ref:")) {
      const refPath = head.slice(4).trim();
      if (refPath) {
        const refRaw = await readFile(path.join(REPO_ROOT, ".git", refPath), "utf8");
        const sha = safeText(refRaw);
        if (sha) {
          meta.gitCommit = sha;
        }
      }
    } else if (head) {
      meta.gitCommit = head;
    }
  } catch {
    // ignore
  }

  return meta;
}

function guessContentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  switch (ext) {
    case ".html":
      return "text/html; charset=utf-8";
    case ".js":
    case ".mjs":
      return "text/javascript; charset=utf-8";
    case ".css":
      return "text/css; charset=utf-8";
    case ".json":
      return "application/json; charset=utf-8";
    case ".svg":
      return "image/svg+xml";
    case ".png":
      return "image/png";
    case ".webp":
      return "image/webp";
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".ico":
      return "image/x-icon";
    case ".txt":
    case ".md":
      return "text/plain; charset=utf-8";
    default:
      return "application/octet-stream";
  }
}

function normalizePathname(value) {
  const decoded = decodeURIComponent(value || "/");
  const normalized = decoded.replace(/\\/g, "/");
  if (!normalized.startsWith("/")) {
    return `/${normalized}`;
  }
  return normalized;
}

function isWithin(childPath, parentPath) {
  const rel = path.relative(parentPath, childPath);
  return rel && !rel.startsWith("..") && !path.isAbsolute(rel);
}

function buildKitBridgeInjectionScript() {
  return (
    "\n" +
    "<script>\n" +
    "(function(){\n" +
    "  if (globalThis.__KITSTUDIO_BRIDGE__) return;\n" +
    "  globalThis.__KITSTUDIO_BRIDGE__ = true;\n" +
    "  var params = new URLSearchParams(location.search);\n" +
    "  var enabled = params.get('__kitstudio') === '1' || params.has('__kitstudio');\n" +
    "  if (!enabled) return;\n" +
    "  var channelId = params.get('__kitstudioChannel') || 'default';\n" +
    "  var wrapperKey = '__kitstudioEnvelope';\n" +
    "  function postToParent(envelope){\n" +
    "    try { parent.postMessage({ channelId: channelId, __kitstudioEnvelope: envelope }, location.origin); }\n" +
    "    catch (e) { parent.postMessage({ channelId: channelId, __kitstudioEnvelope: envelope }, '*'); }\n" +
    "  }\n" +
    "  globalThis.FunctionKitHost = {\n" +
    "    postMessage: function(envelope){ postToParent(envelope); },\n" +
    "    addEventListener: function(type, handler){ /* Runtime SDK also uses __FUNCTION_KIT_HOST_BRIDGE__.dispatchEnvelope */ }\n" +
    "  };\n" +
    "  window.addEventListener('message', function(event){\n" +
    "    var data = event && event.data;\n" +
    "    if (!data || data.channelId !== channelId || !data[wrapperKey]) return;\n" +
    "    var envelope = data[wrapperKey];\n" +
    "    var dispatch = globalThis.__FUNCTION_KIT_HOST_BRIDGE__ && globalThis.__FUNCTION_KIT_HOST_BRIDGE__.dispatchEnvelope;\n" +
    "    if (typeof dispatch === 'function') { dispatch(envelope); return; }\n" +
    "    (globalThis.__FUNCTION_KIT_PENDING_HOST_ENVELOPES__ = globalThis.__FUNCTION_KIT_PENDING_HOST_ENVELOPES__ || []).push(envelope);\n" +
    "  });\n" +
    "})();\n" +
    "</script>\n"
  );
}

function injectHtmlBeforeHeadClose(html, injection) {
  const lower = html.toLowerCase();
  const idx = lower.lastIndexOf("</head>");
  if (idx === -1) {
    return injection + html;
  }
  return html.slice(0, idx) + injection + html.slice(idx);
}

async function listKits(functionKitsRoot) {
  if (!functionKitsRoot) {
    return [];
  }
  let entries = [];
  try {
    entries = await readdir(functionKitsRoot, { withFileTypes: true });
  } catch {
    return [];
  }

  const kitIds = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) {
      continue;
    }
    const kitId = entry.name;
    const manifestPath = path.join(functionKitsRoot, kitId, "manifest.json");
    try {
      const manifestStat = await stat(manifestPath);
      if (manifestStat.isFile()) {
        kitIds.push(kitId);
      }
    } catch {
      // ignore
    }
  }
  kitIds.sort();
  return kitIds;
}

const KIT_ID_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,127}$/;
const KIT_PACKAGE_EXCLUDED_DIRS = new Set(["tests", "test", "tools", "skill", "skills", "node_modules", ".git", ".idea", ".vscode", "e2e"]);
const KIT_PACKAGE_EXCLUDED_FILES = new Set([".DS_Store", "Thumbs.db"]);

function isValidKitId(value) {
  const text = safeText(value);
  return Boolean(text) && KIT_ID_PATTERN.test(text);
}

function kitPackageZipPath(kitId) {
  return path.join(KIT_PACKAGES_DIR, `${kitId}.zip`);
}

function kitPackageMetaPath(kitId) {
  return path.join(KIT_PACKAGES_DIR, `${kitId}.json`);
}

async function readKitManifest(functionKitsRoot, kitId) {
  const manifestPath = path.join(functionKitsRoot, kitId, "manifest.json");
  try {
    const raw = await readFile(manifestPath, "utf8");
    const parsed = safeJsonParse(raw, null);
    if (isPlainObject(parsed)) {
      return parsed;
    }
  } catch {
    // ignore
  }
  return null;
}

async function readKitPackageMeta(kitId) {
  const metaPath = kitPackageMetaPath(kitId);
  try {
    const raw = await readFile(metaPath, "utf8");
    const parsed = safeJsonParse(raw, null);
    if (isPlainObject(parsed) && safeText(parsed.kitId) === kitId) {
      return parsed;
    }
  } catch {
    // ignore
  }
  return null;
}

async function computeSha256Hex(filePath) {
  return new Promise((resolve, reject) => {
    const hash = createHash("sha256");
    const stream = fs.createReadStream(filePath);
    stream.on("error", reject);
    stream.on("data", (chunk) => hash.update(chunk));
    stream.on("end", () => resolve(hash.digest("hex")));
  });
}

async function collectKitPackageFiles(absDir, relDir, out) {
  let entries = [];
  try {
    entries = await readdir(absDir, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    const name = entry?.name;
    if (typeof name !== "string" || !name) {
      continue;
    }

    if (entry.isDirectory()) {
      if (KIT_PACKAGE_EXCLUDED_DIRS.has(name)) {
        continue;
      }
      await collectKitPackageFiles(path.join(absDir, name), path.join(relDir, name), out);
      continue;
    }

    if (!entry.isFile()) {
      continue;
    }

    if (KIT_PACKAGE_EXCLUDED_FILES.has(name)) {
      continue;
    }

    if (/^readme(\..+)?$/i.test(name)) {
      continue;
    }

    out.push({ absPath: path.join(absDir, name), relPath: path.join(relDir, name) });
  }
}

function toZipEntryPath(kitId, relPath) {
  const parts = String(relPath || "")
    .split(path.sep)
    .map((p) => safeText(p))
    .filter(Boolean);
  if (!parts.length) {
    return null;
  }
  if (parts.some((segment) => segment === "." || segment === "..")) {
    return null;
  }
  return [kitId, ...parts].join("/");
}

async function ensureKitPackageBuilt(functionKitsRoot, kitId, { force = false } = {}) {
  const normalizedKitId = safeText(kitId);
  if (!isValidKitId(normalizedKitId)) {
    return { ok: false, error: { code: "invalid_kit_id", message: "invalid kitId" } };
  }
  if (!functionKitsRoot) {
    return { ok: false, error: { code: "missing_function_kits_mount", message: "function-kits mount is not configured" } };
  }

  const existing = kitPackageBuilds.get(normalizedKitId);
  if (existing) {
    return existing;
  }

  const task = (async () => {
    await mkdir(KIT_PACKAGES_DIR, { recursive: true }).catch(() => {});

    const zipPath = kitPackageZipPath(normalizedKitId);
    const metaPath = kitPackageMetaPath(normalizedKitId);

    if (!force) {
      const meta = await readKitPackageMeta(normalizedKitId);
      const zipStat = await stat(zipPath).catch(() => null);
      if (meta && zipStat && zipStat.isFile() && safeText(meta.sha256)) {
        return { ok: true, meta, zipPath };
      }
    }

    const kitDir = path.join(functionKitsRoot, normalizedKitId);
    const manifestPath = path.join(kitDir, "manifest.json");
    const manifestStat = await stat(manifestPath).catch(() => null);
    if (!manifestStat || !manifestStat.isFile()) {
      return { ok: false, error: { code: "kit_not_found", message: "manifest.json not found" } };
    }

    const manifest = (await readKitManifest(functionKitsRoot, normalizedKitId)) || {};
    const name = safeText(manifest?.name) || normalizedKitId;
    const version = safeText(manifest?.version) || "";
    const updatedAt = new Date(Number.isFinite(manifestStat.mtimeMs) ? manifestStat.mtimeMs : Date.now()).toISOString();

    const files = [];
    await collectKitPackageFiles(kitDir, "", files);

    const zip = new yazl.ZipFile();
    for (const file of files) {
      const entryName = toZipEntryPath(normalizedKitId, file.relPath);
      if (!entryName) {
        continue;
      }
      zip.addFile(file.absPath, entryName);
    }

    const tmpPath = `${zipPath}.tmp-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
    try {
      const out = fs.createWriteStream(tmpPath);
      const pump = pipeline(zip.outputStream, out);
      zip.end();
      await pump;
      await rename(tmpPath, zipPath);
    } catch (error) {
      await rm(tmpPath, { force: true }).catch(() => {});
      throw error;
    }

    const zipStat = await stat(zipPath).catch(() => null);
    if (!zipStat || !zipStat.isFile()) {
      return { ok: false, error: { code: "zip_failed", message: "zip not generated" } };
    }

    const sizeBytes = zipStat.size;
    const sha256 = await computeSha256Hex(zipPath);
    const meta = {
      kitId: normalizedKitId,
      name,
      version,
      sizeBytes,
      sha256,
      updatedAt,
      generatedAt: new Date().toISOString(),
      zipUrl: `./${normalizedKitId}.zip`
    };

    if (sizeBytes > KIT_PACKAGE_MAX_BYTES) {
      meta.warning = { code: "zip_too_large", message: `zip size ${sizeBytes} exceeds ${KIT_PACKAGE_MAX_BYTES}` };
    }

    await writeFile(metaPath, JSON.stringify(meta, null, 2), "utf8");
    return { ok: true, meta, zipPath };
  })();

  kitPackageBuilds.set(normalizedKitId, task);
  try {
    return await task;
  } finally {
    kitPackageBuilds.delete(normalizedKitId);
  }
}

function sendJson(res, statusCode, body) {
  const json = JSON.stringify(body, null, 2);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(json);
}

function sendText(res, statusCode, body, contentType = "text/plain; charset=utf-8") {
  res.writeHead(statusCode, {
    "Content-Type": contentType,
    "Cache-Control": "no-store"
  });
  res.end(body);
}

async function readRequestBody(req, { maxBytes = 1024 * 1024 } = {}) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > maxBytes) {
      throw new Error(`Request body too large (>${maxBytes} bytes).`);
    }
    chunks.push(buf);
  }
  return Buffer.concat(chunks);
}

async function readJsonBody(req, { maxBytes = 1024 * 1024 } = {}) {
  const body = await readRequestBody(req, { maxBytes });
  const text = body.toString("utf8");
  const parsed = safeJsonParse(text, null);
  if (!parsed || typeof parsed !== "object") {
    throw new Error("Invalid JSON body.");
  }
  return parsed;
}

function nextId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

function clampNumber(value, min, max) {
  if (!Number.isFinite(value)) {
    return min;
  }
  return Math.min(max, Math.max(min, value));
}

function normalizeAiProviderConfig(input) {
  const kind = safeText(input?.kind) || "openai-compatible";
  const baseUrl = safeText(input?.baseUrl).replace(/\/+$/, "");
  const apiKey = typeof input?.apiKey === "string" ? input.apiKey.trim() : "";
  const model = safeText(input?.model);
  const timeoutMs = clampNumber(Number(input?.timeoutMs) || 60000, 1000, 300000);
  return {
    kind: kind === "openai-compatible" ? kind : "openai-compatible",
    baseUrl,
    apiKey,
    model,
    timeoutMs
  };
}

function normalizeAiProviderDescriptor(provider) {
  const normalized = normalizeAiProviderConfig(provider);
  return {
    kind: normalized.kind,
    baseUrl: normalized.baseUrl,
    model: normalized.model
  };
}

function buildOpenAiCompatibleChatUrl(baseUrl) {
  const normalized = safeText(baseUrl).replace(/\/+$/, "");
  if (!normalized) {
    return "";
  }
  if (/\/chat\/completions$/i.test(normalized)) {
    return normalized;
  }
  return `${normalized}/chat/completions`;
}

function normalizeAiMessageContent(content) {
  if (typeof content === "string") {
    return content;
  }
  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (typeof part === "string") {
          return part;
        }
        if (isPlainObject(part)) {
          if (typeof part.text === "string") {
            return part.text;
          }
          if (typeof part.content === "string") {
            return part.content;
          }
        }
        return "";
      })
      .filter(Boolean)
      .join("");
  }
  if (isPlainObject(content)) {
    return typeof content.text === "string" ? content.text : typeof content.content === "string" ? content.content : "";
  }
  return "";
}

function collectAiStringValues(value, out, depth = 2, limit = 80) {
  if (!Array.isArray(out) || out.length >= limit || depth < 0 || value == null) {
    return;
  }
  if (typeof value === "string") {
    const text = safeText(value);
    if (text) {
      out.push(text);
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item) => collectAiStringValues(item, out, depth - 1, limit));
    return;
  }
  if (isPlainObject(value)) {
    Object.values(value).forEach((item) => collectAiStringValues(item, out, depth - 1, limit));
  }
}

function pickAiRequestInputText(input) {
  if (!input) {
    return "";
  }
  if (typeof input === "string") {
    return safeText(input);
  }
  if (isPlainObject(input)) {
    const prioritizedKeys = [
      "text",
      "sourceText",
      "inputText",
      "selectionText",
      "clipboardText",
      "draft",
      "draftText",
      "content",
      "body",
      "originalText",
      "rawText",
      "message"
    ];
    for (const key of prioritizedKeys) {
      const candidate = safeText(input[key]);
      if (candidate) {
        return candidate;
      }
    }
  }
  const collected = [];
  collectAiStringValues(input, collected);
  return collected.sort((a, b) => b.length - a.length)[0] || "";
}

function buildMessagesFromAiRequestEnvelope(envelope) {
  const payload = isPlainObject(envelope?.payload) ? envelope.payload : {};
  const messages = [];
  const systemPrompt = safeText(payload?.systemPrompt);
  if (systemPrompt) {
    messages.push({ role: "system", content: systemPrompt });
  }

  if (Array.isArray(payload?.messages)) {
    payload.messages.forEach((message) => {
      if (!isPlainObject(message)) {
        return;
      }
      const role = safeText(message.role) || "user";
      const content = normalizeAiMessageContent(message.content);
      if (!safeText(content)) {
        return;
      }
      messages.push({ role, content });
    });
  }

  if (!messages.length || (messages.length === 1 && messages[0].role === "system")) {
    const prompt = safeText(payload?.prompt);
    const inputText = pickAiRequestInputText(payload?.input);
    const fallbackText = prompt || inputText || safeText(payload?.task?.title) || "Continue.";
    messages.push({ role: "user", content: fallbackText });
  }

  if (safeText(payload?.response?.type).toLowerCase() === "json") {
    const jsonInstruction = "Return a valid JSON object only.";
    if (messages[0]?.role === "system") {
      messages[0] = {
        ...messages[0],
        content: `${messages[0].content}\n\n${jsonInstruction}`.trim()
      };
    } else {
      messages.unshift({ role: "system", content: jsonInstruction });
    }
  }

  return messages;
}

function extractTextFromProviderChoice(choice) {
  if (!isPlainObject(choice)) {
    return "";
  }
  if (typeof choice.text === "string") {
    return choice.text;
  }
  if (isPlainObject(choice.message)) {
    return normalizeAiMessageContent(choice.message.content);
  }
  return "";
}

function parseJsonFromText(text) {
  const raw = typeof text === "string" ? text.trim() : "";
  if (!raw) {
    return null;
  }
  const direct = safeJsonParse(raw, null);
  if (direct && typeof direct === "object") {
    return direct;
  }
  const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fenced) {
    const parsed = safeJsonParse(String(fenced[1] || "").trim(), null);
    if (parsed && typeof parsed === "object") {
      return parsed;
    }
  }
  return null;
}

async function performAiProviderRequest({ provider, envelope }) {
  const normalizedProvider = normalizeAiProviderConfig(provider);
  if (!normalizedProvider.baseUrl || !normalizedProvider.apiKey || !normalizedProvider.model) {
    return {
      ok: false,
      error: {
        code: "ai_provider_not_configured",
        message: "provider requires baseUrl, apiKey, and model.",
        retryable: false
      }
    };
  }

  const payload = isPlainObject(envelope?.payload) ? envelope.payload : {};
  const wantsJson = safeText(payload?.response?.type).toLowerCase() === "json";
  const requestUrl = buildOpenAiCompatibleChatUrl(normalizedProvider.baseUrl);
  if (!requestUrl) {
    return {
      ok: false,
      error: {
        code: "ai_provider_invalid_base_url",
        message: "provider baseUrl is invalid.",
        retryable: false
      }
    };
  }

  const requestBody = {
    model: normalizedProvider.model,
    messages: buildMessagesFromAiRequestEnvelope(envelope)
  };
  if (wantsJson) {
    requestBody.response_format = { type: "json_object" };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), normalizedProvider.timeoutMs);
  try {
    const response = await fetch(requestUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${normalizedProvider.apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(requestBody),
      signal: controller.signal
    });

    const responseText = await response.text();
    const parsedBody = safeJsonParse(responseText, null);
    const headers = {};
    response.headers.forEach((value, name) => {
      headers[name] = value;
    });

    if (!response.ok) {
      return {
        ok: false,
        error: {
          code: "ai_provider_http_error",
          message: `provider returned ${response.status} ${response.statusText}`,
          retryable: response.status >= 500,
          details: {
            status: response.status,
            statusText: response.statusText,
            body: parsedBody || responseText.slice(0, 4000)
          }
        },
        providerRequest: {
          url: requestUrl,
          body: requestBody
        },
        providerResponse: {
          ok: response.ok,
          status: response.status,
          statusText: response.statusText,
          headers,
          body: parsedBody || responseText
        }
      };
    }

    if (!isPlainObject(parsedBody)) {
      return {
        ok: false,
        error: {
          code: "ai_provider_invalid_response",
          message: "provider returned non-JSON response.",
          retryable: false,
          details: {
            body: responseText.slice(0, 4000)
          }
        },
        providerRequest: {
          url: requestUrl,
          body: requestBody
        },
        providerResponse: {
          ok: response.ok,
          status: response.status,
          statusText: response.statusText,
          headers,
          body: responseText
        }
      };
    }

    const choice = Array.isArray(parsedBody.choices) ? parsedBody.choices[0] : null;
    const text = extractTextFromProviderChoice(choice);
    let output = null;

    if (wantsJson) {
      const json =
        (isPlainObject(choice?.message) && isPlainObject(choice.message.parsed) ? choice.message.parsed : null) || parseJsonFromText(text);
      if (!json) {
        return {
          ok: false,
          error: {
            code: "ai_provider_invalid_json_output",
            message: "provider did not return valid JSON output.",
            retryable: false,
            details: {
              text: text.slice(0, 4000)
            }
          },
          providerRequest: {
            url: requestUrl,
            body: requestBody
          },
          providerResponse: {
            ok: response.ok,
            status: response.status,
            statusText: response.statusText,
            headers,
            body: parsedBody
          }
        };
      }
      output = { type: "json", json };
    } else {
      output = { type: "text", text: text || "" };
    }

    return {
      ok: true,
      output,
      provider: normalizeAiProviderDescriptor(normalizedProvider),
      providerRequest: {
        url: requestUrl,
        body: requestBody
      },
      providerResponse: {
        ok: response.ok,
        status: response.status,
        statusText: response.statusText,
        headers,
        body: parsedBody
      }
    };
  } catch (error) {
    return {
      ok: false,
      error: {
        code: error?.name === "AbortError" ? "ai_provider_timeout" : "ai_provider_request_failed",
        message:
          error?.name === "AbortError"
            ? `provider timed out after ${normalizedProvider.timeoutMs} ms.`
            : `provider request failed: ${String(error?.message || error)}`,
        retryable: true
      },
      providerRequest: {
        url: requestUrl,
        body: requestBody
      },
      providerResponse: null
    };
  } finally {
    clearTimeout(timeout);
  }
}

function randomBase32(length) {
  const count = clampNumber(Number(length) || 0, 1, 64);
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const bytes = randomBytes(count);
  let out = "";
  for (let i = 0; i < count; i += 1) {
    out += alphabet[bytes[i] % alphabet.length];
  }
  return out;
}

function normalizeAttachPairCode(value) {
  const raw = safeText(value);
  if (!raw) {
    return null;
  }
  const normalized = raw.toUpperCase().replace(/\s+/g, "");
  const match = normalized.match(/^KS-?([A-Z2-7]{8})$/);
  if (!match) {
    return null;
  }
  return `KS-${match[1]}`;
}

function createAttachPairCode() {
  return `KS-${randomBase32(8)}`;
}

function createAttachPairToken() {
  return `ksp_${randomBytes(24).toString("hex")}`;
}

function pruneAttachPairSecrets(nowEpochMs = Date.now()) {
  for (const [code, entry] of attachPairCodes.entries()) {
    const expiresAtEpochMs = Number.isFinite(entry?.expiresAtEpochMs) ? entry.expiresAtEpochMs : 0;
    if (!expiresAtEpochMs || expiresAtEpochMs <= nowEpochMs) {
      attachPairCodes.delete(code);
    }
  }
  for (const [token, entry] of attachPairTokens.entries()) {
    const expiresAtEpochMs = Number.isFinite(entry?.expiresAtEpochMs) ? entry.expiresAtEpochMs : 0;
    if (!expiresAtEpochMs || expiresAtEpochMs <= nowEpochMs) {
      attachPairTokens.delete(token);
    }
  }
  while (attachPairCodes.size > ATTACH_PAIR_CODE_MAX) {
    const key = attachPairCodes.keys().next().value;
    if (!key) {
      break;
    }
    attachPairCodes.delete(key);
  }
  while (attachPairTokens.size > ATTACH_PAIR_TOKEN_MAX) {
    const key = attachPairTokens.keys().next().value;
    if (!key) {
      break;
    }
    attachPairTokens.delete(key);
  }
}

function getValidAttachPairToken(token) {
  const raw = safeText(token);
  if (!raw) {
    return null;
  }
  pruneAttachPairSecrets();
  const entry = attachPairTokens.get(raw);
  if (!entry) {
    return null;
  }
  const expiresAtEpochMs = Number.isFinite(entry?.expiresAtEpochMs) ? entry.expiresAtEpochMs : 0;
  if (!expiresAtEpochMs || expiresAtEpochMs <= Date.now()) {
    attachPairTokens.delete(raw);
    return null;
  }
  return entry;
}

function inferEnvelopeDirection(envelope) {
  if (!envelope || typeof envelope !== "object") {
    return null;
  }
  if (envelope.source === "function-kit-ui" && envelope.target === "host-adapter") {
    return "ui->host";
  }
  if (envelope.source === "host-adapter" && envelope.target === "function-kit-ui") {
    return "host->ui";
  }
  return null;
}

function normalizeAttachChannelId(value) {
  const text = safeText(value);
  if (!text) {
    return null;
  }
  return text.length > 160 ? text.slice(0, 160) : text;
}

function isAttachAllowed({ config, origin, clientId, envelope }) {
  const allowOrigins = config?.attach?.allowOrigins;
  const allowClientIds = config?.attach?.allowClientIds;
  const allowKitIds = config?.attach?.allowKitIds;

  if (Array.isArray(allowOrigins) && allowOrigins.length > 0) {
    if (!origin || !allowOrigins.includes(origin)) {
      return false;
    }
  }

  if (Array.isArray(allowClientIds) && allowClientIds.length > 0) {
    if (!clientId || !allowClientIds.includes(clientId)) {
      return false;
    }
  }

  if (Array.isArray(allowKitIds) && allowKitIds.length > 0) {
    const kitId = safeText(envelope?.kitId);
    if (!kitId || !allowKitIds.includes(kitId)) {
      return false;
    }
  }

  return true;
}

function getAttachTokenFromRequest(req, url) {
  const fromQuery = safeText(url?.searchParams?.get?.("token"));
  if (fromQuery) {
    return fromQuery;
  }

  const headerAuth = safeText(req?.headers?.authorization);
  if (headerAuth.toLowerCase().startsWith("bearer ")) {
    return safeText(headerAuth.slice(7));
  }

  const headerToken = safeText(req?.headers?.["x-kitstudio-token"]);
  if (headerToken) {
    return headerToken;
  }

  return null;
}

function getAttachAuthContext({ config, req, url, scope = "admin" }) {
  const expected = safeText(config?.attach?.token);
  if (!expected) {
    return { ok: true, kind: "open", token: null, pair: null };
  }

  const actual = getAttachTokenFromRequest(req, url);
  if (actual && actual === expected) {
    return { ok: true, kind: "admin", token: actual, pair: null };
  }

  if (scope === "write") {
    const pair = getValidAttachPairToken(actual);
    if (pair) {
      return { ok: true, kind: "pair", token: actual, pair };
    }
  }

  return { ok: false, kind: "unauthorized", token: actual || null, pair: null };
}

function requireAttachAuth({ config, req, res, url, scope = "admin" }) {
  const ctx = getAttachAuthContext({ config, req, url, scope });
  if (ctx.ok) {
    try {
      req[ATTACH_AUTH_CTX_KEY] = ctx;
    } catch {
      // ignore
    }
    return true;
  }

  sendJson(res, 401, {
    ok: false,
    error: {
      code: "attach_unauthorized",
      message: scope === "write" ? "attach endpoint requires a valid token (or a pairing token)." : "attach endpoint requires a valid token.",
      retryable: false
    }
  });
  return false;
}

function getAttachChannel(channelId) {
  const key = normalizeAttachChannelId(channelId);
  if (!key) {
    return null;
  }
  if (!attachEventsByChannel.has(key)) {
    attachEventsByChannel.set(key, { channelId: key, events: [] });
  }
  return attachEventsByChannel.get(key);
}

function recordAttachEvent(channelId, event) {
  const channel = getAttachChannel(channelId);
  if (!channel) {
    return;
  }
  channel.events.push(event);
  if (channel.events.length > ATTACH_EVENT_LIMIT) {
    channel.events.splice(0, channel.events.length - ATTACH_EVENT_LIMIT);
  }
}

function writeSse(res, eventName, data) {
  const payload = typeof data === "string" ? data : JSON.stringify(data);
  res.write(`event: ${eventName}\n`);
  payload
    .split(/\r?\n/)
    .forEach((line) => res.write(`data: ${line}\n`));
  res.write("\n");
}

function broadcastAttachEvent(event) {
  const dead = [];
  attachClients.forEach((client) => {
    if (!client || !client.res) {
      dead.push(client);
      return;
    }
    if (client.channelId && client.channelId !== event.channelId) {
      return;
    }
    try {
      writeSse(client.res, "envelope", event);
    } catch {
      dead.push(client);
    }
  });
  dead.forEach((client) => attachClients.delete(client));
}

function filestorePathForId(fileId) {
  return path.join(FILESTORE_DIR, `${fileId}.blob`);
}

async function loadFilestoreIndex() {
  await mkdir(FILESTORE_DIR, { recursive: true });
  try {
    const raw = await readFile(FILESTORE_INDEX_PATH, "utf8");
    const parsed = safeJsonParse(raw, {});
    fileIndex = isPlainObject(parsed) ? parsed : {};
  } catch {
    fileIndex = {};
  }
}

async function persistFilestoreIndex() {
  await mkdir(FILESTORE_DIR, { recursive: true });
  await writeFile(FILESTORE_INDEX_PATH, JSON.stringify(fileIndex, null, 2), "utf8");
}

function listFilestoreEntries() {
  const entries = Object.values(fileIndex)
    .filter((entry) => entry && typeof entry === "object" && typeof entry.fileId === "string")
    .sort((a, b) => {
      const at = Date.parse(a.createdAt || "") || 0;
      const bt = Date.parse(b.createdAt || "") || 0;
      return bt - at;
    });
  return entries;
}

async function streamToFile(req, filePath, { maxBytes } = {}) {
  await mkdir(FILESTORE_DIR, { recursive: true });

  return await new Promise((resolve, reject) => {
    const out = fs.createWriteStream(filePath, { flags: "wx" });
    let total = 0;
    let done = false;

    function finish(err, bytes) {
      if (done) {
        return;
      }
      done = true;
      if (err) {
        reject(err);
      } else {
        resolve(bytes);
      }
    }

    req.on("data", (chunk) => {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      total += buf.length;
      if (Number.isFinite(maxBytes) && maxBytes > 0 && total > maxBytes) {
        req.destroy(new Error(`File too large (>${maxBytes} bytes).`));
        out.destroy();
      }
    });
    req.on("error", (err) => finish(err));
    out.on("error", (err) => finish(err));
    out.on("finish", () => finish(null, total));

    req.pipe(out);
  });
}

function normalizeHeaderPairs(value) {
  if (Array.isArray(value)) {
    return value
      .map((entry) => (Array.isArray(entry) ? entry : null))
      .filter(Boolean)
      .map(([k, v]) => [safeText(String(k)), String(v ?? "")])
      .filter(([k]) => Boolean(k));
  }
  if (isPlainObject(value)) {
    return Object.entries(value)
      .map(([k, v]) => [safeText(k), String(v ?? "")])
      .filter(([k]) => Boolean(k));
  }
  return [];
}

async function readResponseBodyWithLimit(response, { maxBytes = MAX_RESPONSE_BYTES } = {}) {
  const stream = response && response.body;
  if (!stream || typeof stream.getReader !== "function") {
    const buf = Buffer.from(await response.arrayBuffer());
    const truncated = buf.length > maxBytes;
    const sliced = truncated ? buf.subarray(0, maxBytes) : buf;
    return { buffer: sliced, bytes: sliced.length, truncated };
  }

  const reader = stream.getReader();
  const chunks = [];
  let total = 0;
  let truncated = false;

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    if (!value) {
      continue;
    }
    const chunk = Buffer.from(value);
    if (total + chunk.length > maxBytes) {
      const take = Math.max(0, maxBytes - total);
      if (take > 0) {
        chunks.push(chunk.subarray(0, take));
        total += take;
      }
      truncated = true;
      try {
        await reader.cancel();
      } catch {
        // ignore
      }
      break;
    }
    chunks.push(chunk);
    total += chunk.length;
  }

  return { buffer: Buffer.concat(chunks), bytes: total, truncated };
}

async function performNetworkFetch({ url, init }) {
  const requestUrl = safeText(url);
  if (!requestUrl) {
    return {
      ok: false,
      error: {
        code: "network_fetch_invalid_payload",
        message: "network.fetch requires a non-empty url.",
        retryable: false,
        details: { url }
      }
    };
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(requestUrl);
  } catch (error) {
    return {
      ok: false,
      error: {
        code: "network_fetch_invalid_url",
        message: "network.fetch only supports absolute http/https URLs.",
        retryable: false,
        details: { url: requestUrl, error: String(error?.message || error) }
      }
    };
  }

  if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
    return {
      ok: false,
      error: {
        code: "network_fetch_invalid_url",
        message: "network.fetch only supports absolute http/https URLs.",
        retryable: false,
        details: { url: requestUrl, protocol: parsedUrl.protocol }
      }
    };
  }

  const normalizedInit = isPlainObject(init) ? init : {};
  const method = safeText(normalizedInit.method) || "GET";
  const followRedirects = normalizedInit.followRedirects !== false;
  const headersPairs = normalizeHeaderPairs(normalizedInit.headers);
  const headers = {};
  headersPairs.forEach(([k, v]) => {
    headers[k] = v;
  });

  let body = undefined;
  const bodyRef = normalizedInit.bodyRef && typeof normalizedInit.bodyRef === "object" ? normalizedInit.bodyRef : null;
  if (bodyRef && safeText(bodyRef.type).toLowerCase() === "file") {
    const fileId = safeText(bodyRef.fileId);
    if (!fileId) {
      return {
        ok: false,
        error: {
          code: "network_fetch_invalid_body_ref",
          message: "network.fetch init.bodyRef.fileId must be a non-empty string.",
          retryable: false,
          details: { bodyRef }
        }
      };
    }

    const entry = fileIndex[fileId];
    if (!entry) {
      return {
        ok: false,
        error: {
          code: "network_fetch_file_not_found",
          message: "network.fetch init.bodyRef.fileId not found.",
          retryable: false,
          details: { fileId }
        }
      };
    }

    const filePath = filestorePathForId(fileId);
    const stats = await stat(filePath).catch(() => null);
    if (!stats || !stats.isFile()) {
      return {
        ok: false,
        error: {
          code: "network_fetch_file_not_found",
          message: "network.fetch init.bodyRef.fileId not found.",
          retryable: false,
          details: { fileId }
        }
      };
    }
    if (Number.isFinite(stats.size) && stats.size > MAX_FILE_BYTES) {
      return {
        ok: false,
        error: {
          code: "network_fetch_body_too_large",
          message: `network.fetch bodyRef is too large (${stats.size} bytes).`,
          retryable: false,
          details: { fileId, sizeBytes: stats.size, maxBytes: MAX_FILE_BYTES }
        }
      };
    }

    body = await readFile(filePath);

    if (!Object.keys(headers).some((name) => name.toLowerCase() === "content-type")) {
      const mime = safeText(entry.mimeType);
      if (mime) {
        headers["Content-Type"] = mime;
      }
    }
  } else if ("body" in normalizedInit && normalizedInit.body !== undefined && normalizedInit.body !== null) {
    const value = normalizedInit.body;
    if (typeof value === "string") {
      body = value;
    } else if (typeof value === "object") {
      body = JSON.stringify(value);
    } else {
      body = String(value);
    }
  }

  const controller = new AbortController();
  const timeoutMs = Number.isFinite(normalizedInit.timeoutMs) && normalizedInit.timeoutMs > 0 ? normalizedInit.timeoutMs : 60000;
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  const startedAt = Date.now();
  try {
    const resp = await fetch(requestUrl, {
      method,
      headers,
      body,
      redirect: followRedirects ? "follow" : "manual",
      signal: controller.signal
    });

    const { buffer, bytes, truncated } = await readResponseBodyWithLimit(resp, { maxBytes: MAX_RESPONSE_BYTES });
    const endedAt = Date.now();

    const responseHeaders = {};
    resp.headers.forEach((value, name) => {
      responseHeaders[name] = value;
    });

    return {
      ok: true,
      payload: {
        request: {
          url: requestUrl,
          method,
          headers: headersPairs
        },
        response: {
          ok: resp.ok,
          status: resp.status,
          statusText: resp.statusText,
          url: resp.url,
          redirected: resp.redirected,
          headers: responseHeaders,
          body: buffer.toString("utf8"),
          bodyBytes: bytes,
          bodyTruncated: truncated
        },
        timing: {
          startedAt,
          endedAt,
          durationMs: endedAt - startedAt
        }
      }
    };
  } catch (error) {
    const message =
      error?.name === "AbortError"
        ? `network.fetch timed out after ${timeoutMs} ms.`
        : `network.fetch failed: ${String(error?.message || error)}`;
    return {
      ok: false,
      error: {
        code: error?.name === "AbortError" ? "network_fetch_timeout" : "network_fetch_io_error",
        message,
        retryable: true,
        details: { url: requestUrl, kind: safeText(error?.name) || "Error" }
      }
    };
  } finally {
    clearTimeout(timeout);
  }
}

async function readFileForResponse(filePath) {
  const contentType = guessContentType(filePath);
  if (contentType.includes("charset=utf-8")) {
    return { contentType, body: await readFile(filePath, "utf8"), isText: true };
  }
  return { contentType, body: await readFile(filePath), isText: false };
}

async function serveFile(res, filePath, { injectKitBridge = false } = {}) {
  try {
    const { contentType, body, isText } = await readFileForResponse(filePath);
    let outputBody = body;
    if (injectKitBridge && isText && contentType.startsWith("text/html")) {
      outputBody = injectHtmlBeforeHeadClose(String(body), buildKitBridgeInjectionScript());
    }
    res.writeHead(200, {
      "Content-Type": contentType,
      "Cache-Control": "no-store"
    });
    res.end(outputBody);
  } catch (error) {
    sendText(res, 404, `Not found: ${String(error?.message || error)}`);
  }
}

function resolveMountedPath(mountRoot, requestPath) {
  const clean = requestPath.replace(/^\/+/, "");
  const fsPath = path.resolve(mountRoot, clean);
  if (fsPath === mountRoot) {
    return null;
  }
  if (!isWithin(fsPath, mountRoot)) {
    return null;
  }
  return fsPath;
}

const config = await loadConfig();
serverMeta = await loadServerMeta();
await loadFilestoreIndex();

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${config.host}:${config.port}`);
  const pathname = normalizePathname(url.pathname);

  if (pathname === "/api/health") {
    return sendJson(res, 200, {
      ok: true,
      now: new Date().toISOString(),
      startedAt: SERVER_STARTED_AT_ISO,
      startedAtEpochMs: SERVER_STARTED_AT_EPOCH_MS,
      server: {
        name: serverMeta.name,
        version: serverMeta.version,
        gitCommit: serverMeta.gitCommit
      },
      attach: {
        channels: attachEventsByChannel.size,
        clients: attachClients.size,
        seq: attachEventSeq,
        eventLimit: ATTACH_EVENT_LIMIT,
        authRequired: Boolean(config.attach.token),
        pairing: {
          codes: attachPairCodes.size,
          tokens: attachPairTokens.size,
          codeTtlSeconds: ATTACH_PAIR_CODE_TTL_SECONDS,
          tokenTtlSeconds: ATTACH_PAIR_TOKEN_TTL_SECONDS
        }
      },
      capabilities: {
        allow: config.capabilities?.allow || null,
        deny: config.capabilities?.deny || null
      }
    });
  }

  if (pathname === "/api/attach/pair/code" && req.method === "POST") {
    if (!requireAttachAuth({ config, req, res, url, scope: "admin" })) {
      return;
    }

    pruneAttachPairSecrets();

    try {
      const body = await readJsonBody(req, { maxBytes: 16 * 1024 });
      const codeTtlSecondsRaw = Number.parseInt(safeText(body?.codeTtlSeconds), 10);
      const tokenTtlSecondsRaw = Number.parseInt(safeText(body?.tokenTtlSeconds), 10);
      const codeTtlSeconds = Number.isFinite(codeTtlSecondsRaw)
        ? clampNumber(codeTtlSecondsRaw, 60, 60 * 60)
        : ATTACH_PAIR_CODE_TTL_SECONDS;
      const tokenTtlSeconds = Number.isFinite(tokenTtlSecondsRaw)
        ? clampNumber(tokenTtlSecondsRaw, 5 * 60, 30 * 24 * 60 * 60)
        : ATTACH_PAIR_TOKEN_TTL_SECONDS;

      let code = null;
      for (let i = 0; i < 8; i += 1) {
        const candidate = createAttachPairCode();
        if (!attachPairCodes.has(candidate)) {
          code = candidate;
          break;
        }
      }
      if (!code) {
        return sendJson(res, 500, {
          ok: false,
          error: { code: "attach_pair_code_failed", message: "Failed to generate pairing code.", retryable: true }
        });
      }

      const nowEpochMs = Date.now();
      const expiresAtEpochMs = nowEpochMs + codeTtlSeconds * 1000;
      attachPairCodes.set(code, {
        code,
        createdAtEpochMs: nowEpochMs,
        expiresAtEpochMs,
        tokenTtlSeconds
      });
      pruneAttachPairSecrets();

      return sendJson(res, 200, {
        ok: true,
        code,
        expiresAtEpochMs,
        expiresAt: new Date(expiresAtEpochMs).toISOString(),
        codeTtlSeconds,
        tokenTtlSeconds
      });
    } catch (error) {
      return sendJson(res, 400, {
        ok: false,
        error: {
          code: "attach_invalid_request",
          message: String(error?.message || error || "invalid request"),
          retryable: false
        }
      });
    }
  }

  if (pathname === "/api/attach/pair/claim" && req.method === "POST") {
    pruneAttachPairSecrets();

    try {
      const body = await readJsonBody(req, { maxBytes: 32 * 1024 });
      const code = normalizeAttachPairCode(body?.code);
      if (!code) {
        return sendJson(res, 400, {
          ok: false,
          error: { code: "attach_invalid_pair_code", message: "pair.claim requires a valid code.", retryable: false }
        });
      }

      const entry = attachPairCodes.get(code);
      if (!entry) {
        return sendJson(res, 404, {
          ok: false,
          error: { code: "attach_pair_code_not_found", message: "pairing code not found (expired or used).", retryable: false }
        });
      }

      const nowEpochMs = Date.now();
      const expiresAtEpochMs = Number.isFinite(entry?.expiresAtEpochMs) ? entry.expiresAtEpochMs : 0;
      if (!expiresAtEpochMs || expiresAtEpochMs <= nowEpochMs) {
        attachPairCodes.delete(code);
        return sendJson(res, 404, {
          ok: false,
          error: { code: "attach_pair_code_expired", message: "pairing code expired.", retryable: false }
        });
      }

      attachPairCodes.delete(code);

      const origin = safeText(body?.origin) || null;
      const clientId = safeText(body?.clientId) || null;

      const token = createAttachPairToken();
      const tokenTtlSeconds = clampNumber(Number(entry?.tokenTtlSeconds) || ATTACH_PAIR_TOKEN_TTL_SECONDS, 5 * 60, 30 * 24 * 60 * 60);
      const tokenExpiresAtEpochMs = nowEpochMs + tokenTtlSeconds * 1000;
      attachPairTokens.set(token, {
        token,
        createdAtEpochMs: nowEpochMs,
        expiresAtEpochMs: tokenExpiresAtEpochMs,
        origin,
        clientId,
        scope: "write"
      });
      pruneAttachPairSecrets();

      return sendJson(res, 200, {
        ok: true,
        token,
        scope: "write",
        expiresAtEpochMs: tokenExpiresAtEpochMs,
        expiresAt: new Date(tokenExpiresAtEpochMs).toISOString(),
        origin,
        clientId
      });
    } catch (error) {
      return sendJson(res, 400, {
        ok: false,
        error: {
          code: "attach_invalid_request",
          message: String(error?.message || error || "invalid request"),
          retryable: false
        }
      });
    }
  }

  if (pathname === "/api/attach/history" && req.method === "GET") {
    if (!requireAttachAuth({ config, req, res, url, scope: "admin" })) {
      return;
    }
    const channelId = normalizeAttachChannelId(url.searchParams.get("channelId"));
    const limitRaw = Number.parseInt(url.searchParams.get("limit") || "120", 10);
    const limit = Number.isFinite(limitRaw) ? Math.min(600, Math.max(1, limitRaw)) : 120;
    const channel = getAttachChannel(channelId);
    const events = channel?.events ? channel.events.slice(-limit) : [];
    return sendJson(res, 200, { ok: true, channelId: channelId || null, events });
  }

  if (pathname === "/api/attach/channels" && req.method === "GET") {
    if (!requireAttachAuth({ config, req, res, url, scope: "admin" })) {
      return;
    }
    const limitRaw = Number.parseInt(url.searchParams.get("limit") || "50", 10);
    const limit = Number.isFinite(limitRaw) ? Math.min(200, Math.max(1, limitRaw)) : 50;

    const channels = [];
    for (const channel of attachEventsByChannel.values()) {
      if (!channel || !channel.channelId || !Array.isArray(channel.events)) {
        continue;
      }
      const last = channel.events.length ? channel.events[channel.events.length - 1] : null;
      channels.push({
        channelId: channel.channelId,
        eventCount: channel.events.length,
        lastReceivedAtEpochMs: Number.isFinite(last?.receivedAtEpochMs) ? last.receivedAtEpochMs : null,
        lastReceivedAt: safeText(last?.receivedAt) || null,
        lastOrigin: safeText(last?.origin) || null,
        lastClientId: safeText(last?.clientId) || null,
        lastDirection: safeText(last?.direction) || null,
        lastKitId: safeText(last?.envelope?.kitId) || null,
        lastSurface: safeText(last?.envelope?.surface) || null,
        lastType: safeText(last?.envelope?.type) || null
      });
    }

    channels.sort((a, b) => (b.lastReceivedAtEpochMs || 0) - (a.lastReceivedAtEpochMs || 0));

    return sendJson(res, 200, { ok: true, channels: channels.slice(0, limit) });
  }

  if (pathname === "/api/attach/channel" && req.method === "DELETE") {
    if (!requireAttachAuth({ config, req, res, url, scope: "admin" })) {
      return;
    }
    const channelId = normalizeAttachChannelId(url.searchParams.get("channelId"));
    if (!channelId) {
      return sendJson(res, 400, {
        ok: false,
        error: {
          code: "attach_invalid_channel",
          message: "attach.channel requires channelId.",
          retryable: false
        }
      });
    }

    const channel = getAttachChannel(channelId);
    if (channel) {
      channel.events = [];
    }
    return sendJson(res, 200, { ok: true, channelId });
  }

  if (pathname === "/api/attach/stream" && req.method === "GET") {
    if (!requireAttachAuth({ config, req, res, url, scope: "admin" })) {
      return;
    }
    const channelId = normalizeAttachChannelId(url.searchParams.get("channelId")) || null;
    res.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-store",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no"
    });

    res.write(`: kitstudio attach stream connected (${new Date().toISOString()})\n\n`);

    const client = { res, channelId };
    attachClients.add(client);

    const pingHandle = setInterval(() => {
      try {
        res.write(`: ping ${Date.now()}\n\n`);
      } catch {
        attachClients.delete(client);
        clearInterval(pingHandle);
      }
    }, 25000);

    req.on("close", () => {
      attachClients.delete(client);
      clearInterval(pingHandle);
    });

    return;
  }

  if (pathname === "/api/attach/envelope" && req.method === "POST") {
    if (!requireAttachAuth({ config, req, res, url, scope: "write" })) {
      return;
    }
    try {
      const body = await readJsonBody(req, { maxBytes: 2 * 1024 * 1024 });
      const envelope = body.envelope;
      if (!isPlainObject(envelope)) {
        return sendJson(res, 400, {
          ok: false,
          error: {
            code: "attach_invalid_envelope",
            message: "attach.envelope requires a JSON object envelope.",
            retryable: false
          }
        });
      }

      const origin = safeText(body.origin) || null;
      const clientId = safeText(body.clientId) || null;

      const authCtx = req?.[ATTACH_AUTH_CTX_KEY];
      if (authCtx?.kind === "pair") {
        if (!origin || !clientId) {
          return sendJson(res, 400, {
            ok: false,
            error: {
              code: "attach_pair_token_requires_identity",
              message: "pairing token requires origin and clientId in request body.",
              retryable: false
            }
          });
        }
        const boundOrigin = safeText(authCtx?.pair?.origin) || null;
        const boundClientId = safeText(authCtx?.pair?.clientId) || null;
        if (boundOrigin && boundOrigin !== origin) {
          return sendJson(res, 403, {
            ok: false,
            error: { code: "attach_pair_token_origin_mismatch", message: "pairing token origin mismatch.", retryable: false }
          });
        }
        if (boundClientId && boundClientId !== clientId) {
          return sendJson(res, 403, {
            ok: false,
            error: { code: "attach_pair_token_client_mismatch", message: "pairing token clientId mismatch.", retryable: false }
          });
        }
      }

      let channelId = normalizeAttachChannelId(body.channelId) || normalizeAttachChannelId(url.searchParams.get("channelId"));
      if (!channelId) {
        const kitId = safeText(envelope.kitId);
        const clientShort = clientId ? clientId.replace(/-/g, "").slice(0, 8) : "";
        if (origin && kitId && clientShort) {
          channelId = normalizeAttachChannelId(`${origin}:${kitId}@${clientShort}`);
        } else if (origin && kitId) {
          channelId = normalizeAttachChannelId(`${origin}:${kitId}`);
        }
      }
      if (!channelId) {
        return sendJson(res, 400, {
          ok: false,
          error: {
            code: "attach_invalid_channel",
            message: "attach.envelope requires a non-empty channelId (or origin+clientId+envelope.kitId to derive one).",
            retryable: false
          }
        });
      }

      const directionRaw = safeText(body.direction) || inferEnvelopeDirection(envelope);
      const direction = directionRaw === "ui->host" || directionRaw === "host->ui" ? directionRaw : null;
      if (!direction) {
        return sendJson(res, 400, {
          ok: false,
          error: {
            code: "attach_invalid_direction",
            message: "attach.envelope requires direction=ui->host|host->ui (or inferable source/target).",
            retryable: false,
            details: { direction: body.direction ?? null, source: envelope.source ?? null, target: envelope.target ?? null }
          }
        });
      }

      if (!isAttachAllowed({ config, origin, clientId, envelope })) {
        return sendJson(res, 403, {
          ok: false,
          error: {
            code: "attach_forbidden",
            message: "attach.envelope is not allowed by server allowlist.",
            retryable: false
          }
        });
      }

      attachEventSeq += 1;
      const event = {
        eventId: nextId("attach"),
        seq: attachEventSeq,
        receivedAt: new Date().toISOString(),
        receivedAtEpochMs: Date.now(),
        channelId,
        origin,
        clientId,
        direction,
        envelope
      };

      recordAttachEvent(channelId, event);
      broadcastAttachEvent(event);

      return sendJson(res, 200, { ok: true, eventId: event.eventId });
    } catch (error) {
      return sendJson(res, 400, {
        ok: false,
        error: {
          code: "attach_invalid_request",
          message: String(error?.message || error || "invalid request"),
          retryable: false
        }
      });
    }
  }

  if (pathname === "/api/e2e/echo/last") {
    if (req.method === "DELETE") {
      lastE2EEcho = null;
      return sendJson(res, 200, { ok: true });
    }
    return sendJson(res, 200, { ok: true, last: lastE2EEcho });
  }

  if (pathname === "/api/e2e/echo") {
    const headerContentType = req.headers["content-type"];
    const contentType = safeText(Array.isArray(headerContentType) ? headerContentType[0] : headerContentType) || null;
    try {
      const body = await readRequestBody(req, { maxBytes: MAX_FILE_BYTES });
      lastE2EEcho = {
        at: new Date().toISOString(),
        method: req.method || "GET",
        contentType,
        bodyBytes: body.length
      };
      return sendJson(res, 200, {
        ok: true,
        method: req.method || "GET",
        contentType,
        bodyBytes: body.length
      });
    } catch (error) {
      return sendJson(res, 400, {
        ok: false,
        error: {
          code: "e2e_echo_failed",
          message: String(error?.message || error || "e2e echo failed"),
          retryable: false
        }
      });
    }
  }

  if (pathname === "/api/e2e/delay") {
    const msRaw = Number.parseInt(url.searchParams.get("ms") || "", 10);
    const delayMs = Number.isFinite(msRaw) ? clampNumber(msRaw, 0, 20000) : 2500;
    const headerContentType = req.headers["content-type"];
    const contentType = safeText(Array.isArray(headerContentType) ? headerContentType[0] : headerContentType) || null;
    try {
      const body = await readRequestBody(req, { maxBytes: MAX_FILE_BYTES });
      await new Promise((resolve) => setTimeout(resolve, delayMs));
      lastE2EEcho = {
        at: new Date().toISOString(),
        method: req.method || "GET",
        contentType,
        bodyBytes: body.length,
        delayedMs: delayMs
      };
      return sendJson(res, 200, {
        ok: true,
        delayedMs: delayMs,
        method: req.method || "GET",
        contentType,
        bodyBytes: body.length
      });
    } catch (error) {
      return sendJson(res, 400, {
        ok: false,
        error: {
          code: "e2e_delay_failed",
          message: String(error?.message || error || "e2e delay failed"),
          retryable: false
        }
      });
    }
  }

  if (pathname === "/api/files" && req.method === "GET") {
    if (!isCapabilityAllowed(config, "files")) {
      return sendJson(res, 403, {
        ok: false,
        error: {
          code: "capability_forbidden",
          message: "files API is disabled by server config.",
          retryable: false
        }
      });
    }
    return sendJson(res, 200, { ok: true, files: listFilestoreEntries() });
  }

  if (pathname === "/api/files" && req.method === "POST") {
    if (!isCapabilityAllowed(config, "files")) {
      return sendJson(res, 403, {
        ok: false,
        error: {
          code: "capability_forbidden",
          message: "files API is disabled by server config.",
          retryable: false
        }
      });
    }
    const headerName = req.headers["x-kitstudio-file-name"];
    const headerMime = req.headers["x-kitstudio-file-mime"];
    let name = safeText(Array.isArray(headerName) ? headerName[0] : headerName) || "file";
    try {
      name = decodeURIComponent(name);
    } catch {
      // ignore
    }
    const mimeType = safeText(Array.isArray(headerMime) ? headerMime[0] : headerMime) || "application/octet-stream";

    const fileId = nextId("file");
    const filePath = filestorePathForId(fileId);

    try {
      const bytes = await streamToFile(req, filePath, { maxBytes: MAX_FILE_BYTES });
      const entry = {
        fileId,
        name,
        mimeType,
        sizeBytes: bytes,
        createdAt: new Date().toISOString()
      };
      fileIndex[fileId] = entry;
      await persistFilestoreIndex();
      return sendJson(res, 200, { ok: true, file: entry });
    } catch (error) {
      await rm(filePath, { force: true }).catch(() => {});
      return sendJson(res, 400, {
        ok: false,
        error: {
          code: "files_upload_failed",
          message: String(error?.message || error || "upload failed"),
          retryable: true,
          details: { maxBytes: MAX_FILE_BYTES }
        }
      });
    }
  }

  if (pathname.startsWith("/api/files/")) {
    if (!isCapabilityAllowed(config, "files")) {
      return sendJson(res, 403, {
        ok: false,
        error: {
          code: "capability_forbidden",
          message: "files API is disabled by server config.",
          retryable: false
        }
      });
    }
    const fileId = safeText(pathname.slice("/api/files/".length));
    if (!fileId) {
      return sendJson(res, 404, { ok: false, error: { code: "file_not_found", message: "file not found" } });
    }

    const entry = fileIndex[fileId];
    const filePath = filestorePathForId(fileId);
    if (!entry) {
      return sendJson(res, 404, { ok: false, error: { code: "file_not_found", message: "file not found" } });
    }

    if (req.method === "DELETE") {
      delete fileIndex[fileId];
      await rm(filePath, { force: true }).catch(() => {});
      await persistFilestoreIndex().catch(() => {});
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === "GET") {
      const stats = await stat(filePath).catch(() => null);
      if (!stats || !stats.isFile()) {
        return sendJson(res, 404, { ok: false, error: { code: "file_not_found", message: "file not found" } });
      }
      res.writeHead(200, {
        "Content-Type": safeText(entry.mimeType) || "application/octet-stream",
        "Cache-Control": "no-store",
        "Content-Length": String(stats.size),
        "Content-Disposition": `attachment; filename=\"${String(entry.name || "file").replaceAll("\"", "_")}\"`
      });
      fs.createReadStream(filePath).pipe(res);
      return;
    }

    return sendJson(res, 405, { ok: false, error: { code: "method_not_allowed", message: "method not allowed" } });
  }

  if (pathname === "/api/network/fetch" && req.method === "POST") {
    if (!isCapabilityAllowed(config, "network.fetch")) {
      return sendJson(res, 403, {
        ok: false,
        error: {
          code: "capability_forbidden",
          message: "network.fetch is disabled by server config.",
          retryable: false
        }
      });
    }
    try {
      const body = await readJsonBody(req, { maxBytes: 2 * 1024 * 1024 });
      const result = await performNetworkFetch({ url: body.url, init: body.init });
      if (!result.ok) {
        return sendJson(res, 400, result);
      }
      return sendJson(res, 200, result);
    } catch (error) {
      return sendJson(res, 400, {
        ok: false,
        error: {
          code: "network_fetch_invalid_request",
          message: String(error?.message || error || "invalid request"),
          retryable: false
        }
      });
    }
  }

  if (pathname === "/api/ai/request" && req.method === "POST") {
    if (!isCapabilityAllowed(config, "ai.request")) {
      return sendJson(res, 403, {
        ok: false,
        error: {
          code: "capability_forbidden",
          message: "ai.request is disabled by server config.",
          retryable: false
        }
      });
    }
    try {
      const body = await readJsonBody(req, { maxBytes: 2 * 1024 * 1024 });
      const provider = normalizeAiProviderConfig(body?.provider);
      const envelope = isPlainObject(body?.envelope) ? body.envelope : null;
      if (!envelope) {
        return sendJson(res, 400, {
          ok: false,
          error: {
            code: "ai_request_invalid_payload",
            message: "body.envelope is required.",
            retryable: false
          }
        });
      }

      const result = await performAiProviderRequest({ provider, envelope });
      if (!result.ok) {
        return sendJson(res, 400, {
          ok: false,
          error: result.error,
          providerRequest: result.providerRequest || null,
          providerResponse: result.providerResponse || null
        });
      }

      return sendJson(res, 200, {
        ok: true,
        output: result.output,
        provider: result.provider,
        providerRequest: result.providerRequest,
        providerResponse: result.providerResponse
      });
    } catch (error) {
      return sendJson(res, 400, {
        ok: false,
        error: {
          code: "ai_request_invalid_request",
          message: String(error?.message || error || "invalid request"),
          retryable: false
        }
      });
    }
  }

  if (pathname === "/api/kit-packages" && req.method === "GET") {
    if (!isCapabilityAllowed(config, "kit-packages")) {
      return sendJson(res, 403, {
        ok: false,
        error: {
          code: "capability_forbidden",
          message: "kit-packages API is disabled by server config.",
          retryable: false
        }
      });
    }
    const mountRoot = config.mounts.functionKitsRoot;
    if (!mountRoot) {
      return sendJson(res, 200, { packages: [], errors: ["function-kits mount is not configured"] });
    }

    const kitIds = await listKits(mountRoot);
    const packages = [];
    const errors = [];

    for (const kitId of kitIds) {
      try {
        const manifest = await readKitManifest(mountRoot, kitId);
        const name = safeText(manifest?.name) || kitId;
        const version = safeText(manifest?.version) || "";
        const meta = await readKitPackageMeta(kitId);

        const entry = {
          kitId,
          name,
          version,
          zipUrl: `./${kitId}.zip`
        };

        if (meta) {
          if (Number.isFinite(meta.sizeBytes)) {
            entry.sizeBytes = meta.sizeBytes;
          }
          const sha = safeText(meta.sha256);
          if (sha) {
            entry.sha256 = sha;
          }
          const updatedAt = safeText(meta.updatedAt);
          if (updatedAt) {
            entry.updatedAt = updatedAt;
          }
        } else {
          const manifestPath = path.join(mountRoot, kitId, "manifest.json");
          const manifestStat = await stat(manifestPath).catch(() => null);
          if (manifestStat && manifestStat.isFile() && Number.isFinite(manifestStat.mtimeMs)) {
            entry.updatedAt = new Date(manifestStat.mtimeMs).toISOString();
          }
        }

        packages.push(entry);
      } catch (error) {
        errors.push({ kitId, message: String(error?.message || error || "unknown") });
      }
    }

    return sendJson(res, 200, errors.length ? { packages, errors } : { packages });
  }

  if (pathname.startsWith("/api/kit-packages/") && req.method === "GET") {
    if (!isCapabilityAllowed(config, "kit-packages")) {
      return sendJson(res, 403, {
        ok: false,
        error: {
          code: "capability_forbidden",
          message: "kit-packages API is disabled by server config.",
          retryable: false
        }
      });
    }
    const mountRoot = config.mounts.functionKitsRoot;
    if (!mountRoot) {
      return sendText(res, 500, "function-kits mount is not configured");
    }

    const rest = pathname.slice("/api/kit-packages/".length);
    const wantsZip = rest.endsWith(".zip");
    const wantsJson = rest.endsWith(".json");
    if (!wantsZip && !wantsJson) {
      return sendText(res, 404, "Not found");
    }

    const rawId = rest.slice(0, wantsZip ? -4 : -5);
    let kitId = "";
    try {
      kitId = safeText(decodeURIComponent(rawId));
    } catch {
      kitId = safeText(rawId);
    }

    if (!isValidKitId(kitId)) {
      return sendJson(res, 400, { ok: false, error: { code: "invalid_kit_id", message: "invalid kitId" } });
    }

    try {
      const force = url.searchParams.get("force") === "1";
      const built = await ensureKitPackageBuilt(mountRoot, kitId, { force });
      if (!built.ok) {
        const status = built.error?.code === "kit_not_found" ? 404 : 500;
        return sendJson(res, status, { ok: false, error: built.error });
      }

      if (wantsJson) {
        return sendJson(res, 200, built.meta);
      }

      const zipStat = await stat(built.zipPath).catch(() => null);
      if (!zipStat || !zipStat.isFile()) {
        return sendJson(res, 500, { ok: false, error: { code: "zip_missing", message: "zip not found" } });
      }

      res.writeHead(200, {
        "Content-Type": "application/zip",
        "Cache-Control": "no-store",
        "Content-Length": String(zipStat.size),
        "Content-Disposition": `attachment; filename=\"${kitId}.zip\"`
      });
      fs.createReadStream(built.zipPath).pipe(res);
      return;
    } catch (error) {
      return sendJson(res, 500, { ok: false, error: { code: "zip_failed", message: String(error?.message || error) } });
    }
  }

  if (pathname === "/api/kits") {
    const kits = await listKits(config.mounts.functionKitsRoot);
    return sendJson(res, 200, {
      kits,
      mounts: {
        functionKitsRoot: config.mounts.functionKitsRoot,
        runtimeSdkRoot: config.mounts.runtimeSdkRoot
      }
    });
  }

  if (pathname === "/" || pathname === "/index.html") {
    return serveFile(res, path.join(REPO_ROOT, "web", "index.html"));
  }

  if (pathname.startsWith("/web/")) {
    const localPath = resolveMountedPath(path.join(REPO_ROOT, "web"), pathname.slice("/web/".length));
    if (!localPath) {
      return sendText(res, 404, "Not found");
    }
    return serveFile(res, localPath);
  }

  if (pathname.startsWith("/function-kits/")) {
    const mountRoot = config.mounts.functionKitsRoot;
    if (!mountRoot) {
      return sendText(res, 500, "function-kits mount is not configured");
    }
    const localPath = resolveMountedPath(mountRoot, pathname.slice("/function-kits/".length));
    if (!localPath) {
      return sendText(res, 404, "Not found");
    }

    const shouldInject =
      pathname.endsWith(".html") && (url.searchParams.get("__kitstudio") === "1" || url.searchParams.has("__kitstudio"));
    return serveFile(res, localPath, { injectKitBridge: shouldInject });
  }

  if (pathname.startsWith("/function-kit-runtime-sdk/")) {
    const mountRoot = config.mounts.runtimeSdkRoot;
    if (!mountRoot) {
      return sendText(res, 500, "runtime sdk mount is not configured");
    }
    const localPath = resolveMountedPath(mountRoot, pathname.slice("/function-kit-runtime-sdk/".length));
    if (!localPath) {
      return sendText(res, 404, "Not found");
    }
    return serveFile(res, localPath);
  }

  return sendText(res, 404, "Not found");
});

server.listen(config.port, config.host, () => {
  const address = server.address();
  const display =
    typeof address === "string"
      ? address
      : address && typeof address === "object"
        ? `http://${address.address}:${address.port}/`
        : `http://${config.host}:${config.port}/`;

  console.log(`[kit-studio] listening: ${display}`);
  if (serverMeta.version || serverMeta.gitCommit) {
    console.log(`[kit-studio] version  : ${serverMeta.version || "-"} (${(serverMeta.gitCommit || "-").slice(0, 12)})`);
  }
  console.log(`[kit-studio] function-kits: ${config.mounts.functionKitsRoot || "(not configured)"}`);
  console.log(`[kit-studio] runtime-sdk : ${config.mounts.runtimeSdkRoot || "(not configured)"}`);
});
