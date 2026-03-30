import { BrowserWindow, Menu, app, shell, session } from "electron";
import { spawn } from "node:child_process";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readFile } from "node:fs/promises";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const CONFIG_PATH = path.join(REPO_ROOT, "kitstudio.config.json");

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

async function loadConfig() {
  let config = {};
  try {
    config = safeJsonParse(await readFile(CONFIG_PATH, "utf8"), {}) || {};
  } catch {
    config = {};
  }

  const host = process.env.KITSTUDIO_HOST || config.host || "127.0.0.1";
  const portRaw = Number.parseInt(process.env.KITSTUDIO_PORT || config.port || "39001", 10);
  const port = Number.isFinite(portRaw) ? portRaw : 39001;
  return { host, port };
}

function httpGetOk(url, { timeoutMs = 1500 } = {}) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      res.resume();
      resolve(res.statusCode >= 200 && res.statusCode < 300);
    });
    req.on("error", () => resolve(false));
    req.setTimeout(timeoutMs, () => {
      try {
        req.destroy();
      } catch {
        // ignore
      }
      resolve(false);
    });
  });
}

async function waitForHealth(healthUrl, { timeoutMs = 15000 } = {}) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    // eslint-disable-next-line no-await-in-loop
    const ok = await httpGetOk(healthUrl, { timeoutMs: 1200 });
    if (ok) {
      return true;
    }
    // eslint-disable-next-line no-await-in-loop
    await new Promise((r) => setTimeout(r, 200));
  }
  return false;
}

function isAllowedScheme(value) {
  const scheme = safeText(value).toLowerCase();
  return (
    scheme === "http:" ||
    scheme === "https:" ||
    scheme === "data:" ||
    scheme === "blob:" ||
    scheme === "devtools:"
  );
}

function isAllowedUrl(value, { allowedOrigin }) {
  const raw = safeText(value);
  if (!raw) {
    return false;
  }

  let parsed = null;
  try {
    parsed = new URL(raw);
  } catch {
    return false;
  }

  if (!isAllowedScheme(parsed.protocol)) {
    return false;
  }

  if (parsed.protocol === "http:" || parsed.protocol === "https:") {
    return parsed.origin === allowedOrigin;
  }

  // data/blob/devtools/file are allowed here; remote navigation is blocked by origin check above.
  return true;
}

function installSecurityGuards({ allowedOrigin }) {
  const s = session.defaultSession;

  s.setPermissionCheckHandler(() => false);
  s.setPermissionRequestHandler((_webContents, _permission, callback) => callback(false));
  s.setDevicePermissionHandler(() => false);

  s.on("will-download", (event, item) => {
    const url = safeText(item?.getURL?.());
    if (!url) {
      event.preventDefault();
      try {
        item?.cancel?.();
      } catch {
        // ignore
      }
      return;
    }

    // Allow local blob/data downloads (e.g. session export) but block remote http(s) downloads.
    try {
      const parsed = new URL(url);
      if ((parsed.protocol === "http:" || parsed.protocol === "https:") && parsed.origin !== allowedOrigin) {
        event.preventDefault();
        try {
          item?.cancel?.();
        } catch {
          // ignore
        }
      }
    } catch {
      event.preventDefault();
      try {
        item?.cancel?.();
      } catch {
        // ignore
      }
    }
  });

  s.webRequest.onBeforeRequest((details, callback) => {
    // Block remote navigation/resources in frames/fetches. Allow only our devtools origin for http(s).
    if (!isAllowedUrl(details?.url, { allowedOrigin })) {
      callback({ cancel: true });
      return;
    }
    callback({ cancel: false });
  });
}

function createMainWindow({ baseUrl, allowedOrigin }) {
  const win = new BrowserWindow({
    title: "KitStudio",
    width: 1440,
    height: 900,
    minWidth: 1100,
    minHeight: 720,
    backgroundColor: "#0b1220",
    show: false,
    webPreferences: {
      sandbox: true,
      contextIsolation: true,
      nodeIntegration: false,
      webSecurity: true,
      allowRunningInsecureContent: false,
      webviewTag: false
    }
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isAllowedUrl(url, { allowedOrigin })) {
      return { action: "allow" };
    }
    try {
      void shell.openExternal(url);
    } catch {
      // ignore
    }
    return { action: "deny" };
  });

  win.webContents.on("will-navigate", (event, url) => {
    if (isAllowedUrl(url, { allowedOrigin })) {
      return;
    }
    event.preventDefault();
    try {
      void shell.openExternal(url);
    } catch {
      // ignore
    }
  });

  win.webContents.on("will-frame-navigate", (event, url) => {
    if (isAllowedUrl(url, { allowedOrigin })) {
      return;
    }
    event.preventDefault();
  });

  win.once("ready-to-show", () => win.show());
  void win.loadURL(baseUrl);
  return win;
}

let serverProc = null;

async function ensureServer({ baseUrl, healthUrl }) {
  const alreadyRunning = await httpGetOk(healthUrl, { timeoutMs: 800 });
  if (alreadyRunning) {
    return { started: false };
  }

  const nodeBinary = safeText(process.env.KITSTUDIO_NODE) || "node";
  const serverScript = path.join(REPO_ROOT, "src", "server.mjs");

  serverProc = spawn(nodeBinary, [serverScript], {
    cwd: REPO_ROOT,
    env: { ...process.env },
    stdio: "inherit"
  });

  const ok = await waitForHealth(healthUrl, { timeoutMs: 20000 });
  if (!ok) {
    throw new Error(`KitStudio server did not become healthy: ${healthUrl}`);
  }

  return { started: true };
}

async function main() {
  const { host, port } = await loadConfig();
  const baseUrl = `http://${host}:${port}/`;
  const healthUrl = `${baseUrl}api/health`;
  const allowedOrigin = new URL(baseUrl).origin;

  await app.whenReady();

  Menu.setApplicationMenu(null);
  installSecurityGuards({ allowedOrigin });
  await ensureServer({ baseUrl, healthUrl });

  createMainWindow({ baseUrl, allowedOrigin });

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow({ baseUrl, allowedOrigin });
    }
  });
}

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("before-quit", () => {
  try {
    serverProc?.kill?.();
  } catch {
    // ignore
  }
});

main().catch((error) => {
  console.error(error);
  app.quit();
});
