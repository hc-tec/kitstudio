const elements = {
  kitSelect: document.getElementById("kitSelect"),
  openKitButton: document.getElementById("openKitButton"),
  reloadKitButton: document.getElementById("reloadKitButton"),
  clearLogButton: document.getElementById("clearLogButton"),
  exportSessionButton: document.getElementById("exportSessionButton"),
  importSessionButton: document.getElementById("importSessionButton"),
  importSessionFile: document.getElementById("importSessionFile"),
  exportWorkspaceButton: document.getElementById("exportWorkspaceButton"),
  importWorkspaceButton: document.getElementById("importWorkspaceButton"),
  importWorkspaceFile: document.getElementById("importWorkspaceFile"),
  serverVersion: document.getElementById("serverVersion"),
  themeSelect: document.getElementById("themeSelect"),
  runnerPresetSelect: document.getElementById("runnerPresetSelect"),
  runnerScaleSelect: document.getElementById("runnerScaleSelect"),
  keyboardMockSelect: document.getElementById("keyboardMockSelect"),
  runnerStage: document.getElementById("runnerStage"),
  runnerViewport: document.getElementById("runnerViewport"),
  keyboardMock: document.getElementById("keyboardMock"),
  kitFrame: document.getElementById("kitFrame"),
  frameUrl: document.getElementById("frameUrl"),
  sessionChannel: document.getElementById("sessionChannel"),
  sessionKitId: document.getElementById("sessionKitId"),
  sessionSurface: document.getElementById("sessionSurface"),
  sessionId: document.getElementById("sessionId"),
  fixtureModeCheckbox: document.getElementById("fixtureModeCheckbox"),
  remoteChannelInput: document.getElementById("remoteChannelInput"),
  remoteConnectButton: document.getElementById("remoteConnectButton"),
  remoteDisconnectButton: document.getElementById("remoteDisconnectButton"),
  remoteAttachStatus: document.getElementById("remoteAttachStatus"),
  remoteModeSelect: document.getElementById("remoteModeSelect"),
  remoteAttachModeHint: document.getElementById("remoteAttachModeHint"),
  remoteAttachAdvanced: document.getElementById("remoteAttachAdvanced"),
  remoteTokenInput: document.getElementById("remoteTokenInput"),
  remoteGeneratePairCodeButton: document.getElementById("remoteGeneratePairCodeButton"),
  remotePairCodeInput: document.getElementById("remotePairCodeInput"),
  remoteCopyPairCodeButton: document.getElementById("remoteCopyPairCodeButton"),
  remotePairCodeHint: document.getElementById("remotePairCodeHint"),
  remoteCopySseUrlButton: document.getElementById("remoteCopySseUrlButton"),
  remoteCopyPostExampleButton: document.getElementById("remoteCopyPostExampleButton"),
  remoteClearChannelButton: document.getElementById("remoteClearChannelButton"),
  remoteExportChannelButton: document.getElementById("remoteExportChannelButton"),
  remoteRefreshChannelsButton: document.getElementById("remoteRefreshChannelsButton"),
  remoteChannelsFilterInput: document.getElementById("remoteChannelsFilterInput"),
  remoteChannelsList: document.getElementById("remoteChannelsList"),
  packagesRefreshButton: document.getElementById("packagesRefreshButton"),
  packagesCopyCatalogUrlButton: document.getElementById("packagesCopyCatalogUrlButton"),
  packagesCatalogUrl: document.getElementById("packagesCatalogUrl"),
  packagesFilterInput: document.getElementById("packagesFilterInput"),
  packagesStatus: document.getElementById("packagesStatus"),
  packagesList: document.getElementById("packagesList"),
  permissionsList: document.getElementById("permissionsList"),
  grantAllButton: document.getElementById("grantAllButton"),
  revokeAllButton: document.getElementById("revokeAllButton"),
  syncPermissionsButton: document.getElementById("syncPermissionsButton"),
  contextEditor: document.getElementById("contextEditor"),
  syncContextButton: document.getElementById("syncContextButton"),
  resetContextButton: document.getElementById("resetContextButton"),
  paneLeft: document.getElementById("paneLeft"),
  leftGroupTabs: [...document.querySelectorAll('[data-left-kind="tab"][data-left-group]')],
  leftGroupSections: [...document.querySelectorAll('[data-left-kind="section"]')],
  targetInput: document.getElementById("targetInput"),
  clearTargetInputButton: document.getElementById("clearTargetInputButton"),
  workspaceSummary: document.getElementById("workspaceSummary"),
  permissionSummary: document.getElementById("permissionSummary"),
  networkSummary: document.getElementById("networkSummary"),
  remoteSummary: document.getElementById("remoteSummary"),
  hostCapabilitySummary: document.getElementById("hostCapabilitySummary"),
  hostInputStatusLine: document.getElementById("hostInputStatusLine"),
  targetInputState: document.getElementById("targetInputState"),
  observeStateSummary: document.getElementById("observeStateSummary"),
  interceptStateSummary: document.getElementById("interceptStateSummary"),
  composerStateSummary: document.getElementById("composerStateSummary"),
  hostInputHint: document.getElementById("hostInputHint"),
  composerPreview: document.getElementById("composerPreview"),
  simulateBindingInvokeButton: document.getElementById("simulateBindingInvokeButton"),
  simulateImeIntentButton: document.getElementById("simulateImeIntentButton"),
  hostToolsToggleButton: document.getElementById("hostToolsToggleButton"),
  hostToolsToggleMeta: document.getElementById("hostToolsToggleMeta"),
  hostToolsBar: document.getElementById("hostToolsBar"),
  tabNetworkCount: document.getElementById("tabNetworkCount"),
  tabFilesCount: document.getElementById("tabFilesCount"),
  tabTasksCount: document.getElementById("tabTasksCount"),
  tabs: [...document.querySelectorAll(".tab[data-panel]")],
  panels: [...document.querySelectorAll(".panel[data-panel]")],
  logFilterInput: document.getElementById("logFilterInput"),
  showUiToHostCheckbox: document.getElementById("showUiToHostCheckbox"),
  showHostToUiCheckbox: document.getElementById("showHostToUiCheckbox"),
  onlyErrorsCheckbox: document.getElementById("onlyErrorsCheckbox"),
  threadByReplyToCheckbox: document.getElementById("threadByReplyToCheckbox"),
  logList: document.getElementById("logList"),
  logDetails: document.getElementById("logDetails"),
  storageScopeSelect: document.getElementById("storageScopeSelect"),
  storageFilterInput: document.getElementById("storageFilterInput"),
  storagePushSyncButton: document.getElementById("storagePushSyncButton"),
  storageNewKeyInput: document.getElementById("storageNewKeyInput"),
  storageCreateKeyButton: document.getElementById("storageCreateKeyButton"),
  storageDeleteKeyButton: document.getElementById("storageDeleteKeyButton"),
  storageKeyList: document.getElementById("storageKeyList"),
  storageSelectedKey: document.getElementById("storageSelectedKey"),
  storageValueEditor: document.getElementById("storageValueEditor"),
  storageSaveValueButton: document.getElementById("storageSaveValueButton"),
  storageResetValueButton: document.getElementById("storageResetValueButton"),
  storageEditorHint: document.getElementById("storageEditorHint"),
  networkClearButton: document.getElementById("networkClearButton"),
  networkList: document.getElementById("networkList"),
  networkDetails: document.getElementById("networkDetails"),
  filesRefreshButton: document.getElementById("filesRefreshButton"),
  filesUploadButton: document.getElementById("filesUploadButton"),
  filesList: document.getElementById("filesList"),
  filesDetails: document.getElementById("filesDetails"),
  tasksSyncButton: document.getElementById("tasksSyncButton"),
  tasksClearButton: document.getElementById("tasksClearButton"),
  tasksList: document.getElementById("tasksList"),
  tasksDetails: document.getElementById("tasksDetails"),
  aiMockModeSelect: document.getElementById("aiMockModeSelect"),
  aiMockSaveLastButton: document.getElementById("aiMockSaveLastButton"),
  aiMockDeleteSelectedButton: document.getElementById("aiMockDeleteSelectedButton"),
  aiMockExportButton: document.getElementById("aiMockExportButton"),
  aiMockImportButton: document.getElementById("aiMockImportButton"),
  aiMockImportFile: document.getElementById("aiMockImportFile"),
  aiMockModeHint: document.getElementById("aiMockModeHint"),
  aiProviderKindSelect: document.getElementById("aiProviderKindSelect"),
  aiProviderBaseUrlInput: document.getElementById("aiProviderBaseUrlInput"),
  aiProviderApiKeyInput: document.getElementById("aiProviderApiKeyInput"),
  aiProviderModelInput: document.getElementById("aiProviderModelInput"),
  aiProviderTimeoutInput: document.getElementById("aiProviderTimeoutInput"),
  aiProviderSaveButton: document.getElementById("aiProviderSaveButton"),
  aiProviderResetButton: document.getElementById("aiProviderResetButton"),
  aiProviderStatus: document.getElementById("aiProviderStatus"),
  aiMockList: document.getElementById("aiMockList"),
  aiMockRecordNameInput: document.getElementById("aiMockRecordNameInput"),
  aiMockRecordEnabledCheckbox: document.getElementById("aiMockRecordEnabledCheckbox"),
  aiMockRecordNoteInput: document.getElementById("aiMockRecordNoteInput"),
  aiMockRecordMatch: document.getElementById("aiMockRecordMatch"),
  aiMockRequestViewer: document.getElementById("aiMockRequestViewer"),
  aiMockResponseViewer: document.getElementById("aiMockResponseViewer"),
  aiMockSaveEditButton: document.getElementById("aiMockSaveEditButton"),
  aiMockResetEditButton: document.getElementById("aiMockResetEditButton"),
  aiMockStatus: document.getElementById("aiMockStatus"),
  aiMockEditor: document.getElementById("aiMockEditor"),
  actionDialog: document.getElementById("actionDialog"),
  actionDialogTitle: document.getElementById("actionDialogTitle"),
  actionDialogBody: document.getElementById("actionDialogBody"),
  actionDialogCancel: document.getElementById("actionDialogCancel"),
  actionDialogConfirm: document.getElementById("actionDialogConfirm"),
  hostFilesInput: document.getElementById("hostFilesInput")
};

const PROTOCOL_VERSION = "1.0.0";
const WRAPPER_KEY = "__kitstudioEnvelope";
const THEME_STORAGE_KEY = "kitstudio.theme";
const LAST_KIT_STORAGE_KEY = "kitstudio.lastKitId";
const RUNNER_PRESET_STORAGE_KEY = "kitstudio.runnerPreset";
const RUNNER_SCALE_STORAGE_KEY = "kitstudio.runnerScale";
const KEYBOARD_MOCK_STORAGE_KEY = "kitstudio.keyboardMock";
const REMOTE_ATTACH_CHANNEL_STORAGE_KEY = "kitstudio.remoteAttach.channelId";
const REMOTE_ATTACH_MODE_STORAGE_KEY = "kitstudio.remoteAttach.mode";
const REMOTE_ATTACH_TOKEN_STORAGE_KEY = "kitstudio.remoteAttach.token";
const REMOTE_ATTACH_ORIGIN_DEVTOOLS = "kitstudio:devtools";
const STORE_KIT_SIM_STATE_STORAGE_KEY = "kitstudio.storeKit.simState";
const LEFT_PANE_GROUP_STORAGE_KEY = "kitstudio.leftPane.group";
const AI_MOCK_MODE_STORAGE_KEY = "kitstudio.aiMock.mode";
const AI_MOCK_RECORDS_STORAGE_KEY = "kitstudio.aiMock.records";
const AI_PROVIDER_CONFIG_STORAGE_KEY = "kitstudio.aiProvider.config";
const AI_MOCK_EXPORT_KIND = "kitstudio.ai-mock";
const AI_MOCK_EXPORT_VERSION = 1;
const MAX_AI_MOCK_RECORDS = 50;
const TOOL_PANELS = new Set(["network", "files", "tasks"]);
const AI_REPLAY_MATCH_FIELDS = ["kitId", "requestType", "taskTitle", "responseType", "routeKind", "contentSignature"];

function nowIso() {
  return new Date().toISOString();
}

function nextId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

function safeJsonParse(raw, fallback = null) {
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function prettyJson(value) {
  return JSON.stringify(value, null, 2);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function safeText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function getLastKitPreference() {
  try {
    const stored = safeText(localStorage.getItem(LAST_KIT_STORAGE_KEY));
    return stored || null;
  } catch {
    return null;
  }
}

function persistLastKitPreference(kitId) {
  const value = safeText(kitId);
  if (!value) {
    return;
  }
  try {
    localStorage.setItem(LAST_KIT_STORAGE_KEY, value);
  } catch {
    // ignore
  }
}

async function refreshHealthMeta() {
  if (!elements.serverVersion) {
    return;
  }
  try {
    const resp = await fetch("/api/health", { headers: { Accept: "application/json" } });
    if (!resp.ok) {
      return;
    }
    const payload = await resp.json();
    const version = safeText(payload?.server?.version);
    const commit = safeText(payload?.server?.gitCommit);
    const displayVersion = version ? `v${version}` : "dev";
    const shortCommit = commit ? commit.slice(0, 12) : "";
    elements.serverVersion.textContent = shortCommit ? `${displayVersion} · ${shortCommit}` : displayVersion;
    elements.serverVersion.title = commit ? `git: ${commit}` : "";
  } catch {
    // ignore
  }
}

async function copyToClipboard(text) {
  const value = typeof text === "string" ? text : String(text ?? "");
  if (!value) {
    return false;
  }

  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // ignore
  }

  try {
    const ta = document.createElement("textarea");
    ta.value = value;
    ta.setAttribute("readonly", "true");
    ta.style.position = "fixed";
    ta.style.left = "-10000px";
    ta.style.top = "-10000px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand && document.execCommand("copy");
    document.body.removeChild(ta);
    return Boolean(ok);
  } catch {
    return false;
  }
}

function normalizeThemePreference(value) {
  const text = safeText(value);
  if (text === "light" || text === "dark" || text === "system") {
    return text;
  }
  return null;
}

function getThemePreference() {
  const fromDataset = normalizeThemePreference(document.documentElement?.dataset?.themePreference);
  if (fromDataset) {
    return fromDataset;
  }

  try {
    const stored = normalizeThemePreference(localStorage.getItem(THEME_STORAGE_KEY));
    if (stored) {
      return stored;
    }
  } catch {
    // ignore
  }

  return "system";
}

function getSystemTheme() {
  try {
    const mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    if (mq && mq.matches) {
      return "dark";
    }
  } catch {
    // ignore
  }
  return "light";
}

function resolveTheme(preference) {
  const normalized = normalizeThemePreference(preference) || "system";
  return normalized === "system" ? getSystemTheme() : normalized;
}

function applyThemePreference(preference, { persist = true } = {}) {
  const normalized = normalizeThemePreference(preference) || "system";
  const theme = resolveTheme(normalized);

  try {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.themePreference = normalized;
  } catch {
    // ignore
  }

  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, normalized);
    } catch {
      // ignore
    }
  }
}

function initThemeControls() {
  if (!elements.themeSelect) {
    return;
  }

  const preference = getThemePreference();
  elements.themeSelect.value = preference;
  applyThemePreference(preference, { persist: false });

  elements.themeSelect.addEventListener("change", () => {
    applyThemePreference(elements.themeSelect.value, { persist: true });
  });

  try {
    const mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    if (!mq) {
      return;
    }

    const handler = () => {
      if (getThemePreference() === "system") {
        applyThemePreference("system", { persist: false });
      }
    };

    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", handler);
    } else if (typeof mq.addListener === "function") {
      mq.addListener(handler);
    }
  } catch {
    // ignore
  }
}

const RUNNER_PRESETS = {
  "ime-panel": { width: 360, height: 320, align: "bottom" },
  "ime-panel-compact": { width: 360, height: 280, align: "bottom" },
  "ime-panel-wide": { width: 412, height: 320, align: "bottom" },
  "ime-inline": { width: 360, height: 200, align: "bottom" },
  desktop: { width: null, height: null, align: "top" }
};

const RUNNER_SCALE_OPTIONS = [0.7, 0.8, 0.9, 1, 1.1, 1.2];
const DEFAULT_RUNNER_SCALE = 0.8;

const KEYBOARD_MOCK_PRESETS = {
  off: 0,
  160: 160,
  220: 220,
  280: 280
};
const DEFAULT_KEYBOARD_MOCK_PRESET = "off";

function normalizeRunnerPreset(value) {
  const text = safeText(value);
  if (Object.prototype.hasOwnProperty.call(RUNNER_PRESETS, text)) {
    return text;
  }
  return null;
}

function getRunnerPresetPreference() {
  const fromDataset = normalizeRunnerPreset(document.documentElement?.dataset?.runnerPreset);
  if (fromDataset) {
    return fromDataset;
  }

  try {
    const stored = normalizeRunnerPreset(localStorage.getItem(RUNNER_PRESET_STORAGE_KEY));
    if (stored) {
      return stored;
    }
  } catch {
    // ignore
  }

  return "ime-panel";
}

function applyRunnerPreset(preset, { persist = true } = {}) {
  const resolved = normalizeRunnerPreset(preset) || "ime-panel";
  const config = RUNNER_PRESETS[resolved] ?? RUNNER_PRESETS["ime-panel"];

  if (elements.runnerStage) {
    elements.runnerStage.dataset.preset = resolved;
    elements.runnerStage.dataset.align = config.align || "bottom";
    if (resolved === "desktop") {
      elements.runnerStage.style.removeProperty("--device-width");
      elements.runnerStage.style.removeProperty("--device-height");
    } else {
      elements.runnerStage.style.setProperty("--device-width", `${config.width}px`);
      elements.runnerStage.style.setProperty("--device-height", "760px");
    }
  }

  if (elements.runnerViewport) {
    if (resolved === "desktop") {
      elements.runnerViewport.style.removeProperty("--runner-width");
      elements.runnerViewport.style.removeProperty("--runner-height");
    } else {
      elements.runnerViewport.style.setProperty("--runner-width", `${config.width}px`);
      elements.runnerViewport.style.setProperty("--runner-height", `${config.height}px`);
    }
  }

  try {
    document.documentElement.dataset.runnerPreset = resolved;
  } catch {
    // ignore
  }

  if (elements.runnerPresetSelect) {
    elements.runnerPresetSelect.value = resolved;
  }

  if (persist) {
    try {
      localStorage.setItem(RUNNER_PRESET_STORAGE_KEY, resolved);
    } catch {
      // ignore
    }
  }

  applyRunnerScale(getRunnerScalePreference(), { persist: false });
  applyKeyboardMockPreset(getKeyboardMockPreference(), { persist: false });
}

function initRunnerPresetControls() {
  if (!elements.runnerPresetSelect) {
    return;
  }

  const preference = getRunnerPresetPreference();
  applyRunnerPreset(preference, { persist: false });

  elements.runnerPresetSelect.addEventListener("change", () => {
    applyRunnerPreset(elements.runnerPresetSelect.value, { persist: true });
  });
}

function normalizeRunnerScale(value) {
  const text = safeText(value);
  if (!text) {
    return null;
  }
  const parsed = Number.parseFloat(text);
  if (!Number.isFinite(parsed)) {
    return null;
  }

  const matched = RUNNER_SCALE_OPTIONS.find((option) => Math.abs(option - parsed) < 0.001);
  return matched ?? null;
}

function getRunnerScalePreference() {
  const fromDataset = normalizeRunnerScale(document.documentElement?.dataset?.runnerScale);
  if (fromDataset != null) {
    return fromDataset;
  }

  try {
    const stored = normalizeRunnerScale(localStorage.getItem(RUNNER_SCALE_STORAGE_KEY));
    if (stored != null) {
      return stored;
    }
  } catch {
    // ignore
  }

  return DEFAULT_RUNNER_SCALE;
}

function applyRunnerScale(scale, { persist = true } = {}) {
  const resolved = normalizeRunnerScale(scale) ?? DEFAULT_RUNNER_SCALE;
  const isDesktop = normalizeRunnerPreset(elements.runnerStage?.dataset?.preset) === "desktop";

  if (elements.runnerStage) {
    if (isDesktop) {
      elements.runnerStage.style.removeProperty("--runner-scale");
    } else {
      elements.runnerStage.style.setProperty("--runner-scale", String(resolved));
    }
  }

  try {
    document.documentElement.dataset.runnerScale = String(resolved);
  } catch {
    // ignore
  }

  if (elements.runnerScaleSelect) {
    elements.runnerScaleSelect.value = String(resolved);
    elements.runnerScaleSelect.disabled = isDesktop;
  }

  if (persist) {
    try {
      localStorage.setItem(RUNNER_SCALE_STORAGE_KEY, String(resolved));
    } catch {
      // ignore
    }
  }
}

function initRunnerScaleControls() {
  if (!elements.runnerScaleSelect) {
    return;
  }

  const preference = getRunnerScalePreference();
  applyRunnerScale(preference, { persist: false });

  elements.runnerScaleSelect.addEventListener("change", () => {
    applyRunnerScale(elements.runnerScaleSelect.value, { persist: true });
  });
}

function normalizeKeyboardMockPreset(value) {
  const text = safeText(value);
  if (!text) {
    return null;
  }
  if (Object.prototype.hasOwnProperty.call(KEYBOARD_MOCK_PRESETS, text)) {
    return text;
  }
  return null;
}

function getKeyboardMockPreference() {
  const fromDataset = normalizeKeyboardMockPreset(document.documentElement?.dataset?.keyboardMock);
  if (fromDataset) {
    return fromDataset;
  }

  try {
    const stored = normalizeKeyboardMockPreset(localStorage.getItem(KEYBOARD_MOCK_STORAGE_KEY));
    if (stored) {
      return stored;
    }
  } catch {
    // ignore
  }

  return DEFAULT_KEYBOARD_MOCK_PRESET;
}

function ensureKeyboardMockBuilt() {
  const container = elements.keyboardMock;
  if (!container || container.dataset.built === "1") {
    return;
  }

  container.dataset.built = "1";
  container.replaceChildren();

  function makeRow(keyCount, { space = false } = {}) {
    const row = document.createElement("div");
    row.className = "keyboard-row";
    if (space) {
      row.classList.add("keyboard-row--space");
      const left = document.createElement("div");
      left.className = "keyboard-key keyboard-key--meta";
      const spaceKey = document.createElement("div");
      spaceKey.className = "keyboard-key keyboard-key--space";
      const right = document.createElement("div");
      right.className = "keyboard-key keyboard-key--meta";
      row.append(left, spaceKey, right);
      return row;
    }

    for (let i = 0; i < keyCount; i += 1) {
      const key = document.createElement("div");
      key.className = "keyboard-key";
      row.append(key);
    }
    return row;
  }

  container.append(makeRow(10), makeRow(10), makeRow(10), makeRow(3, { space: true }));
}

function applyKeyboardMockPreset(preset, { persist = true } = {}) {
  const resolved = normalizeKeyboardMockPreset(preset) || DEFAULT_KEYBOARD_MOCK_PRESET;
  const isDesktop = normalizeRunnerPreset(elements.runnerStage?.dataset?.preset) === "desktop";
  const height = KEYBOARD_MOCK_PRESETS[resolved] ?? 0;

  if (elements.keyboardMockSelect) {
    elements.keyboardMockSelect.value = resolved;
    elements.keyboardMockSelect.disabled = isDesktop;
  }

  if (elements.keyboardMock) {
    if (isDesktop || height <= 0) {
      elements.keyboardMock.hidden = true;
      elements.keyboardMock.style.removeProperty("--keyboard-height");
    } else {
      ensureKeyboardMockBuilt();
      elements.keyboardMock.hidden = false;
      elements.keyboardMock.style.setProperty("--keyboard-height", `${height}px`);
    }
  }

  try {
    document.documentElement.dataset.keyboardMock = resolved;
  } catch {
    // ignore
  }

  if (persist) {
    try {
      localStorage.setItem(KEYBOARD_MOCK_STORAGE_KEY, resolved);
    } catch {
      // ignore
    }
  }
}

function initKeyboardMockControls() {
  if (!elements.keyboardMockSelect) {
    return;
  }

  const preference = getKeyboardMockPreference();
  applyKeyboardMockPreset(preference, { persist: false });

  elements.keyboardMockSelect.addEventListener("change", () => {
    applyKeyboardMockPreset(elements.keyboardMockSelect.value, { persist: true });
  });
}

function normalizeRemoteAttachChannel(value) {
  const text = safeText(value);
  if (!text) {
    return null;
  }
  return text.length > 160 ? text.slice(0, 160) : text;
}

function normalizeRemoteAttachMode(value) {
  const text = safeText(value);
  if (text === "observe" || text === "tap" || text === "bridge" || text === "remote-host") {
    return text;
  }
  return null;
}

function normalizeRemoteAttachToken(value) {
  const text = safeText(value);
  return text || null;
}

function getRemoteAttachChannelPreference() {
  try {
    const stored = normalizeRemoteAttachChannel(localStorage.getItem(REMOTE_ATTACH_CHANNEL_STORAGE_KEY));
    if (stored) {
      return stored;
    }
  } catch {
    // ignore
  }
  return null;
}

function getRemoteAttachModePreference() {
  try {
    const stored = normalizeRemoteAttachMode(localStorage.getItem(REMOTE_ATTACH_MODE_STORAGE_KEY));
    if (stored) {
      return stored;
    }
  } catch {
    // ignore
  }
  return "observe";
}

function getRemoteAttachTokenPreference() {
  try {
    const stored = normalizeRemoteAttachToken(localStorage.getItem(REMOTE_ATTACH_TOKEN_STORAGE_KEY));
    if (stored) {
      return stored;
    }
  } catch {
    // ignore
  }
  return null;
}

function persistRemoteAttachChannel(channelId) {
  const normalized = normalizeRemoteAttachChannel(channelId);
  if (!normalized) {
    return;
  }
  try {
    localStorage.setItem(REMOTE_ATTACH_CHANNEL_STORAGE_KEY, normalized);
  } catch {
    // ignore
  }
}

function persistRemoteAttachMode(mode) {
  const normalized = normalizeRemoteAttachMode(mode);
  if (!normalized) {
    return;
  }
  try {
    localStorage.setItem(REMOTE_ATTACH_MODE_STORAGE_KEY, normalized);
  } catch {
    // ignore
  }
}

function persistRemoteAttachToken(token) {
  const normalized = normalizeRemoteAttachToken(token);
  try {
    if (normalized) {
      localStorage.setItem(REMOTE_ATTACH_TOKEN_STORAGE_KEY, normalized);
    } else {
      localStorage.removeItem(REMOTE_ATTACH_TOKEN_STORAGE_KEY);
    }
  } catch {
    // ignore
  }
}

function normalizeAiMockMode(value) {
  const text = safeText(value).toLowerCase();
  if (text === "demo" || text === "replay" || text === "real") {
    return text;
  }
  return null;
}

function defaultAiProviderConfig() {
  return {
    kind: "openai-compatible",
    baseUrl: "https://api.openai.com/v1",
    apiKey: "",
    model: "",
    timeoutMs: 60000
  };
}

function normalizeAiProviderConfig(config) {
  const fallback = defaultAiProviderConfig();
  if (!isPlainObject(config)) {
    return fallback;
  }

  const kind = safeText(config.kind) || fallback.kind;
  const baseUrl = safeText(config.baseUrl).replace(/\/+$/, "") || fallback.baseUrl;
  const apiKey = typeof config.apiKey === "string" ? config.apiKey.trim() : "";
  const model = safeText(config.model);
  const timeoutMs = clampInt(config.timeoutMs, 1000, 300000, fallback.timeoutMs);

  return {
    kind: kind === "openai-compatible" ? kind : fallback.kind,
    baseUrl,
    apiKey,
    model,
    timeoutMs
  };
}

function getAiProviderConfigPreference() {
  try {
    const raw = localStorage.getItem(AI_PROVIDER_CONFIG_STORAGE_KEY);
    return normalizeAiProviderConfig(safeJsonParse(raw, null));
  } catch {
    return defaultAiProviderConfig();
  }
}

function persistAiProviderConfig(config) {
  const normalized = normalizeAiProviderConfig(config);
  try {
    localStorage.setItem(AI_PROVIDER_CONFIG_STORAGE_KEY, JSON.stringify(normalized));
  } catch {
    // ignore
  }
}

function isAiProviderConfigured(config) {
  const normalized = normalizeAiProviderConfig(config);
  return Boolean(normalized.baseUrl && normalized.apiKey && normalized.model);
}

function normalizeAiProviderDescriptor(provider) {
  if (!isPlainObject(provider)) {
    return null;
  }

  const kind = safeText(provider.kind);
  if (!kind) {
    return null;
  }

  return {
    kind,
    baseUrl: safeText(provider.baseUrl),
    model: safeText(provider.model)
  };
}

function getAiMockModePreference() {
  try {
    return normalizeAiMockMode(localStorage.getItem(AI_MOCK_MODE_STORAGE_KEY)) || "demo";
  } catch {
    return "demo";
  }
}

function persistAiMockMode(mode) {
  const normalized = normalizeAiMockMode(mode) || "demo";
  try {
    localStorage.setItem(AI_MOCK_MODE_STORAGE_KEY, normalized);
  } catch {
    // ignore
  }
}

function normalizeAiMockOutput(output) {
  if (!isPlainObject(output)) {
    return null;
  }

  const rawType = safeText(output.type).toLowerCase();
  if (rawType === "text" || rawType === "plain-text" || rawType === "markdown" || rawType === "string") {
    const text = typeof output.text === "string" ? output.text : "";
    return { type: "text", text };
  }

  if (rawType === "json") {
    return { type: "json", json: cloneJson(output.json) };
  }

  return null;
}

function buildAiReplayKey(match) {
  const payload = [
    safeText(match?.kitId) || "unknown-kit",
    safeText(match?.requestType) || "ai.request",
    safeText(match?.taskTitle),
    safeText(match?.responseType) || "json",
    safeText(match?.routeKind),
    safeText(match?.contentSignature)
  ].join("\n");
  return `ai-mock:v3:${fnv1aHashHex(payload)}`;
}

function normalizeAiReplayMatch(match, record = null) {
  const fallbackRequestType = safeText(record?.requestType) || "ai.request";
  const fallbackResponseType = safeText(record?.responseType) || "json";
  return {
    kitId: safeText(match?.kitId) || safeText(record?.kitId),
    requestType: safeText(match?.requestType) || fallbackRequestType,
    taskTitle: safeText(match?.taskTitle) || safeText(record?.taskTitle),
    responseType: safeText(match?.responseType) || fallbackResponseType,
    routeKind: safeText(match?.routeKind) || safeText(record?.routeKind),
    contentSignature: safeText(match?.contentSignature) || safeText(record?.contentSignature),
    contentPreview:
      typeof match?.contentPreview === "string"
        ? match.contentPreview
        : typeof record?.contentPreview === "string"
          ? record.contentPreview
          : ""
  };
}

function normalizeAiMockRecord(record) {
  if (!isPlainObject(record)) {
    return null;
  }

  const match = normalizeAiReplayMatch(record.match, record);
  const output =
    normalizeAiMockOutput(record.output) ||
    normalizeAiMockOutput(record?.responsePayload?.output) ||
    normalizeAiMockOutput(record?.response?.output);
  if (!output) {
    return null;
  }

  const key = safeText(record.key) || buildAiReplayKey(match);
  const createdAtEpochMs = Number.isFinite(record.createdAtEpochMs) ? record.createdAtEpochMs : Date.now();
  const updatedAtEpochMs = Number.isFinite(record.updatedAtEpochMs) ? record.updatedAtEpochMs : null;
  const requestPayload = isPlainObject(record.requestPayload)
    ? cloneJson(record.requestPayload)
    : isPlainObject(record.request)
      ? cloneJson(record.request)
      : null;
  const responsePayload = isPlainObject(record.responsePayload)
    ? cloneJson(record.responsePayload)
    : isPlainObject(record.response)
      ? cloneJson(record.response)
      : { status: "succeeded", output: cloneJson(output) };
  const basePreview = safeText(record.basePreview) || safeText(match.contentPreview) || safeText(match.taskTitle);
  const name = safeText(record.name) || safeText(match.taskTitle) || "replay-record";
  const note = typeof record.note === "string" ? record.note : "";
  const enabled = record.enabled !== false;
  const provider = normalizeAiProviderDescriptor(record.provider);
  const providerRequest = isPlainObject(record.providerRequest) ? cloneJson(record.providerRequest) : null;
  const providerResponse = isPlainObject(record.providerResponse) ? cloneJson(record.providerResponse) : null;
  const source = safeText(record.source) || (provider ? "real" : "demo");

  return {
    id: safeText(record.id) || nextId("ai-mock"),
    key,
    name,
    note,
    enabled,
    source,
    kitId: match.kitId,
    requestType: match.requestType,
    taskTitle: match.taskTitle,
    responseType: match.responseType,
    basePreview,
    createdAtEpochMs,
    ...(updatedAtEpochMs ? { updatedAtEpochMs } : null),
    provider,
    match,
    requestPayload,
    responsePayload,
    providerRequest,
    providerResponse,
    output
  };
}

function normalizeAiMockRecords(records) {
  if (!Array.isArray(records)) {
    return [];
  }

  const byKey = new Map();
  records.forEach((record) => {
    const normalized = normalizeAiMockRecord(record);
    if (!normalized) {
      return;
    }

    const existing = byKey.get(normalized.key) || null;
    if (!existing) {
      byKey.set(normalized.key, normalized);
      return;
    }

    const existingAt = Number.isFinite(existing.updatedAtEpochMs) ? existing.updatedAtEpochMs : existing.createdAtEpochMs;
    const nextAt = Number.isFinite(normalized.updatedAtEpochMs) ? normalized.updatedAtEpochMs : normalized.createdAtEpochMs;
    if (nextAt >= existingAt) {
      byKey.set(normalized.key, normalized);
    }
  });

  const merged = Array.from(byKey.values()).sort((a, b) => {
    const aAt = Number.isFinite(a.updatedAtEpochMs) ? a.updatedAtEpochMs : a.createdAtEpochMs;
    const bAt = Number.isFinite(b.updatedAtEpochMs) ? b.updatedAtEpochMs : b.createdAtEpochMs;
    return bAt - aAt;
  });

  return merged.length > MAX_AI_MOCK_RECORDS ? merged.slice(0, MAX_AI_MOCK_RECORDS) : merged;
}

function getAiMockRecordsPreference() {
  try {
    const raw = localStorage.getItem(AI_MOCK_RECORDS_STORAGE_KEY);
    const parsed = safeJsonParse(raw, []);
    return normalizeAiMockRecords(parsed);
  } catch {
    return [];
  }
}

function persistAiMockRecords(records) {
  const normalized = normalizeAiMockRecords(records);
  try {
    localStorage.setItem(AI_MOCK_RECORDS_STORAGE_KEY, JSON.stringify(normalized));
  } catch {
    // ignore
  }
}

function shouldMirrorLocalTraffic() {
  const mode = normalizeRemoteAttachMode(state.remoteAttach.mode) || "observe";
  return mode === "tap" || mode === "bridge" || mode === "remote-host";
}

function shouldInjectRemoteHostTraffic() {
  const mode = normalizeRemoteAttachMode(state.remoteAttach.mode) || "observe";
  return mode === "bridge" || mode === "remote-host";
}

function shouldBypassLocalHostSimulator(envelopeType) {
  const mode = normalizeRemoteAttachMode(state.remoteAttach.mode) || "observe";
  if (mode !== "remote-host") {
    return false;
  }
  const type = safeText(envelopeType);
  return Boolean(type) && type !== "bridge.ready";
}

function getActiveRemoteAttachChannelId() {
  return (
    normalizeRemoteAttachChannel(state.remoteAttach.channelId) ||
    normalizeRemoteAttachChannel(elements.remoteChannelInput?.value) ||
    null
  );
}

function getActiveRemoteAttachToken() {
  return (
    normalizeRemoteAttachToken(state.remoteAttach.token) ||
    normalizeRemoteAttachToken(elements.remoteTokenInput?.value) ||
    null
  );
}

async function postRemoteAttachEnvelope({ channelId, direction, envelope, origin = null } = {}) {
  const normalizedChannelId = normalizeRemoteAttachChannel(channelId);
  const normalizedDirection = direction === "ui->host" || direction === "host->ui" ? direction : null;

  if (!normalizedChannelId || !normalizedDirection || !isPlainObject(envelope)) {
    return { ok: false };
  }

  const payload = {
    channelId: normalizedChannelId,
    direction: normalizedDirection,
    envelope
  };
  if (origin) {
    payload.origin = safeText(origin);
  }

  try {
    const token = getActiveRemoteAttachToken();
    const resp = await fetch("/api/attach/envelope", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : null)
      },
      body: JSON.stringify(payload)
    });
    return { ok: resp.ok, status: resp.status };
  } catch {
    return { ok: false };
  }
}

function mirrorEnvelopeToRemote(direction, envelope) {
  if (!shouldMirrorLocalTraffic()) {
    return;
  }

  const channelId = getActiveRemoteAttachChannelId();
  if (!channelId) {
    return;
  }

  void postRemoteAttachEnvelope({
    channelId,
    direction,
    envelope,
    origin: REMOTE_ATTACH_ORIGIN_DEVTOOLS
  });
}

function flashRemoteAttachHint(message) {
  if (!elements.remoteAttachModeHint) {
    return;
  }

  const token = nextId("remote-hint");
  state.remoteAttach.flashToken = token;
  elements.remoteAttachModeHint.textContent = safeText(message);
  setTimeout(() => {
    if (state.remoteAttach.flashToken === token) {
      updateRemoteAttachUi();
    }
  }, 1600);
}

function setRemoteAttachStatus(status, { error = null } = {}) {
  state.remoteAttach.status = status;
  state.remoteAttach.lastError = error;
  updateRemoteAttachUi();
}

function applyRemoteAttachMode(mode, { persist = true } = {}) {
  const resolved = normalizeRemoteAttachMode(mode) || "observe";
  const current = normalizeRemoteAttachMode(state.remoteAttach.mode) || "observe";

  if (resolved === current) {
    return;
  }

  if (resolved === "remote-host") {
    const ok = confirm(
      "Remote Host 模式会绕过本地 Host Simulator（除 bridge.ready 外不再响应）。\n\n" +
        "这会让 kit 的请求依赖远端宿主回包；若远端未接线，kit 可能卡住。\n\n" +
        "是否继续？"
    );
    if (!ok) {
      if (elements.remoteModeSelect) {
        elements.remoteModeSelect.value = current;
      }
      return;
    }
  }

  state.remoteAttach.mode = resolved;
  if (elements.remoteModeSelect) {
    elements.remoteModeSelect.value = resolved;
  }
  if (persist) {
    persistRemoteAttachMode(resolved);
  }
  updateRemoteAttachUi();
}

function updateRemoteAttachUi() {
  if (!elements.remoteAttachStatus) {
    return;
  }

  const channelId = state.remoteAttach.channelId || normalizeRemoteAttachChannel(elements.remoteChannelInput?.value) || "-";
  const connected = state.remoteAttach.connected === true;
  const status = safeText(state.remoteAttach.status) || (connected ? "connected" : "disconnected");
  const mode = normalizeRemoteAttachMode(state.remoteAttach.mode) || "observe";

  updateAiMockModeHint();

  if (elements.remoteConnectButton) {
    elements.remoteConnectButton.disabled = connected || status === "connecting";
  }
  if (elements.remoteDisconnectButton) {
    elements.remoteDisconnectButton.disabled = !connected && status !== "connecting";
  }
  if (elements.remoteChannelInput) {
    elements.remoteChannelInput.disabled = connected || status === "connecting";
  }
  if (elements.remoteTokenInput) {
    elements.remoteTokenInput.disabled = connected || status === "connecting";
  }
  if (elements.remoteModeSelect) {
    elements.remoteModeSelect.value = mode;
  }

  if (elements.remoteAttachModeHint) {
    if (mode === "observe") {
      elements.remoteAttachModeHint.textContent = "实验提示：抓包只进入 Inspector，不会影响当前 kit；日常开发仍建议先用本地 Host Simulator。";
    } else if (mode === "tap") {
      elements.remoteAttachModeHint.textContent =
        "实验提示：镜像会把本地 kit↔host 的 envelopes 写入 channel（远端可订阅），但不会影响本地 Host Simulator。";
    } else if (mode === "bridge") {
      elements.remoteAttachModeHint.textContent =
        "实验提示：桥接会在镜像基础上，把 remote 的 host→ui 注入到当前 kit（kitId 匹配才注入）；只建议在本地链路已跑通后临时使用。";
    } else {
      elements.remoteAttachModeHint.textContent =
        "高风险实验：Remote Host 模式会绕过本地 Host Simulator（除 bridge.ready 外不再响应），需要远端宿主完整回包。";
    }
  }

  const base = "Experimental · GET /api/attach/stream · POST /api/attach/envelope";
  if (status === "connecting") {
    elements.remoteAttachStatus.textContent = `实验连接中（channel=${channelId} · mode=${mode}） · ${base}`;
    renderWorkspaceSummary();
    return;
  }
  if (connected) {
    elements.remoteAttachStatus.textContent = `实验已连接（channel=${channelId} · mode=${mode}） · ${base}`;
    renderWorkspaceSummary();
    return;
  }
  if (status === "error") {
    const errorText = safeText(state.remoteAttach.lastError) || "unknown";
    elements.remoteAttachStatus.textContent = `实验连接异常（channel=${channelId} · mode=${mode}） · ${errorText} · ${base}`;
    renderWorkspaceSummary();
    return;
  }

  elements.remoteAttachStatus.textContent = `实验未连接（mode=${mode}） · ${base}`;
  renderWorkspaceSummary();
}

function getRemoteAttachSseUrl(channelId) {
  const normalized = normalizeRemoteAttachChannel(channelId);
  if (!normalized) {
    return null;
  }
  const token = getActiveRemoteAttachToken();
  const url = new URL("/api/attach/stream", window.location.origin);
  url.searchParams.set("channelId", normalized);
  if (token) {
    url.searchParams.set("token", token);
  }
  return url.toString();
}

function getRemoteAttachPostUrl() {
  return new URL("/api/attach/envelope", window.location.origin).toString();
}

async function createRemoteAttachPairCode({ codeTtlSeconds = 600, tokenTtlSeconds = 7 * 24 * 60 * 60 } = {}) {
  try {
    const token = getActiveRemoteAttachToken();
    const resp = await fetch("/api/attach/pair/code", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : null)
      },
      body: JSON.stringify({ codeTtlSeconds, tokenTtlSeconds })
    });

    if (!resp.ok) {
      return { ok: false, status: resp.status };
    }

    const payload = await resp.json();
    const code = safeText(payload?.code);
    const expiresAtEpochMs = Number.isFinite(payload?.expiresAtEpochMs) ? payload.expiresAtEpochMs : null;
    return { ok: payload?.ok === true && Boolean(code), code, expiresAtEpochMs };
  } catch {
    return { ok: false, status: 0 };
  }
}

function setRemotePairCode(code, expiresAtEpochMs) {
  const value = safeText(code) || null;
  state.remoteAttach.pairCode = value;
  state.remoteAttach.pairCodeExpiresAtEpochMs = Number.isFinite(expiresAtEpochMs) ? expiresAtEpochMs : null;
  updateRemotePairCodeUi();
}

function updateRemotePairCodeUi() {
  if (!elements.remotePairCodeInput || !elements.remoteCopyPairCodeButton) {
    return;
  }

  const code = safeText(state.remoteAttach.pairCode);
  elements.remotePairCodeInput.value = code;
  elements.remoteCopyPairCodeButton.disabled = !code;

  if (elements.remotePairCodeHint) {
    const expiresAtEpochMs = state.remoteAttach.pairCodeExpiresAtEpochMs;
    if (Number.isFinite(expiresAtEpochMs) && expiresAtEpochMs > Date.now()) {
      const ms = Math.max(0, expiresAtEpochMs - Date.now());
      const mins = Math.max(1, Math.ceil(ms / 60_000));
      elements.remotePairCodeHint.textContent =
        `Android：把配对码粘贴到「KitStudio attach token」；首次会自动兑换为 bearer token。` +
        `（约 ${mins} 分钟后失效 · ${formatTime(expiresAtEpochMs)}）`;
    } else {
      elements.remotePairCodeHint.textContent =
        "Android：把配对码粘贴到「KitStudio attach token」；首次会自动兑换为 bearer token（无需抄长 token / 无需抄 channelId）。";
    }
  }
}

const remoteAttachKitLabelCache = new Map();
const remoteAttachKitLabelInFlight = new Set();

async function fetchRemoteAttachKitLabel(kitId) {
  const resolvedKitId = safeText(kitId);
  if (!resolvedKitId) {
    return null;
  }
  try {
    const url = new URL(`/function-kits/${encodeURIComponent(resolvedKitId)}/manifest.json`, window.location.origin);
    const resp = await fetch(url.toString(), { headers: { Accept: "application/json" } });
    if (!resp.ok) {
      return null;
    }
    const manifest = await resp.json();
    const label = safeText(manifest?.name) || safeText(manifest?.title) || safeText(manifest?.id);
    return label || null;
  } catch {
    return null;
  }
}

function ensureRemoteAttachKitLabel(kitId) {
  const resolvedKitId = safeText(kitId);
  if (!resolvedKitId) {
    return;
  }
  if (remoteAttachKitLabelCache.has(resolvedKitId) || remoteAttachKitLabelInFlight.has(resolvedKitId)) {
    return;
  }
  remoteAttachKitLabelInFlight.add(resolvedKitId);
  void fetchRemoteAttachKitLabel(resolvedKitId)
    .then((label) => {
      remoteAttachKitLabelCache.set(resolvedKitId, label);
      remoteAttachKitLabelInFlight.delete(resolvedKitId);
      renderRemoteAttachChannelsList();
    })
    .catch(() => {
      remoteAttachKitLabelCache.set(resolvedKitId, null);
      remoteAttachKitLabelInFlight.delete(resolvedKitId);
    });
}

function getRemoteAttachKitLabel(kitId) {
  const resolvedKitId = safeText(kitId);
  if (!resolvedKitId) {
    return null;
  }
  if (!remoteAttachKitLabelCache.has(resolvedKitId)) {
    ensureRemoteAttachKitLabel(resolvedKitId);
    return null;
  }
  return remoteAttachKitLabelCache.get(resolvedKitId) || null;
}

function getRemoteAttachChannelsFilterQuery() {
  const query = safeText(elements.remoteChannelsFilterInput?.value);
  return query ? query.trim().toLowerCase() : "";
}

function renderRemoteAttachChannelsList() {
  if (!elements.remoteChannelsList) {
    return;
  }

  const rawChannels = Array.isArray(state.remoteAttach.channelsCache) ? state.remoteAttach.channelsCache : [];
  if (!rawChannels.length) {
    elements.remoteChannelsList.innerHTML = `<div class="text-muted-foreground">暂无 channels</div>`;
    return;
  }

  const query = getRemoteAttachChannelsFilterQuery();
  const channels = query
    ? rawChannels.filter((channel) => {
        const channelId = safeText(channel?.channelId);
        const origin = safeText(channel?.lastOrigin);
        const kitId = safeText(channel?.lastKitId);
        const kitLabel = kitId ? getRemoteAttachKitLabel(kitId) : null;
        const surface = safeText(channel?.lastSurface);
        const type = safeText(channel?.lastType);
        const clientId = safeText(channel?.lastClientId);
        const clientShort = clientId ? clientId.replace(/-/g, "").slice(0, 8) : "";
        const haystack = [channelId, origin, kitId, kitLabel, surface, type, clientId, clientShort]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(query);
      })
    : rawChannels;

  if (!channels.length) {
    elements.remoteChannelsList.innerHTML = `<div class="text-muted-foreground">无匹配结果</div>`;
    return;
  }

  const html = channels
    .map((channel) => {
      const channelId = safeText(channel?.channelId);
      if (!channelId) {
        return "";
      }
      const count = Number.isFinite(channel?.eventCount) ? channel.eventCount : 0;
      const lastAt = Number.isFinite(channel?.lastReceivedAtEpochMs) ? formatTime(channel.lastReceivedAtEpochMs) : "-";
      const origin = safeText(channel?.lastOrigin);
      const kitId = safeText(channel?.lastKitId);
      const kitLabel = kitId ? getRemoteAttachKitLabel(kitId) : null;
      const surface = safeText(channel?.lastSurface);
      const type = safeText(channel?.lastType);
      const clientId = safeText(channel?.lastClientId);
      const clientShort = clientId ? clientId.replace(/-/g, "").slice(0, 8) : "";
      const meta = [
        origin && `origin:${origin}`,
        kitId && `kit:${kitId}`,
        kitLabel && kitLabel !== kitId && `name:${kitLabel}`,
        surface && `surface:${surface}`,
        type && `type:${type}`,
        clientShort && `client:${clientShort}`
      ]
        .filter(Boolean)
        .join(" · ");
      return `
        <button
          type="button"
          class="w-full text-left rounded px-2 py-1 hover:bg-accent hover:text-accent-foreground transition-colors"
          data-remote-channel="${escapeHtml(channelId)}"
        >
          <div class="flex items-center gap-2">
            <div class="flex-1 min-w-0 truncate">${escapeHtml(channelId)}</div>
            <div class="text-muted-foreground tabular-nums">${count}</div>
            <div class="text-muted-foreground tabular-nums">${escapeHtml(lastAt)}</div>
          </div>
          ${meta ? `<div class="mt-0.5 text-[10px] leading-tight text-muted-foreground truncate">${escapeHtml(meta)}</div>` : ""}
        </button>
      `.trim();
    })
    .filter(Boolean)
    .join("\n");

  elements.remoteChannelsList.innerHTML = `<div class="grid gap-1">${html}</div>`;
}

async function fetchRemoteAttachChannels({ limit = 50 } = {}) {
  try {
    const token = getActiveRemoteAttachToken();
    const url = new URL("/api/attach/channels", window.location.origin);
    url.searchParams.set("limit", String(limit));
    if (token) {
      url.searchParams.set("token", token);
    }
    const resp = await fetch(url.toString(), {
      headers: {
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : null)
      }
    });
    if (!resp.ok) {
      return { ok: false, channels: [] };
    }
    const payload = await resp.json();
    const channels = Array.isArray(payload?.channels) ? payload.channels : [];
    return { ok: payload?.ok === true, channels };
  } catch {
    return { ok: false, channels: [] };
  }
}

async function refreshRemoteAttachChannels() {
  if (!elements.remoteChannelsList) {
    return;
  }

  elements.remoteChannelsList.innerHTML = `<div class="text-muted-foreground">loading...</div>`;
  const resp = await fetchRemoteAttachChannels({ limit: 60 });
  if (!resp.ok) {
    state.remoteAttach.channelsCache = [];
    elements.remoteChannelsList.innerHTML = `<div class="text-muted-foreground">加载失败</div>`;
    return;
  }

  state.remoteAttach.channelsCache = resp.channels;
  renderRemoteAttachChannelsList();
}

function kitPackagesBaseUrl() {
  return new URL("/api/kit-packages/", window.location.origin);
}

function kitPackagesCatalogUrl() {
  return new URL("/api/kit-packages", window.location.origin).toString();
}

function kitPackageZipUrl(kitId) {
  const resolvedKitId = safeText(kitId);
  if (!resolvedKitId) {
    return null;
  }
  return new URL(`${encodeURIComponent(resolvedKitId)}.zip`, kitPackagesBaseUrl()).toString();
}

function kitPackageZipFilename(kitId) {
  const name = safeText(kitId) || "function-kit";
  return `${name.replace(/[<>:"/\\|?*\x00-\x1f]/g, "-")}.zip`;
}

function formatBytes(bytes) {
  const value = Number.isFinite(bytes) ? bytes : 0;
  const abs = Math.abs(value);
  if (abs < 1024) {
    return `${value} B`;
  }
  if (abs < 1024 * 1024) {
    return `${(value / 1024).toFixed(1)} KB`;
  }
  if (abs < 1024 * 1024 * 1024) {
    return `${(value / (1024 * 1024)).toFixed(1)} MB`;
  }
  return `${(value / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function setPackagesStatus(status, { error = null } = {}) {
  state.packages.status = safeText(status) || "idle";
  state.packages.lastError = safeText(error) || null;
  updatePackagesUi();
}

function updatePackagesUi() {
  if (elements.packagesCatalogUrl) {
    elements.packagesCatalogUrl.textContent = kitPackagesCatalogUrl();
  }

  if (elements.packagesStatus) {
    const status = safeText(state.packages.status) || "idle";
    if (status === "loading") {
      elements.packagesStatus.textContent = "加载中…";
    } else if (status === "error") {
      elements.packagesStatus.textContent = `加载失败：${safeText(state.packages.lastError) || "unknown"}`;
    } else if (status === "loaded") {
      const count = Array.isArray(state.packages.items) ? state.packages.items.length : 0;
      elements.packagesStatus.textContent = `已加载 ${count} 个包。优先下载 ZIP 文件，再传到手机并从 Android 下载中心安装。`;
    } else {
      elements.packagesStatus.textContent = "—";
    }
  }

  renderPackagesList();
}

function getPackagesFilterQuery() {
  const query = safeText(elements.packagesFilterInput?.value);
  return query ? query.trim().toLowerCase() : "";
}

function renderPackagesList() {
  if (!elements.packagesList) {
    return;
  }

  const list = Array.isArray(state.packages.items) ? state.packages.items : [];
  if (!list.length) {
    elements.packagesList.innerHTML = `<div class="text-muted-foreground">暂无 packages</div>`;
    return;
  }

  const query = getPackagesFilterQuery();
  const filtered = query
    ? list.filter((pkg) => {
        const kitId = safeText(pkg?.kitId);
        const name = safeText(pkg?.name);
        const version = safeText(pkg?.version);
        const haystack = [kitId, name, version].filter(Boolean).join(" ").toLowerCase();
        return haystack.includes(query);
      })
    : list;

  if (!filtered.length) {
    elements.packagesList.innerHTML = `<div class="text-muted-foreground">无匹配结果</div>`;
    return;
  }

  const html = filtered
    .map((pkg) => {
      const kitId = safeText(pkg?.kitId);
      if (!kitId) {
        return "";
      }
      const name = safeText(pkg?.name) || kitId;
      const version = safeText(pkg?.version);
      const sizeBytes = Number.isFinite(pkg?.sizeBytes) ? pkg.sizeBytes : 0;
      const sha256 = safeText(pkg?.sha256);
      const zipUrl = kitPackageZipUrl(kitId);
      const zipFilename = kitPackageZipFilename(kitId);
      const sub = [version && `v${version}`, sizeBytes ? formatBytes(sizeBytes) : null, sha256 ? `sha256:${sha256.slice(0, 12)}…` : null]
        .filter(Boolean)
        .join(" · ");

      return `
        <div class="rounded-md border border-border/60 bg-background/60 p-2">
          <div class="flex items-start gap-2">
            <div class="flex-1 min-w-0">
              <div class="font-medium leading-tight truncate">${escapeHtml(name)}</div>
              <div class="mt-0.5 text-[10px] leading-tight text-muted-foreground font-mono truncate">${escapeHtml(kitId)}${
                sub ? ` · ${escapeHtml(sub)}` : ""
              }</div>
              <div class="mt-1 text-[10px] leading-tight text-muted-foreground">ZIP 文件名：<span class="font-mono">${escapeHtml(zipFilename)}</span></div>
              ${zipUrl ? `<div class="mt-1 text-[10px] leading-tight text-muted-foreground font-mono break-all">URL 仅适合同局域网调试：${escapeHtml(zipUrl)}</div>` : ""}
            </div>
            <div class="flex shrink-0 flex-col gap-1">
              <button
                type="button"
                class="inline-flex h-8 items-center justify-center whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90"
                data-package-action="download-zip"
                data-kit-id="${escapeHtml(kitId)}"
                ${zipUrl ? "" : "disabled"}
              >
                下载 ZIP
              </button>
              <button
                type="button"
                class="inline-flex h-8 items-center justify-center whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground"
                data-package-action="copy-zip"
                data-kit-id="${escapeHtml(kitId)}"
                ${zipUrl ? "" : "disabled"}
              >
                复制 URL
              </button>
            </div>
          </div>
        </div>
      `.trim();
    })
    .filter(Boolean)
    .join("\n");

  elements.packagesList.innerHTML = `<div class="grid gap-2">${html}</div>`;
}

async function fetchKitPackages() {
  try {
    const url = new URL("/api/kit-packages", window.location.origin);
    const resp = await fetch(url.toString(), { headers: { Accept: "application/json" } });
    if (!resp.ok) {
      return { ok: false, packages: [], errors: [`HTTP ${resp.status}`] };
    }
    const payload = await resp.json();
    const packages = Array.isArray(payload?.packages) ? payload.packages : [];
    const errors = Array.isArray(payload?.errors) ? payload.errors : [];
    return { ok: true, packages, errors };
  } catch (error) {
    return { ok: false, packages: [], errors: [String(error?.message || error || "unknown")] };
  }
}

async function refreshKitPackages() {
  setPackagesStatus("loading");
  const resp = await fetchKitPackages();
  if (!resp.ok) {
    state.packages.items = [];
    setPackagesStatus("error", { error: resp.errors && resp.errors.length ? String(resp.errors[0]?.message || resp.errors[0]) : "unknown" });
    return;
  }

  const packages = resp.packages
    .filter((pkg) => pkg && typeof pkg === "object" && safeText(pkg.kitId))
    .sort((a, b) => safeText(a.kitId).localeCompare(safeText(b.kitId)));

  state.packages.items = packages;
  setPackagesStatus("loaded");
}

async function clearRemoteAttachChannel(channelId) {
  const normalized = normalizeRemoteAttachChannel(channelId);
  if (!normalized) {
    alert("channel 不能为空。");
    return;
  }

  try {
    const token = getActiveRemoteAttachToken();
    const url = new URL("/api/attach/channel", window.location.origin);
    url.searchParams.set("channelId", normalized);
    if (token) {
      url.searchParams.set("token", token);
    }
    const resp = await fetch(url.toString(), {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : null)
      }
    });
    if (!resp.ok) {
      alert(`清空失败：HTTP ${resp.status}`);
      return;
    }
  } catch (error) {
    alert(`清空失败：${String(error?.message || error)}`);
    return;
  }

  await refreshRemoteAttachChannels();
  flashRemoteAttachHint("已清空当前 channel history。");
}

async function exportRemoteAttachChannelHistory(channelId) {
  const normalized = normalizeRemoteAttachChannel(channelId);
  if (!normalized) {
    alert("channel 不能为空。");
    return;
  }

  try {
    const token = getActiveRemoteAttachToken();
    const url = new URL("/api/attach/history", window.location.origin);
    url.searchParams.set("channelId", normalized);
    url.searchParams.set("limit", "600");
    if (token) {
      url.searchParams.set("token", token);
    }
    const resp = await fetch(url.toString(), {
      headers: {
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : null)
      }
    });
    if (!resp.ok) {
      alert(`导出失败：HTTP ${resp.status}`);
      return;
    }
    const payload = await resp.json();
    const events = Array.isArray(payload?.events) ? payload.events : [];
    const snapshot = {
      kind: "kitstudio.attach.channel",
      version: 1,
      exportedAt: nowIso(),
      channelId: normalized,
      kitId: state.kitId,
      surface: state.surface,
      events
    };
    const filename = `kitstudio-attach-channel-${normalized}-${formatFileTimestamp()}.json`;
    await saveJsonFile(filename, snapshot);
    flashRemoteAttachHint("已导出 channel history。");
  } catch (error) {
    alert(`导出失败：${String(error?.message || error)}`);
  }
}

function disconnectRemoteAttach() {
  const es = state.remoteAttach.eventSource;
  state.remoteAttach.eventSource = null;
  state.remoteAttach.connected = false;
  state.remoteAttach.connectedAtEpochMs = null;
  setRemoteAttachStatus("disconnected");
  try {
    if (es && typeof es.close === "function") {
      es.close();
    }
  } catch {
    // ignore
  }
}

function pickBestRemoteAttachChannel(channels) {
  const list = Array.isArray(channels) ? channels.filter((c) => normalizeRemoteAttachChannel(c?.channelId)) : [];
  if (!list.length) {
    return null;
  }
  if (list.length === 1) {
    return list[0];
  }
  const now = Date.now();
  const recent =
    list.filter((c) => Number.isFinite(c?.lastReceivedAtEpochMs) && now - c.lastReceivedAtEpochMs < 45_000) || [];
  if (recent.length === 1) {
    return recent[0];
  }
  const activeKitId = safeText(state.kitId);
  if (activeKitId && recent.length) {
    const sameKit = recent.filter((c) => safeText(c?.lastKitId) === activeKitId);
    if (sameKit.length === 1) {
      return sameKit[0];
    }
  }
  const androidRecent =
    recent.filter((c) => safeText(c?.lastOrigin) === "fcitx5-android" || safeText(c?.channelId)?.startsWith("android:")) ||
    [];
  if (androidRecent.length === 1) {
    return androidRecent[0];
  }
  if (recent.length > 1) {
    const sorted = recent.slice().sort((a, b) => {
      const at = Number.isFinite(a?.lastReceivedAtEpochMs) ? a.lastReceivedAtEpochMs : 0;
      const bt = Number.isFinite(b?.lastReceivedAtEpochMs) ? b.lastReceivedAtEpochMs : 0;
      return bt - at;
    });
    const firstAt = Number.isFinite(sorted?.[0]?.lastReceivedAtEpochMs) ? sorted[0].lastReceivedAtEpochMs : 0;
    const secondAt = Number.isFinite(sorted?.[1]?.lastReceivedAtEpochMs) ? sorted[1].lastReceivedAtEpochMs : 0;
    if (firstAt && secondAt && firstAt - secondAt >= 2000) {
      return sorted[0];
    }
  }
  return null;
}

async function connectRemoteAttach(channelId) {
  let normalized = normalizeRemoteAttachChannel(channelId) || normalizeRemoteAttachChannel(elements.remoteChannelInput?.value);
  if (!normalized) {
    const resp = await fetchRemoteAttachChannels({ limit: 20 });
    const pick = resp.ok ? pickBestRemoteAttachChannel(resp.channels) : null;
    const pickedChannelId = safeText(pick?.channelId);
    const pickedNormalized = normalizeRemoteAttachChannel(pickedChannelId);
    if (pickedNormalized) {
      normalized = pickedNormalized;
      if (elements.remoteChannelInput) {
        elements.remoteChannelInput.value = pickedChannelId;
      }
      flashRemoteAttachHint("已自动选择最近的 channel。");
    } else {
      if (elements.remoteAttachAdvanced) {
        elements.remoteAttachAdvanced.open = true;
      }
      await refreshRemoteAttachChannels();
      flashRemoteAttachHint("请选择一个 channel（高级 / Channels 列表）。");
      return;
    }
  }

  const token = getActiveRemoteAttachToken();
  if (token) {
    state.remoteAttach.token = token;
    persistRemoteAttachToken(token);
  }

  disconnectRemoteAttach();
  state.remoteAttach.channelId = normalized;
  persistRemoteAttachChannel(normalized);
  setRemoteAttachStatus("connecting");

  const url = new URL("/api/attach/stream", window.location.origin);
  url.searchParams.set("channelId", normalized);
  if (token) {
    url.searchParams.set("token", token);
  }
  const es = new EventSource(url.toString());
  state.remoteAttach.eventSource = es;
  void loadRemoteAttachHistory(normalized, { token });

  es.onopen = () => {
    state.remoteAttach.connected = true;
    state.remoteAttach.connectedAtEpochMs = Date.now();
    setRemoteAttachStatus("connected");
  };

  es.onerror = () => {
    state.remoteAttach.connected = false;
    setRemoteAttachStatus("error", { error: "sse_error" });
  };

  es.addEventListener("envelope", (event) => {
    const payload = safeJsonParse(event?.data, null);
    logRemoteAttachEvent(payload, { origin: "remote-attach:sse" });
  });
}

function inferDirectionFromEnvelope(envelope) {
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

async function loadRemoteAttachHistory(channelId, { token = null } = {}) {
  const normalized = normalizeRemoteAttachChannel(channelId);
  if (!normalized) {
    return;
  }

  try {
    const url = new URL("/api/attach/history", window.location.origin);
    url.searchParams.set("channelId", normalized);
    url.searchParams.set("limit", "200");
    if (token) {
      url.searchParams.set("token", token);
    }
    const resp = await fetch(url.toString(), {
      headers: {
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : null)
      }
    });
    if (!resp.ok) {
      return;
    }
    const payload = await resp.json();
    const events = Array.isArray(payload?.events) ? payload.events : [];
    events.forEach((event) => logRemoteAttachEvent(event, { origin: "remote-attach:history" }));
  } catch {
    // ignore
  }
}

function logRemoteAttachEvent(event, { origin = "remote-attach" } = {}) {
  const envelope = event?.envelope ?? null;
  const direction = safeText(event?.direction) || inferDirectionFromEnvelope(envelope);
  if (!direction || !isPlainObject(envelope)) {
    return;
  }

  const eventOrigin = safeText(event?.origin);
  if (eventOrigin === REMOTE_ATTACH_ORIGIN_DEVTOOLS) {
    return;
  }

  const eventId = safeText(event?.eventId);
  if (eventId) {
    if (state.remoteAttach.seenEventIds.has(eventId)) {
      return;
    }
    state.remoteAttach.seenEventIds.add(eventId);
  }

  const at = Number.isFinite(event?.receivedAtEpochMs) ? event.receivedAtEpochMs : Date.now();
  const originLabel = eventOrigin ? `${origin} · ${eventOrigin}` : origin;
  logEnvelope(direction, envelope, {
    at,
    origin: originLabel,
    channelId: safeText(event?.channelId) || state.remoteAttach.channelId || null,
    eventId: eventId || null,
    seq: Number.isFinite(event?.seq) ? event.seq : null
  });

  if (direction === "host->ui" && shouldInjectRemoteHostTraffic()) {
    if (envelope.version && envelope.version !== PROTOCOL_VERSION) {
      return;
    }
    if (safeText(envelope.target) && safeText(envelope.target) !== "function-kit-ui") {
      return;
    }
    if (safeText(envelope.kitId) && safeText(state.kitId) && safeText(envelope.kitId) !== safeText(state.kitId)) {
      return;
    }
    postToKit(envelope, { log: false, mirror: false });
  }
}

function initRemoteAttachControls() {
  if (
    !elements.remoteChannelInput ||
    !elements.remoteConnectButton ||
    !elements.remoteDisconnectButton ||
    !elements.remoteModeSelect
  ) {
    return;
  }

  const stored = getRemoteAttachChannelPreference();
  if (stored) {
    elements.remoteChannelInput.value = stored;
    state.remoteAttach.channelId = stored;
  }

  const storedMode = getRemoteAttachModePreference();
  state.remoteAttach.mode = storedMode;
  elements.remoteModeSelect.value = storedMode;

  const storedToken = getRemoteAttachTokenPreference();
  state.remoteAttach.token = storedToken;
  if (elements.remoteTokenInput) {
    elements.remoteTokenInput.value = storedToken || "";
    elements.remoteTokenInput.addEventListener("input", () => {
      const token = normalizeRemoteAttachToken(elements.remoteTokenInput.value);
      state.remoteAttach.token = token;
      persistRemoteAttachToken(token);
    });
  }

  updateRemotePairCodeUi();
  updateRemoteAttachUi();

  elements.remoteConnectButton.addEventListener("click", () => void connectRemoteAttach(elements.remoteChannelInput.value));
  elements.remoteDisconnectButton.addEventListener("click", () => disconnectRemoteAttach());
  elements.remoteModeSelect.addEventListener("change", () => applyRemoteAttachMode(elements.remoteModeSelect.value, { persist: true }));

  if (elements.remoteGeneratePairCodeButton) {
    elements.remoteGeneratePairCodeButton.addEventListener("click", async () => {
      elements.remoteGeneratePairCodeButton.disabled = true;
      const resp = await createRemoteAttachPairCode();
      elements.remoteGeneratePairCodeButton.disabled = false;
      if (!resp.ok || !resp.code) {
        if (resp.status === 401) {
          alert("生成配对码需要 token：请先在上方填写 Experimental / Remote Attach token。");
        } else {
          alert(`生成失败：HTTP ${resp.status || "error"}`);
        }
        return;
      }

      setRemotePairCode(resp.code, resp.expiresAtEpochMs);
      const copied = await copyToClipboard(resp.code);
      flashRemoteAttachHint(copied ? "已生成并复制配对码。" : "已生成配对码。");
    });
  }

  if (elements.remoteCopyPairCodeButton) {
    elements.remoteCopyPairCodeButton.addEventListener("click", async () => {
      const code = safeText(elements.remotePairCodeInput?.value) || safeText(state.remoteAttach.pairCode);
      if (!code) {
        alert("请先生成配对码。");
        return;
      }
      const ok = await copyToClipboard(code);
      if (!ok) {
        alert("复制失败。");
        return;
      }
      flashRemoteAttachHint("已复制配对码。");
    });
  }

  if (elements.remoteCopySseUrlButton) {
    elements.remoteCopySseUrlButton.addEventListener("click", async () => {
      const channelId = getActiveRemoteAttachChannelId();
      const url = getRemoteAttachSseUrl(channelId);
      if (!url) {
        alert("请先填写 channel。");
        return;
      }
      const ok = await copyToClipboard(url);
      if (!ok) {
        alert("复制失败。");
        return;
      }
      flashRemoteAttachHint("已复制 SSE URL。");
    });
  }

  if (elements.remoteCopyPostExampleButton) {
    elements.remoteCopyPostExampleButton.addEventListener("click", async () => {
      const channelId = getActiveRemoteAttachChannelId() || "remote-channel";
      const token = getActiveRemoteAttachToken();
      const postUrl = getRemoteAttachPostUrl();
      const example = {
        channelId,
        direction: "host->ui",
        origin: "remote-host",
        envelope: {
          version: PROTOCOL_VERSION,
          messageId: "remote-example-1",
          kitId: state.kitId || "kit-id",
          surface: state.surface || "panel",
          source: "host-adapter",
          target: "function-kit-ui",
          type: "context.sync",
          payload: { example: true }
        }
      };
      const authHeader = token ? ` -H \"Authorization: Bearer ${token}\"` : "";
      const curl = `curl -X POST ${postUrl}${authHeader} -H \"Content-Type: application/json\" -d '${JSON.stringify(example)}'`;
      const ok = await copyToClipboard(curl);
      if (!ok) {
        alert("复制失败。");
        return;
      }
      flashRemoteAttachHint("已复制 POST 示例（curl）。");
    });
  }

  if (elements.remoteClearChannelButton) {
    elements.remoteClearChannelButton.addEventListener("click", () => {
      const channelId = getActiveRemoteAttachChannelId();
      if (!channelId) {
        alert("请先填写 channel。");
        return;
      }
      const ok = confirm(`确定要清空 channel=${channelId} 的 history 吗？`);
      if (!ok) {
        return;
      }
      void clearRemoteAttachChannel(channelId);
    });
  }

  if (elements.remoteExportChannelButton) {
    elements.remoteExportChannelButton.addEventListener("click", () => {
      const channelId = getActiveRemoteAttachChannelId();
      if (!channelId) {
        alert("请先填写 channel。");
        return;
      }
      void exportRemoteAttachChannelHistory(channelId);
    });
  }

  if (elements.remoteRefreshChannelsButton) {
    elements.remoteRefreshChannelsButton.addEventListener("click", () => void refreshRemoteAttachChannels());
  }

  if (elements.remoteChannelsFilterInput) {
    elements.remoteChannelsFilterInput.addEventListener("input", () => renderRemoteAttachChannelsList());
  }

  if (elements.remoteChannelsList) {
    elements.remoteChannelsList.addEventListener("click", (event) => {
      const target = event.target && event.target.closest ? event.target.closest("[data-remote-channel]") : null;
      const channelId = safeText(target?.dataset?.remoteChannel);
      if (!channelId) {
        return;
      }
      const normalized = normalizeRemoteAttachChannel(channelId);
      if (normalized && state.remoteAttach.connected && normalizeRemoteAttachChannel(state.remoteAttach.channelId) === normalized) {
        if (elements.remoteAttachAdvanced) {
          elements.remoteAttachAdvanced.open = false;
        }
        return;
      }
      elements.remoteChannelInput.value = channelId;
      state.remoteAttach.channelId = channelId;
      persistRemoteAttachChannel(channelId);
      updateRemoteAttachUi();
      if (elements.remoteAttachAdvanced) {
        elements.remoteAttachAdvanced.open = false;
      }
      void connectRemoteAttach(channelId);
    });
  }

  if (elements.remoteAttachAdvanced) {
    elements.remoteAttachAdvanced.addEventListener("toggle", () => {
      if (elements.remoteAttachAdvanced.open) {
        void refreshRemoteAttachChannels();
      }
    });
  }
}

function flashPackagesHint(message) {
  if (!elements.packagesStatus) {
    return;
  }
  const text = safeText(message);
  if (!text) {
    return;
  }
  const token = nextId("packages-hint");
  state.packages.flashToken = token;
  elements.packagesStatus.textContent = text;
  setTimeout(() => {
    if (state.packages.flashToken === token) {
      updatePackagesUi();
    }
  }, 2400);
}

async function saveKitPackageZip(kitId, zipUrl) {
  const filename = kitPackageZipFilename(kitId);
  const bridge = globalThis.__kitstudioElectron__;
  if (bridge && typeof bridge.saveUrl === "function") {
    const result = await bridge.saveUrl({ suggestedName: filename, url: zipUrl });
    if (result && result.ok === true) {
      flashPackagesHint(`已保存 ZIP：${filename}`);
      return;
    }
    if (result && result.canceled) {
      flashPackagesHint("已取消保存 ZIP。");
      return;
    }
    flashPackagesHint(`保存 ZIP 失败：${safeText(result?.error) || "unknown"}`);
    return;
  }

  const a = document.createElement("a");
  a.href = zipUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  flashPackagesHint(`已开始下载 ZIP：${filename}`);
}

function initPackagesControls() {
  if (elements.packagesCatalogUrl) {
    elements.packagesCatalogUrl.textContent = kitPackagesCatalogUrl();
  }

  if (elements.packagesRefreshButton) {
    elements.packagesRefreshButton.addEventListener("click", () => void refreshKitPackages());
  }

  if (elements.packagesCopyCatalogUrlButton) {
    elements.packagesCopyCatalogUrlButton.addEventListener("click", async () => {
      const url = kitPackagesCatalogUrl();
      const ok = await copyToClipboard(url);
      if (!ok) {
        alert("复制失败。");
        return;
      }
      flashPackagesHint("已复制 Catalog URL。");
    });
  }

  if (elements.packagesFilterInput) {
    elements.packagesFilterInput.addEventListener("input", () => renderPackagesList());
  }

  if (elements.packagesList) {
    elements.packagesList.addEventListener("click", async (event) => {
      const target = event.target && event.target.closest ? event.target.closest("[data-package-action]") : null;
      const action = safeText(target?.dataset?.packageAction);
      const kitId = safeText(target?.dataset?.kitId);
      if (!kitId) {
        return;
      }
      const zipUrl = kitPackageZipUrl(kitId);
      if (!zipUrl) {
        alert("ZIP URL 不可用。");
        return;
      }
      if (action === "download-zip") {
        await saveKitPackageZip(kitId, zipUrl);
        return;
      }
      if (action !== "copy-zip") {
        return;
      }
      const ok = await copyToClipboard(zipUrl);
      if (!ok) {
        alert("复制失败。");
        return;
      }
      flashPackagesHint(`已复制 ZIP URL（${kitId}）。`);
    });
  }

  updatePackagesUi();
}

function defaultContext() {
  return {
    sourceMessage: "对方刚刚说：这周先把第一版方案整理出来，晚上我再看。",
    conversationSummary: "当前对话目标是把第一版方案收口并给出今晚同步的时间边界。",
    personaChips: ["工作沟通", "简洁", "不强承诺", "可直接发送"],
    sourcePackage: "kitstudio.simulator"
  };
}

function kitStorageScopeKey(kitId) {
  const resolvedKitId = safeText(kitId);
  return resolvedKitId ? `kit:${resolvedKitId}` : "kit:unknown";
}

function ensureStorageScope(scopeKey) {
  const key = safeText(scopeKey) || "global";
  if (!isPlainObject(state.storageScopes.byKey[key])) {
    state.storageScopes.byKey[key] = {};
  }
  return state.storageScopes.byKey[key];
}

function getActiveStorageScopeKey() {
  const key = safeText(state.storageScopes.activeKey);
  return key || "global";
}

function getActiveStorage() {
  return ensureStorageScope(getActiveStorageScopeKey());
}

const state = {
  activePanel: "inspector",
  toolPanelsExpanded: false,
  leftPaneGroup: "core",
  channelId: null,
  kitId: null,
  surface: null,
  sessionId: null,
  availableKits: [],
  remoteAttach: {
    mode: "observe",
    status: "disconnected",
    channelId: null,
    token: null,
    pairCode: null,
    pairCodeExpiresAtEpochMs: null,
    connected: false,
    source: "sse",
    eventSource: null,
    lastError: null,
    connectedAtEpochMs: null,
    flashToken: null,
    seenEventIds: new Set(),
    channelsCache: []
  },
  packages: {
    status: "idle",
    lastError: null,
    items: [],
    flashToken: null
  },
  storeKit: {
    loaded: false,
    kits: [],
    catalog: {
      sources: [],
      packages: [],
      lastError: null,
      lastRefreshedAt: null
    },
    downloads: {
      byFileId: {}
    }
  },
  requestedPermissions: [],
  grantedPermissions: new Set(),
  context: defaultContext(),
  storageScopes: {
    activeKey: "global",
    byKey: {
      global: {}
    }
  },
  storageUi: {
    keyQuery: "",
    selectedKey: null,
    editorDirty: false,
    editorError: null
  },
  network: {
    records: [],
    selectedId: null
  },
  files: {
    records: [],
    selectedId: null
  },
  tasks: {
    byId: {},
    runningIds: [],
    historyIds: [],
    selectedId: null
  },
  aiMock: {
    mode: "demo",
    providerConfig: defaultAiProviderConfig(),
    records: [],
    selectedId: null,
    editorDirty: false,
    editorError: null,
    lastStatus: "-",
    lastCapture: null
  },
  pending: {
    filePick: null
  },
  inFlight: {
    networkByRequestId: {},
    requestIdByTaskId: {}
  },
  observe: {
    bestEffort: {
      enabled: false,
      throttleMs: 250,
      maxChars: 512,
      scheduledHandle: null,
      lastSentAtEpochMs: 0
    }
  },
  intercept: {
    registered: false,
    pendingByMessageId: {}
  },
  composer: {
    open: false,
    focused: false,
    composerId: null,
    text: "",
    selectionStart: 0,
    selectionEnd: 0
  },
  hostInput: {
    focused: false,
    valueLength: 0,
    selectionStart: 0,
    selectionEnd: 0,
    lastEvent: "idle",
    lastEventAtEpochMs: 0,
    lastDetails: null
  },
  fixture: {
    loaded: false,
    enabled: false,
    payloadByType: {},
    errorByType: {},
    queueByRequestType: {}
  },
  log: [],
  seed: 0,
  selectedLogId: null,
  inspector: {
    query: "",
    showUiToHost: true,
    showHostToUi: true,
    onlyErrors: false,
    threaded: false,
    expandedByRootId: {}
  },
  bridgeSchema: {
    loaded: false,
    versionConst: PROTOCOL_VERSION,
    surfaceEnum: ["inline", "panel", "editor"],
    sourceEnum: ["host-adapter", "function-kit-ui"],
    targetEnum: ["host-adapter", "function-kit-ui"],
    typeEnum: null
  }
};

function setStatus() {
  elements.sessionChannel.textContent = state.channelId || "-";
  elements.sessionKitId.textContent = state.kitId || "-";
  elements.sessionSurface.textContent = state.surface || "-";
  elements.sessionId.textContent = state.sessionId || "-";
  renderWorkspaceSummary();
}

function isToolPanel(panel) {
  return TOOL_PANELS.has(safeText(panel));
}

function getToolPanelCount(panel) {
  const wanted = safeText(panel);
  if (wanted === "network") {
    return Array.isArray(state.network?.records) ? state.network.records.length : 0;
  }
  if (wanted === "files") {
    return Array.isArray(state.files?.records) ? state.files.records.length : 0;
  }
  if (wanted === "tasks") {
    const running = Array.isArray(state.tasks?.runningIds) ? state.tasks.runningIds.length : 0;
    const history = Array.isArray(state.tasks?.historyIds) ? state.tasks.historyIds.length : 0;
    return running + history;
  }
  return 0;
}

function setCountBadge(node, count) {
  if (!node) {
    return;
  }
  const value = Number.isFinite(count) ? Math.max(0, count) : 0;
  node.hidden = value <= 0;
  node.textContent = value > 99 ? "99+" : String(value);
}

function renderToolPanelsUi() {
  const networkCount = getToolPanelCount("network");
  const filesCount = getToolPanelCount("files");
  const tasksCount = getToolPanelCount("tasks");
  const total = networkCount + filesCount + tasksCount;
  const expanded = state.toolPanelsExpanded === true || isToolPanel(state.activePanel);

  setCountBadge(elements.tabNetworkCount, networkCount);
  setCountBadge(elements.tabFilesCount, filesCount);
  setCountBadge(elements.tabTasksCount, tasksCount);
  setCountBadge(elements.hostToolsToggleMeta, total);

  if (elements.hostToolsToggleButton) {
    elements.hostToolsToggleButton.setAttribute("aria-expanded", expanded ? "true" : "false");
  }
  if (elements.hostToolsBar) {
    elements.hostToolsBar.hidden = !expanded;
  }
}

function setActivePanel(panel, options = {}) {
  const wanted = safeText(panel);
  const knownPanels = new Set(elements.panels.map((node) => node.dataset.panel).filter(Boolean));
  const next = knownPanels.has(wanted) ? wanted : "inspector";
  state.activePanel = next;
  if (isToolPanel(next)) {
    state.toolPanelsExpanded = true;
  } else if (options.keepToolsExpanded !== true) {
    state.toolPanelsExpanded = false;
  }

  elements.tabs.forEach((tab) => {
    const selected = tab.dataset.panel === next;
    tab.setAttribute("aria-selected", selected ? "true" : "false");
  });

  elements.panels.forEach((node) => {
    node.hidden = node.dataset.panel !== next;
  });

  renderToolPanelsUi();
}

function getLeftPaneGroupPreference() {
  try {
    return safeText(localStorage.getItem(LEFT_PANE_GROUP_STORAGE_KEY));
  } catch {
    return "";
  }
}

function setLeftPaneGroup(group, options = {}) {
  const wanted = safeText(group);
  const knownGroups = new Set(elements.leftGroupTabs.map((tab) => safeText(tab.dataset.leftGroup)).filter(Boolean));
  if (!knownGroups.size) {
    return;
  }

  const next = knownGroups.has(wanted) ? wanted : knownGroups.has("core") ? "core" : [...knownGroups][0];
  state.leftPaneGroup = next;

  try {
    localStorage.setItem(LEFT_PANE_GROUP_STORAGE_KEY, next);
  } catch {
    // ignore
  }

  elements.leftGroupTabs.forEach((tab) => {
    const selected = safeText(tab.dataset.leftGroup) === next;
    tab.setAttribute("aria-selected", selected ? "true" : "false");
  });

  elements.leftGroupSections.forEach((node) => {
    const pinned = node.dataset.leftPinned === "true";
    const nodeGroup = safeText(node.dataset.leftGroup);
    const visible = pinned || !nodeGroup || next === "all" || nodeGroup === next;
    node.hidden = !visible;
  });

  const scrollToTop = options.scrollToTop !== false;
  if (scrollToTop && elements.paneLeft) {
    elements.paneLeft.scrollTop = 0;
  }
}

function formatTime(ms) {
  try {
    return new Date(ms).toLocaleTimeString();
  } catch {
    return "-";
  }
}

function validateEnvelope(envelope, direction) {
  const issues = [];
  const schema = state.bridgeSchema;

  if (!isPlainObject(envelope)) {
    return ["envelope:not_object"];
  }

  if (envelope.version !== schema.versionConst) {
    issues.push("version:invalid");
  }
  if (typeof envelope.messageId !== "string" || !envelope.messageId.trim()) {
    issues.push("messageId:missing");
  }
  if (typeof envelope.timestamp !== "string" || !envelope.timestamp.trim()) {
    issues.push("timestamp:missing");
  }
  if (typeof envelope.kitId !== "string" || !envelope.kitId.trim()) {
    issues.push("kitId:missing");
  }
  if (typeof envelope.surface !== "string" || !schema.surfaceEnum.includes(envelope.surface)) {
    issues.push("surface:invalid");
  }
  if (typeof envelope.source !== "string" || !schema.sourceEnum.includes(envelope.source)) {
    issues.push("source:invalid");
  }
  if (typeof envelope.target !== "string" || !schema.targetEnum.includes(envelope.target)) {
    issues.push("target:invalid");
  }
  if (typeof envelope.type !== "string" || !envelope.type.trim()) {
    issues.push("type:missing");
  } else if (Array.isArray(schema.typeEnum) && !schema.typeEnum.includes(envelope.type)) {
    issues.push("type:unknown");
  }
  if (!("payload" in envelope) || !isPlainObject(envelope.payload)) {
    issues.push("payload:invalid");
  }
  if ("replyTo" in envelope && (typeof envelope.replyTo !== "string" || !envelope.replyTo.trim())) {
    issues.push("replyTo:invalid");
  }

  if (direction === "ui->host") {
    if (envelope.source !== "function-kit-ui") {
      issues.push("direction:source_mismatch");
    }
    if (envelope.target !== "host-adapter") {
      issues.push("direction:target_mismatch");
    }
  } else if (direction === "host->ui") {
    if (envelope.source !== "host-adapter") {
      issues.push("direction:source_mismatch");
    }
    if (envelope.target !== "function-kit-ui") {
      issues.push("direction:target_mismatch");
    }
  }

  return issues;
}

function isErrorEnvelope(envelope, issues) {
  if (issues && issues.length) {
    return true;
  }
  const type = envelope?.type;
  return type === "bridge.error" || type === "permission.denied";
}

function matchesInspectorFilters(record, issues) {
  const filters = state.inspector;
  if (!filters.showUiToHost && record.direction === "ui->host") {
    return false;
  }
  if (!filters.showHostToUi && record.direction === "host->ui") {
    return false;
  }
  if (filters.onlyErrors && !isErrorEnvelope(record.envelope, issues)) {
    return false;
  }

  const query = (filters.query || "").trim().toLowerCase();
  if (!query) {
    return true;
  }

  const envelope = record.envelope || {};
  const haystack = [
    record.direction,
    envelope.type,
    envelope.messageId,
    envelope.replyTo,
    envelope.kitId,
    envelope.surface
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return haystack.includes(query);
}

function selectLogRecord(recordId) {
  state.selectedLogId = recordId;
  const record = state.log.find((item) => item.id === recordId) || null;
  if (!record) {
    elements.logDetails.textContent = "{}";
    return;
  }
  const issues = validateEnvelope(record.envelope, record.direction);
  const envelope = record.envelope && typeof record.envelope === "object" ? record.envelope : {};
  const messageId = typeof envelope.messageId === "string" ? envelope.messageId : "";
  const replyTo = typeof envelope.replyTo === "string" ? envelope.replyTo : "";

  const links = {};
  if (messageId) {
    const responses = state.log
      .filter((item) => item && isPlainObject(item.envelope) && item.envelope.replyTo === messageId)
      .map((item) => ({
        logId: item.id,
        direction: item.direction,
        at: item.at,
        type: item.envelope?.type || "unknown",
        messageId: item.envelope?.messageId || null,
        replyTo: item.envelope?.replyTo || null
      }));
    if (responses.length) {
      links.responses = responses;
    }
  }
  if (replyTo) {
    const request = state.log.find((item) => item && isPlainObject(item.envelope) && item.envelope.messageId === replyTo) || null;
    if (request) {
      links.request = {
        logId: request.id,
        direction: request.direction,
        at: request.at,
        type: request.envelope?.type || "unknown",
        messageId: request.envelope?.messageId || null,
        replyTo: request.envelope?.replyTo || null
      };
    }
  }

  elements.logDetails.textContent = prettyJson({
    ...record,
    validation: {
      schemaLoaded: state.bridgeSchema.loaded,
      ok: issues.length === 0,
      issues
    },
    links
  });
  updateLogSelectionUi();
}

function buildLogListItem(record, issues, { isChild = false, hasChildren = false, expanded = false, rootMessageId = "" } = {}) {
  const isError = isErrorEnvelope(record.envelope, issues);
  const item = document.createElement("div");
  item.className = [
    "log-item",
    isChild ? "log-item--child" : "",
    issues.length ? "log-item--invalid" : "",
    isError ? "log-item--error" : ""
  ]
    .filter(Boolean)
    .join(" ");
  item.dataset.id = record.id;

  const envelope = record.envelope || {};
  const titleParts = [];
  if (typeof envelope.messageId === "string" && envelope.messageId) {
    titleParts.push(`messageId=${envelope.messageId}`);
  }
  if (typeof envelope.replyTo === "string" && envelope.replyTo) {
    titleParts.push(`replyTo=${envelope.replyTo}`);
  }
  if (issues.length) {
    titleParts.push(`issues=${issues.join(",")}`);
  } else if (isError) {
    titleParts.push("error=true");
  }
  item.title = titleParts.join(" | ");

  const arrow = expanded ? "▾" : "▸";
  const dirText = escapeHtml(record.direction);
  const dirHtml = hasChildren
    ? `<button class="thread-toggle" type="button" aria-label="Toggle thread">${arrow}</button><span class="dir-text">${dirText}</span>`
    : isChild
      ? `<span class="thread-branch">↳</span><span class="dir-text">${dirText}</span>`
      : `<span class="dir-text">${dirText}</span>`;

  item.innerHTML = `
      <div class="dir">${dirHtml}</div>
      <div class="type">${escapeHtml(record.envelope?.type || "unknown")}</div>
      <div class="time">${escapeHtml(formatTime(record.at))}</div>
    `;

  item.addEventListener("click", () => selectLogRecord(record.id));

  if (hasChildren && rootMessageId) {
    const toggle = item.querySelector(".thread-toggle");
    if (toggle) {
      toggle.addEventListener("click", (event) => {
        event.stopPropagation();
        state.inspector.expandedByRootId[rootMessageId] = !(state.inspector.expandedByRootId[rootMessageId] === true);
        renderLogList();
      });
    }
  }

  return item;
}

function renderLogList({ preserveSelection = true } = {}) {
  const selected = preserveSelection ? state.selectedLogId : null;

  elements.logList.textContent = "";
  const fragment = document.createDocumentFragment();

  if (!state.inspector.threaded) {
    state.log.forEach((record) => {
      const issues = validateEnvelope(record.envelope, record.direction);
      if (!matchesInspectorFilters(record, issues)) {
        return;
      }
      fragment.appendChild(buildLogListItem(record, issues));
    });
  } else {
    const requestMessageIds = new Set();
    state.log.forEach((record) => {
      if (record.direction !== "ui->host" || !isPlainObject(record.envelope)) {
        return;
      }
      const messageId = safeText(record.envelope.messageId);
      if (messageId) {
        requestMessageIds.add(messageId);
      }
    });

    const childrenByReplyTo = new Map();
    state.log.forEach((record) => {
      if (record.direction !== "host->ui" || !isPlainObject(record.envelope)) {
        return;
      }
      const replyTo = safeText(record.envelope.replyTo);
      if (!replyTo) {
        return;
      }
      if (!childrenByReplyTo.has(replyTo)) {
        childrenByReplyTo.set(replyTo, []);
      }
      childrenByReplyTo.get(replyTo).push(record);
    });

    if (selected) {
      const selectedRecord = state.log.find((item) => item && item.id === selected) || null;
      if (selectedRecord && isPlainObject(selectedRecord.envelope)) {
        const rootId =
          selectedRecord.direction === "ui->host"
            ? safeText(selectedRecord.envelope.messageId)
            : safeText(selectedRecord.envelope.replyTo);
        if (rootId) {
          state.inspector.expandedByRootId[rootId] = true;
        }
      }
    }

    const queryActive = Boolean(safeText(state.inspector.query));

    state.log.forEach((record) => {
      if (!record || !isPlainObject(record.envelope)) {
        return;
      }
      const messageId = safeText(record.envelope.messageId);
      const replyTo = safeText(record.envelope.replyTo);

      const isChild = record.direction === "host->ui" && replyTo && requestMessageIds.has(replyTo);
      if (isChild) {
        return;
      }

      const issues = validateEnvelope(record.envelope, record.direction);
      const rootMatches = matchesInspectorFilters(record, issues);

      const children = record.direction === "ui->host" && messageId ? childrenByReplyTo.get(messageId) || [] : [];
      const filteredChildren = children.filter((child) => {
        const childIssues = validateEnvelope(child.envelope, child.direction);
        return matchesInspectorFilters(child, childIssues);
      });

      const showRoot = rootMatches || filteredChildren.length > 0;
      if (!showRoot) {
        return;
      }

      const hasChildren = children.length > 0;
      const expanded =
        hasChildren &&
        (state.inspector.expandedByRootId[messageId] === true || (queryActive && filteredChildren.length > 0));

      fragment.appendChild(
        buildLogListItem(record, issues, {
          isChild: false,
          hasChildren,
          expanded,
          rootMessageId: messageId
        })
      );

      if (expanded) {
        filteredChildren.forEach((child) => {
          const childIssues = validateEnvelope(child.envelope, child.direction);
          fragment.appendChild(buildLogListItem(child, childIssues, { isChild: true }));
        });
      }
    });
  }

  elements.logList.appendChild(fragment);

  if (selected) {
    selectLogRecord(selected);
  } else if (state.log.length === 0) {
    elements.logDetails.textContent = "{}";
  }

  updateLogSelectionUi();
}

function updateLogSelectionUi() {
  const selectedId = state.selectedLogId;
  [...elements.logList.querySelectorAll(".log-item")].forEach((node) => {
    node.classList.toggle("log-item--selected", Boolean(selectedId) && node.dataset.id === selectedId);
  });
}

function logEnvelope(
  direction,
  envelope,
  { at = Date.now(), origin = null, channelId = null, eventId = null, seq = null } = {}
) {
  const record = {
    id: nextId("log"),
    at: Number.isFinite(at) ? at : Date.now(),
    direction,
    envelope
  };

  if (origin) {
    record.origin = origin;
  }
  if (channelId) {
    record.channelId = channelId;
  }
  if (eventId) {
    record.eventId = eventId;
  }
  if (Number.isFinite(seq)) {
    record.seq = seq;
  }
  state.log.push(record);
  renderLogList();
  updateLogSelectionUi();
  elements.logList.scrollTop = elements.logList.scrollHeight;
  updateAiMockSaveLastAvailability();
}

function clearLog() {
  state.log = [];
  state.selectedLogId = null;
  state.remoteAttach?.seenEventIds?.clear?.();
  renderLogList({ preserveSelection: false });
  updateAiMockSaveLastAvailability();
}

function buildSessionSnapshot() {
  return {
    kind: "kitstudio.session",
    version: 1,
    exportedAt: nowIso(),
    kitId: state.kitId,
    surface: state.surface,
    sessionId: state.sessionId,
    context: state.context,
    requestedPermissions: state.requestedPermissions,
    grantedPermissions: Array.from(state.grantedPermissions),
    storageScopeKey: getActiveStorageScopeKey(),
    storageScopes: state.storageScopes.byKey,
    storage: getActiveStorage(),
    targetInput: elements.targetInput.value || "",
    log: state.log
  };
}

function buildWorkspaceSnapshot({ includeToken = false } = {}) {
  const token = includeToken ? getActiveRemoteAttachToken() : null;
  const remoteAttach = {
    channelId: getActiveRemoteAttachChannelId(),
    mode: normalizeRemoteAttachMode(state.remoteAttach.mode) || "observe",
    ...(state.remoteAttach.connected === true ? { autoConnect: true } : null),
    ...(token ? { token } : null)
  };

  return {
    kind: "kitstudio.workspace",
    version: 1,
    exportedAt: nowIso(),
    kitId: state.kitId,
    ui: {
      themePreference: getThemePreference(),
      runnerPreset: getRunnerPresetPreference(),
      runnerScale: getRunnerScalePreference(),
      keyboardMock: getKeyboardMockPreference()
    },
    aiMock: {
      mode: normalizeAiMockMode(state.aiMock?.mode) || "demo",
      records: state.aiMock?.records || []
    },
    remoteAttach,
    session: buildSessionSnapshot()
  };
}

function formatFileTimestamp(date = new Date()) {
  const pad = (n) => String(n).padStart(2, "0");
  return (
    String(date.getFullYear()) +
    pad(date.getMonth() + 1) +
    pad(date.getDate()) +
    "-" +
    pad(date.getHours()) +
    pad(date.getMinutes()) +
    pad(date.getSeconds())
  );
}

function downloadJson(filename, data) {
  const blob = new Blob([prettyJson(data)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function isElectronEnvironment() {
  try {
    return typeof navigator === "object" && /Electron/i.test(navigator.userAgent || "");
  } catch {
    return false;
  }
}

async function saveJsonFile(filename, data) {
  const bridge = globalThis.__kitstudioElectron__;
  if (bridge && typeof bridge.saveJson === "function") {
    const result = await bridge.saveJson({ suggestedName: filename, data });
    if (result && result.ok === true) {
      return true;
    }
    return false;
  }

  if (isElectronEnvironment()) {
    alert("当前在 Electron 环境，但导出桥接不可用。请重启 Electron（或改用 Web 版导出）。");
    return false;
  }

  downloadJson(filename, data);
  return true;
}

async function exportSession() {
  const kitId = state.kitId || "unknown-kit";
  const filename = `kitstudio-session-${kitId}-${formatFileTimestamp()}.json`;
  await saveJsonFile(filename, buildSessionSnapshot());
}

async function exportWorkspace() {
  const kitId = state.kitId || "workspace";
  const filename = `kitstudio-workspace-${kitId}-${formatFileTimestamp()}.json`;
  const token = getActiveRemoteAttachToken();
  const includeToken = token
    ? confirm("导出工作区将包含 Experimental / Remote Attach token（明文）。\n\n确定包含？取消=不包含。")
    : false;
  await saveJsonFile(filename, buildWorkspaceSnapshot({ includeToken }));
}

function normalizeImportedLog(log) {
  if (!Array.isArray(log)) {
    return [];
  }
  return log
    .map((item) => {
      if (!item || typeof item !== "object") {
        return null;
      }
      const direction = item.direction === "ui->host" || item.direction === "host->ui" ? item.direction : "ui->host";
      const at = Number.isFinite(item.at) ? item.at : Date.now();
      const envelope = isPlainObject(item.envelope) ? item.envelope : item.envelope;
      const origin = safeText(item.origin) || null;
      const channelId = safeText(item.channelId) || null;
      const eventId = safeText(item.eventId) || null;
      const seq = Number.isFinite(item.seq) ? item.seq : null;
      return {
        id: typeof item.id === "string" && item.id ? item.id : nextId("log"),
        at,
        direction,
        envelope,
        origin,
        channelId,
        eventId,
        seq
      };
    })
    .filter(Boolean);
}

function cloneJson(value) {
  if (value === null || value === undefined) {
    return value;
  }
  try {
    return JSON.parse(JSON.stringify(value));
  } catch {
    return value;
  }
}

function loadFixtureFromLog(logRecords) {
  const payloadByType = {};
  const errorByType = {};
  const queueByRequestType = {};
  const responseRecordsByReplyTo = new Map();

  (Array.isArray(logRecords) ? logRecords : []).forEach((record) => {
    if (!record || !isPlainObject(record.envelope)) {
      return;
    }
    const envelope = record.envelope;
    if (typeof envelope.type !== "string" || !envelope.type) {
      return;
    }

    if (record.direction === "host->ui") {
      if (isPlainObject(envelope.payload)) {
        payloadByType[envelope.type] = envelope.payload;
      }
      if (isPlainObject(envelope.error)) {
        errorByType[envelope.type] = envelope.error;
      }
      if (typeof envelope.replyTo === "string" && envelope.replyTo) {
        if (!responseRecordsByReplyTo.has(envelope.replyTo)) {
          responseRecordsByReplyTo.set(envelope.replyTo, []);
        }
        responseRecordsByReplyTo.get(envelope.replyTo).push(record);
      }
    }

    if (record.direction === "ui->host") {
      const requestType = envelope.type;
      const requestMessageId = typeof envelope.messageId === "string" ? envelope.messageId : "";
      if (!requestType || !requestMessageId) {
        return;
      }
      const responses = responseRecordsByReplyTo.get(requestMessageId) || [];
      if (!responses.length) {
        return;
      }

      const responseTemplates = responses
        .map((responseRecord) => responseRecord?.envelope)
        .filter((responseEnvelope) => isPlainObject(responseEnvelope) && typeof responseEnvelope.type === "string")
        .map((responseEnvelope) => ({
          type: responseEnvelope.type,
          payload: cloneJson(responseEnvelope.payload),
          error: cloneJson(responseEnvelope.error)
        }));

      if (!responseTemplates.length) {
        return;
      }

      if (!Array.isArray(queueByRequestType[requestType])) {
        queueByRequestType[requestType] = [];
      }
      queueByRequestType[requestType].push(responseTemplates);
    }
  });

  state.fixture.payloadByType = payloadByType;
  state.fixture.errorByType = errorByType;
  state.fixture.queueByRequestType = queueByRequestType;
  state.fixture.loaded = Object.keys(payloadByType).length > 0;
  elements.fixtureModeCheckbox.disabled = !state.fixture.loaded;
  if (!state.fixture.loaded) {
    state.fixture.enabled = false;
    elements.fixtureModeCheckbox.checked = false;
    return;
  }

  // Default to enabled after importing a fixture session.
  state.fixture.enabled = true;
  elements.fixtureModeCheckbox.checked = true;
}

function tryHandleWithFixture(envelope) {
  if (!state.fixture.enabled) {
    return false;
  }
  if (!envelope || typeof envelope !== "object") {
    return false;
  }

  const requestType = typeof envelope.type === "string" ? envelope.type : "";
  const replyTo = typeof envelope.messageId === "string" ? envelope.messageId : null;
  if (!requestType || !replyTo) {
    return false;
  }
  if (requestType === "ai.request") {
    return false;
  }

  const queue = state.fixture.queueByRequestType?.[requestType];
  if (Array.isArray(queue) && queue.length > 0) {
    const templates = queue.shift();
    if (Array.isArray(templates) && templates.length > 0) {
      templates.forEach((template) => {
        if (!template || typeof template.type !== "string") {
          return;
        }
        const payload = isPlainObject(template.payload) ? template.payload : {};
        postToKit(buildHostEnvelope(template.type, cloneJson(payload), { replyTo, error: cloneJson(template.error) }));
      });
      return true;
    }
  }

  const fallbackResponseTypeMap = {
    "candidates.regenerate": "candidates.render",
    "ai.request": "ai.response",
    "network.fetch": "network.fetch.result",
    "files.pick": "files.pick.result",
    "tasks.sync.request": "tasks.sync",
    "task.cancel": "task.cancel.ack"
  };
  const responseType = fallbackResponseTypeMap[requestType];
  if (!responseType) {
    return false;
  }

  const payload = state.fixture.payloadByType[responseType];
  if (!isPlainObject(payload)) {
    return false;
  }
  const error = state.fixture.errorByType[responseType];
  postToKit(buildHostEnvelope(responseType, cloneJson(payload), { replyTo, error: cloneJson(error) }));
  return true;
}

async function importSessionFromFile(file) {
  const text = await file.text();
  const snapshot = safeJsonParse(text, null);
  if (!snapshot || typeof snapshot !== "object") {
    throw new Error("Invalid JSON session snapshot.");
  }

  if (snapshot.kind === "kitstudio.attach.channel" && snapshot.version === 1) {
    const events = Array.isArray(snapshot.events) ? snapshot.events : [];
    const channelId = safeText(snapshot.channelId) || null;
    const importedSurface = safeText(snapshot.surface);

    const records = events
      .map((event) => {
        if (!event || typeof event !== "object") {
          return null;
        }

        const envelope = event.envelope;
        if (!isPlainObject(envelope)) {
          return null;
        }

        const directionRaw = safeText(event.direction) || inferDirectionFromEnvelope(envelope);
        const direction = directionRaw === "ui->host" || directionRaw === "host->ui" ? directionRaw : null;
        if (!direction) {
          return null;
        }

        const at = Number.isFinite(event.receivedAtEpochMs) ? event.receivedAtEpochMs : Date.now();
        return {
          id: safeText(event.eventId) || nextId("log"),
          at,
          direction,
          envelope,
          origin: safeText(event.origin) || null,
          channelId: safeText(event.channelId) || channelId || null,
          eventId: safeText(event.eventId) || null,
          seq: Number.isFinite(event.seq) ? event.seq : null
        };
      })
      .filter(Boolean);

    state.log = normalizeImportedLog(records);
    state.selectedLogId = null;
    renderLogList({ preserveSelection: false });
    loadFixtureFromLog(state.log);

    if (channelId && elements.remoteChannelInput) {
      elements.remoteChannelInput.value = channelId;
      state.remoteAttach.channelId = channelId;
      persistRemoteAttachChannel(channelId);
      updateRemoteAttachUi();
    }

    const importedKitId = safeText(snapshot.kitId);
    const inferredKitId = safeText(records.find((record) => record?.envelope?.kitId)?.envelope?.kitId);
    const kitId = importedKitId || inferredKitId;
    if (kitId) {
      elements.kitSelect.value = kitId;
      openKit(kitId, { resetPermissions: true, resetStorage: false, resetLog: false, preserveStorageScope: false });
    }

    if (importedSurface === "inline") {
      applyRunnerPreset("ime-inline", { persist: false });
    } else if (importedSurface === "panel") {
      applyRunnerPreset("ime-panel", { persist: false });
    }

    flashRemoteAttachHint("已导入 channel history（作为 Inspector log）。");
    return;
  }

  if (snapshot.kind !== "kitstudio.session" || snapshot.version !== 1) {
    throw new Error("Unsupported session snapshot format.");
  }

  if (isPlainObject(snapshot.context)) {
    state.context = snapshot.context;
    elements.contextEditor.value = prettyJson(state.context);
  }

  state.requestedPermissions = Array.isArray(snapshot.requestedPermissions) ? snapshot.requestedPermissions : [];
  state.grantedPermissions = new Set(Array.isArray(snapshot.grantedPermissions) ? snapshot.grantedPermissions : []);
  updatePermissionsUi();

  const importedScopes = snapshot.storageScopes;
  if (isPlainObject(importedScopes)) {
    const nextByKey = {};
    Object.entries(importedScopes).forEach(([key, value]) => {
      if (typeof key !== "string") {
        return;
      }
      if (!isPlainObject(value)) {
        return;
      }
      nextByKey[key] = value;
    });
    state.storageScopes.byKey = nextByKey;
  }

  const fallbackStorage = isPlainObject(snapshot.storage) ? snapshot.storage : {};
  const importedScopeKey =
    safeText(snapshot.storageScopeKey) || (typeof snapshot.kitId === "string" ? kitStorageScopeKey(snapshot.kitId) : "");
  state.storageScopes.activeKey = importedScopeKey || getActiveStorageScopeKey();
  ensureStorageScope(state.storageScopes.activeKey);
  if (!isPlainObject(importedScopes)) {
    state.storageScopes.byKey[state.storageScopes.activeKey] = fallbackStorage;
  }
  state.storageUi.selectedKey = null;
  state.storageUi.editorDirty = false;
  state.storageUi.editorError = null;
  renderStorageScopeOptions();
  renderStoragePanel({ preserveSelection: false });
  elements.targetInput.value = typeof snapshot.targetInput === "string" ? snapshot.targetInput : "";

  state.log = normalizeImportedLog(snapshot.log);
  state.selectedLogId = null;
  renderLogList({ preserveSelection: false });
  loadFixtureFromLog(state.log);

  const kitId = typeof snapshot.kitId === "string" ? snapshot.kitId : "";
  if (kitId) {
    elements.kitSelect.value = kitId;
    openKit(kitId, { resetPermissions: false, resetStorage: false, resetLog: false, preserveStorageScope: true });
  }
}

async function importWorkspaceFromFile(file) {
  const text = await file.text();
  const snapshot = safeJsonParse(text, null);
  if (!snapshot || typeof snapshot !== "object") {
    throw new Error("Invalid JSON workspace snapshot.");
  }

  if (snapshot.kind !== "kitstudio.workspace" || snapshot.version !== 1) {
    throw new Error("Unsupported workspace snapshot format.");
  }

  const ui = snapshot.ui;
  if (isPlainObject(ui)) {
    const themePreference = normalizeThemePreference(ui.themePreference);
    if (themePreference) {
      applyThemePreference(themePreference, { persist: true });
      if (elements.themeSelect) {
        elements.themeSelect.value = themePreference;
      }
    }

    const runnerPreset = normalizeRunnerPreset(ui.runnerPreset);
    if (runnerPreset) {
      applyRunnerPreset(runnerPreset, { persist: true });
    }
    const runnerScale = normalizeRunnerScale(ui.runnerScale);
    if (runnerScale != null) {
      applyRunnerScale(runnerScale, { persist: true });
    }
    const keyboardMock = normalizeKeyboardMockPreset(ui.keyboardMock);
    if (keyboardMock) {
      applyKeyboardMockPreset(keyboardMock, { persist: true });
    }
  }

  const aiMock = snapshot.aiMock;
  if (isPlainObject(aiMock)) {
    state.aiMock.mode = normalizeAiMockMode(aiMock.mode) || "demo";
    state.aiMock.records = normalizeAiMockRecords(aiMock.records);
    persistAiMockMode(state.aiMock.mode);
    persistAiMockRecords(state.aiMock.records);
    if (elements.aiMockModeSelect) {
      elements.aiMockModeSelect.value = state.aiMock.mode;
    }
    state.aiMock.selectedId = null;
    state.aiMock.editorDirty = false;
    state.aiMock.editorError = null;
    if (elements.aiMockEditor) {
      elements.aiMockEditor.value = "";
    }
    renderAiMockList();
    updateAiMockModeHint();
    updateAiMockSaveLastAvailability();
  }

  const remoteAttach = snapshot.remoteAttach;
  if (isPlainObject(remoteAttach)) {
    const channelId = normalizeRemoteAttachChannel(remoteAttach.channelId);
    if (channelId) {
      if (elements.remoteChannelInput) {
        elements.remoteChannelInput.value = channelId;
      }
      state.remoteAttach.channelId = channelId;
      persistRemoteAttachChannel(channelId);
    }

    if (Object.prototype.hasOwnProperty.call(remoteAttach, "token")) {
      const token = normalizeRemoteAttachToken(remoteAttach.token);
      if (elements.remoteTokenInput) {
        elements.remoteTokenInput.value = token || "";
      }
      state.remoteAttach.token = token;
      persistRemoteAttachToken(token);
    }

    const mode = normalizeRemoteAttachMode(remoteAttach.mode);
    if (mode) {
      applyRemoteAttachMode(mode, { persist: true });
    }

    if (elements.remoteAttachAdvanced && remoteAttach.advancedOpen === true) {
      elements.remoteAttachAdvanced.open = true;
    }
  }

  if (snapshot.session && typeof snapshot.session === "object") {
    const sessionText = prettyJson(snapshot.session);
    const sessionBlob =
      typeof File === "function"
        ? new File([sessionText], "kitstudio-session.json", { type: "application/json" })
        : new Blob([sessionText], { type: "application/json" });
    await importSessionFromFile(sessionBlob);
  } else {
    const kitId = safeText(snapshot.kitId);
    if (kitId) {
      elements.kitSelect.value = kitId;
      openKit(kitId);
    }
  }

  updateRemoteAttachUi();

  if (remoteAttach && remoteAttach.autoConnect === true) {
    void connectRemoteAttach(state.remoteAttach.channelId || elements.remoteChannelInput?.value || "");
  }
}

function buildHostEnvelope(type, payload = {}, extra = {}) {
  return {
    version: PROTOCOL_VERSION,
    messageId: nextId("host"),
    timestamp: nowIso(),
    kitId: state.kitId || extra.kitId || "unknown-kit",
    surface: state.surface || extra.surface || "panel",
    source: "host-adapter",
    target: "function-kit-ui",
    type,
    payload,
    ...(extra.replyTo ? { replyTo: extra.replyTo } : {}),
    ...(isPlainObject(extra.error) ? { error: extra.error } : {})
  };
}

function postToKit(envelope, { log = true, mirror = true, logMeta = null } = {}) {
  if (!state.channelId || !elements.kitFrame.contentWindow) {
    return;
  }
  const wrapped = { channelId: state.channelId, [WRAPPER_KEY]: envelope };
  elements.kitFrame.contentWindow.postMessage(wrapped, window.location.origin);

  if (mirror) {
    mirrorEnvelopeToRemote("host->ui", envelope);
  }

  if (log) {
    if (logMeta && typeof logMeta === "object") {
      logEnvelope("host->ui", envelope, logMeta);
    } else {
      logEnvelope("host->ui", envelope);
    }
  }
}

function readTargetInputSnapshot() {
  const text = typeof elements.targetInput?.value === "string" ? elements.targetInput.value : "";
  const rawSelectionStart = Number.isFinite(elements.targetInput?.selectionStart) ? elements.targetInput.selectionStart : text.length;
  const rawSelectionEnd = Number.isFinite(elements.targetInput?.selectionEnd) ? elements.targetInput.selectionEnd : rawSelectionStart;
  const selectionStart = Math.max(0, Math.min(text.length, rawSelectionStart));
  const selectionEnd = Math.max(0, Math.min(text.length, rawSelectionEnd));
  return {
    textLength: text.length,
    selectionStart,
    selectionEnd,
    selectionSize: Math.max(0, selectionEnd - selectionStart),
    focused: document.activeElement === elements.targetInput
  };
}

function formatSelectionLabel(selectionStart, selectionEnd) {
  if (!Number.isFinite(selectionStart) || !Number.isFinite(selectionEnd)) {
    return "-";
  }
  return selectionStart === selectionEnd ? `${selectionStart}` : `${selectionStart}-${selectionEnd}`;
}

function clipTextPreview(value, maxLength = 80) {
  if (typeof value !== "string" || value.length <= maxLength) {
    return value || "";
  }
  return `${value.slice(0, maxLength)}…`;
}

function describeTargetInputState(snapshot, lastEvent, lastDetails) {
  const eventName = safeText(lastEvent) || "idle";
  const details = isPlainObject(lastDetails) ? lastDetails : {};

  if (eventName.startsWith("ime_action.")) {
    return `IME ${eventName.replace("ime_action.", "")} · ${snapshot.textLength} chars${snapshot.focused ? " · focus" : ""}`;
  }

  if (details.inputType === "insertLineBreak") {
    return `newline · ${snapshot.textLength} chars${snapshot.focused ? " · focus" : ""}`;
  }

  if (snapshot.selectionSize > 0) {
    return `selected ${snapshot.selectionSize} chars · ${snapshot.textLength} total${snapshot.focused ? " · focus" : ""}`;
  }

  if (snapshot.textLength === 0) {
    return snapshot.focused ? "ready · empty · focus" : "idle · empty";
  }

  if (eventName === "targetInput.clear") {
    return snapshot.focused ? "cleared · empty · focus" : "cleared · empty";
  }

  if (eventName === "targetInput.enter") {
    return details.autoImeIntent === true
      ? `enter -> IME intent · ${snapshot.textLength} chars${snapshot.focused ? " · focus" : ""}`
      : `enter -> newline · ${snapshot.textLength} chars${snapshot.focused ? " · focus" : ""}`;
  }

  if (eventName === "targetInput.input") {
    return `typing · ${snapshot.textLength} chars · caret ${snapshot.selectionEnd}${snapshot.focused ? " · focus" : ""}`;
  }

  if (eventName === "targetInput.select") {
    return `caret ${snapshot.selectionEnd} · ${snapshot.textLength} chars${snapshot.focused ? " · focus" : ""}`;
  }

  return `${eventName} · ${snapshot.textLength} chars · sel ${formatSelectionLabel(snapshot.selectionStart, snapshot.selectionEnd)}${snapshot.focused ? " · focus" : ""}`;
}

function describeObserveSummary(observe, observeRequested, observeGranted) {
  if (observe?.enabled) {
    return `live · ${observe.throttleMs}ms / ${observe.maxChars} chars`;
  }
  if (observeRequested && !observeGranted) {
    return "blocked · permission";
  }
  return observeRequested ? "off · kit idle" : "off";
}

function describeInterceptSummary(interceptAllowed, interceptRegistered, interceptRequested) {
  if (interceptRegistered && interceptAllowed) {
    return "intent active";
  }
  if (interceptRequested && !interceptAllowed) {
    return "blocked · permission";
  }
  return interceptAllowed ? "newline only" : interceptRequested ? "blocked" : "newline";
}

function describeComposerSummary(composerTextLength) {
  if (!state.composer.open) {
    return "closed";
  }
  return state.composer.focused ? `live · ${composerTextLength} chars` : `open · ${composerTextLength} chars`;
}

function setStatusCallout(node, text, tone = "muted") {
  if (!node) {
    return;
  }
  node.textContent = text;
  node.className = "status-callout";
  node.classList.add(`status-callout--${tone}`);
}

function buildHostInputStatusModel({
  snapshot,
  observe,
  observeRequested,
  observeGranted,
  interceptAllowed,
  interceptRegistered,
  interceptRequested,
  lastEvent,
  lastDetails
}) {
  const eventName = safeText(lastEvent) || "idle";
  const details = isPlainObject(lastDetails) ? lastDetails : {};

  if (observeRequested && !observeGranted) {
    return {
      tone: "warn",
      statusText: "Observe 被拦住：先在 Permissions 里授权 input.observe.best_effort。",
      hintText: "下一步：授权后重新打字，确认 context.sync 会自动更新。"
    };
  }

  if (interceptRequested && !interceptAllowed) {
    return {
      tone: "warn",
      statusText: "IME action 被拦住：先在 Permissions 里授权 send.intercept.ime_action。",
      hintText: "下一步：授权后再对比 Shift+Enter 和 Enter。"
    };
  }

  if (eventName.startsWith("ime_action.")) {
    return {
      tone: "ok",
      statusText: "IME action 已生效：Enter 现在会走 send.intercept.ime_action，宿主结果也会落回输入框。",
      hintText: "下一步：再选中一段文字，确认 selectedText 和 IME action 可以一起观察。"
    };
  }

  if (details.inputType === "insertLineBreak") {
    return {
      tone: "ok",
      statusText: "本地换行：Shift+Enter 只会插入换行，不会触发 IME intent。",
      hintText: interceptRegistered
        ? "下一步：再按 Enter，确认它会切到 IME intent。"
        : "下一步：如果要测 IME action，让 kit 注册 send.intercept.ime_action。"
    };
  }

  if (snapshot.selectionSize > 0) {
    return {
      tone: "ok",
      statusText: `选中已生效：${snapshot.selectionSize} chars 已选中，下一次 context.sync 会带上 selectedText。`,
      hintText: observe?.enabled
        ? "下一步：继续输入或切回 kit，确认最近一次上下文快照里的 selectedText。"
        : "下一步：在 kit 里开启 input.observe.best_effort，再继续输入看自动同步。"
    };
  }

  if (observe?.enabled && snapshot.focused && snapshot.textLength > 0) {
    return {
      tone: "ok",
      statusText: `输入中：当前 ${snapshot.textLength} chars，context.sync 会跟着更新。`,
      hintText: interceptRegistered
        ? "下一步：对比 Shift+Enter 和 Enter 的差异。"
        : interceptAllowed
          ? "下一步：kit 还没注册 send.intercept.ime_action；注册后再按 Enter。"
          : "下一步：先选中一段文字，再去比较本地换行和 IME action。"
    };
  }

  if (snapshot.focused) {
    return {
      tone: "muted",
      statusText: "就绪：目标输入框已聚焦，可以直接打字或选中内容。",
      hintText: "下一步：先输入几行文字，再选中一段看 selectedText。"
    };
  }

  if (snapshot.textLength === 0) {
    return {
      tone: "muted",
      statusText: "就绪：点击输入框开始。打字、选中和 Enter / Shift+Enter 差异都会在这里给出反馈。",
      hintText: "下一步：输入几行文字，然后测试 selection 和 Enter / Shift+Enter。"
    };
  }

  return {
    tone: "muted",
    statusText: `待继续：本地输入框里还有 ${snapshot.textLength} chars，重新聚焦后可继续验证。`,
    hintText: "下一步：点击输入框继续，或清空后重新做一轮本地输入验证。"
  };
}

function appendStatusPill(container, label, tone = "muted") {
  if (!container) {
    return;
  }
  const pill = document.createElement("span");
  pill.className = ["pill", `pill--${tone}`].join(" ");
  pill.textContent = label;
  container.appendChild(pill);
}

function renderWorkspaceSummary() {
  const requestedPermissions = Array.isArray(state.requestedPermissions) ? state.requestedPermissions : [];
  const networkCount = Array.isArray(state.network?.records) ? state.network.records.length : 0;
  const remoteMode = normalizeRemoteAttachMode(state.remoteAttach?.mode) || "observe";
  const remoteStatus = state.remoteAttach?.connected === true ? "connected" : safeText(state.remoteAttach?.status) || "disconnected";
  const workspaceSummary = state.kitId
    ? `${state.kitId} · ${state.surface || "loading"} · ${state.sessionId || "booting"}`
    : "未打开 kit";

  if (elements.workspaceSummary) {
    elements.workspaceSummary.textContent = workspaceSummary;
  }
  if (elements.permissionSummary) {
    elements.permissionSummary.textContent = `${state.grantedPermissions.size} / ${requestedPermissions.length} granted`;
  }
  if (elements.networkSummary) {
    elements.networkSummary.textContent = `${state.grantedPermissions.has("network.fetch") ? "enabled" : "idle"} · ${networkCount} req`;
  }
  if (elements.remoteSummary) {
    if (state.remoteAttach?.connected === true) {
      elements.remoteSummary.textContent = `Remote Attach · experimental · ${remoteMode}`;
    } else if (remoteStatus === "error") {
      elements.remoteSummary.textContent = "Remote Attach · experimental · error";
    } else {
      elements.remoteSummary.textContent = "Remote Attach · off by default";
    }
  }

  if (!elements.hostCapabilitySummary) {
    return;
  }

  elements.hostCapabilitySummary.textContent = "";
  appendStatusPill(elements.hostCapabilitySummary, state.hostInput.lastEvent !== "idle" ? "Typing live" : "Typing idle", state.hostInput.lastEvent !== "idle" ? "ok" : "muted");
  appendStatusPill(
    elements.hostCapabilitySummary,
    state.observe?.bestEffort?.enabled ? "Observe on" : "Observe off",
    state.observe?.bestEffort?.enabled ? "ok" : requestedPermissions.includes("input.observe.best_effort") ? "warn" : "muted"
  );
  appendStatusPill(
    elements.hostCapabilitySummary,
    state.intercept?.registered ? "Intercept ready" : "Intercept idle",
    state.intercept?.registered
      ? "ok"
      : state.grantedPermissions.has("send.intercept.ime_action") || requestedPermissions.includes("send.intercept.ime_action")
        ? "warn"
        : "muted"
  );
  appendStatusPill(
    elements.hostCapabilitySummary,
    state.grantedPermissions.has("network.fetch") ? "Network on" : "Network off",
    state.grantedPermissions.has("network.fetch") ? "ok" : requestedPermissions.includes("network.fetch") ? "warn" : "muted"
  );
  appendStatusPill(elements.hostCapabilitySummary, state.composer.open ? "Composer open" : "Composer closed", state.composer.open ? "ok" : "muted");
}

function renderHostInputLab() {
  const snapshot = readTargetInputSnapshot();
  const targetText = typeof elements.targetInput?.value === "string" ? elements.targetInput.value : "";
  const selectedText = snapshot.selectionSize > 0 ? targetText.slice(snapshot.selectionStart, snapshot.selectionEnd) : "";
  const composerTextLength = typeof state.composer?.text === "string" ? state.composer.text.length : 0;
  const observe = state.observe?.bestEffort;
  const requestedPermissions = Array.isArray(state.requestedPermissions) ? state.requestedPermissions : [];
  const observeRequested = requestedPermissions.includes("input.observe.best_effort");
  const observeGranted = state.grantedPermissions.has("input.observe.best_effort");
  const interceptAllowed = state.grantedPermissions.has("send.intercept.ime_action");
  const interceptRequested = requestedPermissions.includes("send.intercept.ime_action");
  const interceptRegistered = state.intercept?.registered === true;
  const statusModel = buildHostInputStatusModel({
    snapshot,
    observe,
    observeRequested,
    observeGranted,
    interceptAllowed,
    interceptRegistered,
    interceptRequested,
    lastEvent: state.hostInput.lastEvent,
    lastDetails: state.hostInput.lastDetails
  });

  if (elements.targetInputState) {
    elements.targetInputState.textContent = describeTargetInputState(snapshot, state.hostInput.lastEvent, state.hostInput.lastDetails);
  }
  if (elements.observeStateSummary) {
    elements.observeStateSummary.textContent = describeObserveSummary(observe, observeRequested, observeGranted);
  }
  if (elements.interceptStateSummary) {
    elements.interceptStateSummary.textContent = describeInterceptSummary(interceptAllowed, interceptRegistered, interceptRequested);
  }
  if (elements.composerStateSummary) {
    elements.composerStateSummary.textContent = describeComposerSummary(composerTextLength);
  }
  if (elements.hostInputStatusLine) {
    setStatusCallout(elements.hostInputStatusLine, statusModel.statusText, statusModel.tone);
  }
  if (elements.hostInputHint) {
    elements.hostInputHint.textContent = statusModel.hintText;
  }
  if (elements.composerPreview) {
    elements.composerPreview.textContent = prettyJson({
      targetInput: {
        focused: snapshot.focused,
        textLength: snapshot.textLength,
        selectionStart: snapshot.selectionStart,
        selectionEnd: snapshot.selectionEnd,
        selectionSize: snapshot.selectionSize,
        selectedTextPreview: clipTextPreview(selectedText, 64),
        lastEvent: safeText(state.hostInput.lastEvent) || "idle",
        lastDetails: state.hostInput.lastDetails
      },
      composer: {
        open: state.composer.open,
        focused: state.composer.focused,
        composerId: state.composer.composerId,
        text: state.composer.text,
        selectionStart: state.composer.selectionStart,
        selectionEnd: state.composer.selectionEnd
      }
    });
  }
}

function updateHostInputState(trigger, { emitToKit = false, details = null } = {}) {
  const snapshot = readTargetInputSnapshot();
  state.hostInput.focused = snapshot.focused;
  state.hostInput.valueLength = snapshot.textLength;
  state.hostInput.selectionStart = snapshot.selectionStart;
  state.hostInput.selectionEnd = snapshot.selectionEnd;
  state.hostInput.lastEvent = safeText(trigger) || "update";
  state.hostInput.lastEventAtEpochMs = Date.now();
  state.hostInput.lastDetails = isPlainObject(details) ? details : null;

  renderHostInputLab();
  renderWorkspaceSummary();

  if (!emitToKit) {
    return;
  }

  postToKit(
    buildHostEnvelope("host.state.update", {
      label: safeText(trigger) || "targetInput.update",
      details: {
        textLength: snapshot.textLength,
        selectionStart: snapshot.selectionStart,
        selectionEnd: snapshot.selectionEnd,
        selectionSize: snapshot.selectionSize,
        focused: snapshot.focused,
        ...(isPlainObject(details) ? details : null)
      }
    })
  );
}

function updatePermissionsUi() {
  elements.permissionsList.textContent = "";
  const perms = Array.isArray(state.requestedPermissions) ? state.requestedPermissions : [];

  if (!perms.length) {
    const empty = document.createElement("div");
    empty.className = "muted";
    empty.textContent = "等待 bridge.ready 提供 requestedPermissions";
    elements.permissionsList.appendChild(empty);
    renderWorkspaceSummary();
    renderHostInputLab();
    return;
  }

  perms.forEach((permission) => {
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className =
      "h-4 w-4 rounded border border-input text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";
    checkbox.checked = state.grantedPermissions.has(permission);
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        state.grantedPermissions.add(permission);
      } else {
        state.grantedPermissions.delete(permission);
      }
    });
    const text = document.createElement("span");
    text.textContent = permission;
    label.append(checkbox, text);
    elements.permissionsList.appendChild(label);
  });

  renderWorkspaceSummary();
  renderHostInputLab();
}

function syncPermissions() {
  postToKit(
    buildHostEnvelope("permissions.sync", {
      grantedPermissions: Array.from(state.grantedPermissions)
    })
  );
}

function clampInt(value, minValue, maxValue, fallback) {
  const parsed = typeof value === "number" ? value : Number.parseInt(String(value), 10);
  if (!Number.isFinite(parsed)) {
    return fallback;
  }
  return Math.min(maxValue, Math.max(minValue, Math.round(parsed)));
}

function buildObservedContext({ maxChars = 512 } = {}) {
  const resolvedMaxChars = clampInt(maxChars, 16, 4096, 512);
  const text = typeof elements.targetInput?.value === "string" ? elements.targetInput.value : "";
  const selectionStart = Number.isFinite(elements.targetInput?.selectionStart) ? elements.targetInput.selectionStart : null;
  const selectionEnd = Number.isFinite(elements.targetInput?.selectionEnd) ? elements.targetInput.selectionEnd : null;

  const safeStart = selectionStart != null ? Math.max(0, Math.min(text.length, selectionStart)) : text.length;
  const safeEnd = selectionEnd != null ? Math.max(0, Math.min(text.length, selectionEnd)) : safeStart;

  const selectedText = safeEnd > safeStart ? text.slice(safeStart, safeEnd) : "";
  const beforeCursorStart = Math.max(0, safeStart - resolvedMaxChars);
  const beforeCursor = text.slice(beforeCursorStart, safeStart);
  const afterCursorEnd = Math.min(text.length, safeEnd + resolvedMaxChars);
  const afterCursor = text.slice(safeEnd, afterCursorEnd);

  return {
    ...state.context,
    selectionStart: safeStart,
    selectionEnd: safeEnd,
    beforeCursor,
    selectedText,
    afterCursor,
    preeditText: state.composer?.open && typeof state.composer?.text === "string" ? state.composer.text : ""
  };
}

function syncContext(replyTo, options = {}) {
  const resolved = options && typeof options === "object" ? options : {};
  const context =
    resolved.context && typeof resolved.context === "object" ? resolved.context : state.context;

  const payload = { context };
  if (resolved.request && typeof resolved.request === "object") {
    payload.request = resolved.request;
  }
  if (resolved.observe && typeof resolved.observe === "object") {
    payload.observe = resolved.observe;
  }

  postToKit(buildHostEnvelope("context.sync", payload, replyTo ? { replyTo } : {}));
}

function scheduleBestEffortContextSync(trigger) {
  const observer = state.observe?.bestEffort;
  if (!observer || observer.enabled !== true) {
    return;
  }
  if (!state.grantedPermissions.has("context.read")) {
    return;
  }

  const throttleMs = clampInt(observer.throttleMs, 16, 5000, 250);
  const maxChars = clampInt(observer.maxChars, 16, 4096, 512);
  observer.throttleMs = throttleMs;
  observer.maxChars = maxChars;

  const now = Date.now();
  const elapsed = now - (Number.isFinite(observer.lastSentAtEpochMs) ? observer.lastSentAtEpochMs : 0);
  const delayMs = elapsed >= throttleMs ? 0 : throttleMs - elapsed;

  if (observer.scheduledHandle) {
    return;
  }

  observer.scheduledHandle = window.setTimeout(() => {
    observer.scheduledHandle = null;
    observer.lastSentAtEpochMs = Date.now();
    const context = buildObservedContext({ maxChars });
    syncContext(null, {
      context,
      request: { reason: "input.observe.best_effort", trigger: safeText(trigger) || "unknown" },
      observe: { bestEffort: { throttleMs, maxChars } }
    });
  }, delayMs);
}

function ensureKitAttached() {
  if (!state.channelId || !elements.kitFrame?.contentWindow) {
    alert("请先打开一个 kit（Runner 未就绪）。");
    return false;
  }
  return true;
}

function simulateBindingInvoke() {
  if (!ensureKitAttached()) {
    return;
  }

  const observedContext = buildObservedContext({ maxChars: state.observe?.bestEffort?.maxChars });
  const fallbackText =
    safeText(observedContext.sourceMessage) ||
    safeText(observedContext.conversationSummary) ||
    safeText(state.context?.sourceMessage) ||
    "";
  const clipboardText = safeText(observedContext.selectedText) || safeText(observedContext.beforeCursor) || fallbackText;

  postToKit(
    buildHostEnvelope("binding.invoke", {
      invocationId: nextId("invoke"),
      trigger: "kitstudio.simulator",
      binding: {
        id: `${state.kitId || "kit"}:binding`,
        title: "KitStudio 模拟触发"
      },
      context: observedContext,
      clipboardText: clipboardText ? clipboardText.slice(0, 220) : "",
      createdAtEpochMs: Date.now(),
      requestedPayloads: ["context.beforeCursor", "context.selectedText", "clipboard.text"],
      providedPayloads: ["context.beforeCursor", "context.selectedText"]
    })
  );
}

function simulateImeActionIntent() {
  if (!ensureKitAttached()) {
    return;
  }

  if (!state.grantedPermissions.has("send.intercept.ime_action")) {
    alert("缺少授权：send.intercept.ime_action。请在 Permissions 中开启后重试。");
    return;
  }

  if (!state.intercept.registered) {
    alert("尚未注册拦截：请先在 kit 内调用 send.intercept.ime_action.register。");
    return;
  }

  const observedContext = buildObservedContext({ maxChars: state.observe?.bestEffort?.maxChars });
  const envelope = buildHostEnvelope("send.intercept.ime_action.intent", {
    intent: {
      kind: "commit_text",
      actionId: nextId("ime-action"),
      text:
        typeof observedContext.beforeCursor === "string" && observedContext.beforeCursor.trim()
          ? observedContext.beforeCursor.slice(-32)
          : safeText(observedContext.sourceMessage).slice(0, 32) || "你好"
    },
    context: observedContext
  });

  const action = {
    kind: "commit_text",
    text: safeText(envelope.payload?.intent?.text),
    mode: "append"
  };

  const timeoutMs = 5000;
  const messageId = envelope.messageId;
  const timeoutHandle = window.setTimeout(() => {
    const pending = state.intercept.pendingByMessageId?.[messageId];
    if (!pending) {
      return;
    }
    delete state.intercept.pendingByMessageId[messageId];
    applyImeAction(pending.action, { allow: true, reason: "timeout->allow" });
    postToKit(
      buildHostEnvelope("host.state.update", {
        label: "send.intercept.ime_action.timeout -> allow（模拟）",
        details: { messageId, timeoutMs }
      })
    );
  }, timeoutMs);

  state.intercept.pendingByMessageId[messageId] = {
    action,
    createdAtEpochMs: Date.now(),
    timeoutMs,
    timeoutHandle
  };

  postToKit(envelope);
}

function applyImeAction(action, { allow = true, reason = null } = {}) {
  if (!allow) {
    return { applied: false, reason: reason || "blocked" };
  }

  const resolvedAction = action && typeof action === "object" ? action : {};
  const kind = safeText(resolvedAction.kind) || "unknown";
  const text = typeof resolvedAction.text === "string" ? resolvedAction.text : "";
  const mode = safeText(resolvedAction.mode) || "append";

  if (!text || !elements.targetInput) {
    return { applied: false, reason: reason || "no_text" };
  }

  const input = elements.targetInput;
  const currentValue = typeof input.value === "string" ? input.value : "";
  const selectionStart = Number.isFinite(input.selectionStart) ? input.selectionStart : currentValue.length;
  const selectionEnd = Number.isFinite(input.selectionEnd) ? input.selectionEnd : selectionStart;

  if (mode === "replace-all") {
    input.value = text;
    try {
      input.selectionStart = text.length;
      input.selectionEnd = text.length;
    } catch {
      // ignore
    }
    updateHostInputState(`ime_action.${kind}`, { details: { mode: "replace-all", insertedChars: text.length } });
    scheduleBestEffortContextSync(`ime_action.${kind}`);
    return { applied: true, kind, mode, insertedChars: text.length };
  }

  if (mode === "insert") {
    const nextValue = currentValue.slice(0, selectionStart) + text + currentValue.slice(selectionEnd);
    input.value = nextValue;
    const nextCursor = selectionStart + text.length;
    try {
      input.selectionStart = nextCursor;
      input.selectionEnd = nextCursor;
    } catch {
      // ignore
    }
    updateHostInputState(`ime_action.${kind}`, { details: { mode: "insert", insertedChars: text.length } });
    scheduleBestEffortContextSync(`ime_action.${kind}`);
    return { applied: true, kind, mode, insertedChars: text.length };
  }

  input.value = currentValue + text;
  try {
    input.selectionStart = input.value.length;
    input.selectionEnd = input.value.length;
  } catch {
    // ignore
  }
  updateHostInputState(`ime_action.${kind}`, { details: { mode: "append", insertedChars: text.length } });
  scheduleBestEffortContextSync(`ime_action.${kind}`);
  return { applied: true, kind, mode: "append", insertedChars: text.length };
}

function renderStorageScopeOptions() {
  if (!elements.storageScopeSelect) {
    return;
  }

  const kitScope = kitStorageScopeKey(state.kitId);
  const known = Object.keys(state.storageScopes.byKey || {}).filter(Boolean);
  const ordered = [];

  [kitScope, "global"].forEach((key) => {
    if (!ordered.includes(key)) {
      ordered.push(key);
    }
  });

  known
    .sort()
    .filter((key) => !ordered.includes(key))
    .forEach((key) => ordered.push(key));

  elements.storageScopeSelect.textContent = "";
  ordered.forEach((key) => {
    const option = document.createElement("option");
    option.value = key;
    if (key === "global") {
      option.textContent = "global";
    } else if (key === kitScope) {
      option.textContent = `${kitScope}（默认）`;
    } else {
      option.textContent = key;
    }
    elements.storageScopeSelect.appendChild(option);
  });

  const active = getActiveStorageScopeKey();
  if (ordered.includes(active)) {
    elements.storageScopeSelect.value = active;
  } else if (ordered.length) {
    state.storageScopes.activeKey = ordered[0];
    elements.storageScopeSelect.value = ordered[0];
    ensureStorageScope(ordered[0]);
  }
}

function setActiveStorageScope(scopeKey, { preserveSelection = false } = {}) {
  const key = safeText(scopeKey) || "global";
  state.storageScopes.activeKey = key;
  ensureStorageScope(key);
  if (!preserveSelection) {
    state.storageUi.selectedKey = null;
    state.storageUi.editorDirty = false;
    state.storageUi.editorError = null;
  }
  renderStorageScopeOptions();
  renderStoragePanel({ preserveSelection });
}

function updateStorageEditorButtons() {
  const selectedKey = safeText(state.storageUi.selectedKey);
  const hasSelection = Boolean(selectedKey);
  const dirty = state.storageUi.editorDirty === true;
  elements.storageSaveValueButton.disabled = !(hasSelection && dirty);
  elements.storageResetValueButton.disabled = !(hasSelection && dirty);
  elements.storageDeleteKeyButton.disabled = !hasSelection;
}

function selectStorageKey(key) {
  const storage = getActiveStorage();
  const resolvedKey = safeText(key);
  if (!resolvedKey || !(resolvedKey in storage)) {
    state.storageUi.selectedKey = null;
    state.storageUi.editorDirty = false;
    state.storageUi.editorError = null;
    elements.storageSelectedKey.textContent = "-";
    elements.storageValueEditor.value = "";
    updateStorageEditorButtons();
    renderStoragePanel();
    return;
  }

  state.storageUi.selectedKey = resolvedKey;
  state.storageUi.editorDirty = false;
  state.storageUi.editorError = null;
  elements.storageSelectedKey.textContent = resolvedKey;
  elements.storageValueEditor.value = prettyJson(storage[resolvedKey]);
  elements.storageEditorHint.textContent = "提示：编辑 JSON 值后点「保存」，或点「storage.sync」主动推送到 kit。";
  updateStorageEditorButtons();
  renderStoragePanel();
}

function pushStorageSyncToKit() {
  postToKit(buildHostEnvelope("storage.sync", { values: getActiveStorage() }));
}

function renderStoragePanel({ preserveSelection = true } = {}) {
  if (!elements.storageKeyList) {
    return;
  }

  const query = safeText(state.storageUi.keyQuery).toLowerCase();
  const storage = getActiveStorage();
  const keys = Object.keys(storage)
    .sort()
    .filter((key) => {
      if (!query) {
        return true;
      }
      return key.toLowerCase().includes(query);
    });

  const selected = preserveSelection ? safeText(state.storageUi.selectedKey) : "";

  elements.storageKeyList.textContent = "";
  const fragment = document.createDocumentFragment();
  keys.forEach((key) => {
    const value = storage[key];
    const type = value === null ? "null" : Array.isArray(value) ? "array" : typeof value;
    const item = document.createElement("div");
    item.className = ["storage-item", selected === key ? "storage-item--selected" : ""].filter(Boolean).join(" ");
    item.dataset.key = key;
    item.innerHTML = `
      <div class="key">${escapeHtml(key)}</div>
      <div class="meta">${escapeHtml(type)}</div>
    `;
    item.addEventListener("click", () => selectStorageKey(key));
    fragment.appendChild(item);
  });
  elements.storageKeyList.appendChild(fragment);

  const activeSelected = safeText(state.storageUi.selectedKey);
  if (!preserveSelection) {
    elements.storageSelectedKey.textContent = activeSelected || "-";
    elements.storageValueEditor.value = activeSelected ? prettyJson(storage[activeSelected]) : "";
  } else if (activeSelected && !state.storageUi.editorDirty) {
    elements.storageSelectedKey.textContent = activeSelected;
    elements.storageValueEditor.value = prettyJson(storage[activeSelected]);
  }

  if (!activeSelected || !(activeSelected in storage)) {
    state.storageUi.selectedKey = null;
    state.storageUi.editorDirty = false;
    elements.storageSelectedKey.textContent = "-";
  }

  updateStorageEditorButtons();
}

function createStorageKeyFromInput() {
  const key = safeText(elements.storageNewKeyInput.value);
  if (!key) {
    elements.storageNewKeyInput.focus();
    return;
  }

  const storage = getActiveStorage();
  if (Object.prototype.hasOwnProperty.call(storage, key)) {
    alert(`Key already exists: ${key}`);
    return;
  }

  const scopeKey = getActiveStorageScopeKey();
  state.storageScopes.byKey[scopeKey] = { ...storage, [key]: null };
  elements.storageNewKeyInput.value = "";
  renderStoragePanel({ preserveSelection: false });
  selectStorageKey(key);
  pushStorageSyncToKit();
}

function resetSelectedStorageValue() {
  const key = safeText(state.storageUi.selectedKey);
  if (!key) {
    return;
  }
  const storage = getActiveStorage();
  elements.storageValueEditor.value = prettyJson(storage[key]);
  state.storageUi.editorDirty = false;
  state.storageUi.editorError = null;
  updateStorageEditorButtons();
}

function parseJsonText(raw) {
  try {
    return { ok: true, value: JSON.parse(raw) };
  } catch (error) {
    return { ok: false, message: String(error?.message || error || "parse failed") };
  }
}

function saveSelectedStorageValue() {
  const key = safeText(state.storageUi.selectedKey);
  if (!key) {
    return;
  }

  const raw = elements.storageValueEditor.value;
  const parsed = parseJsonText(raw);
  if (!parsed.ok) {
    state.storageUi.editorError = parsed.message;
    elements.storageEditorHint.textContent = `错误：JSON 无效（${parsed.message}）`;
    return;
  }

  const storage = getActiveStorage();
  const scopeKey = getActiveStorageScopeKey();
  state.storageScopes.byKey[scopeKey] = { ...storage, [key]: parsed.value };
  state.storageUi.editorDirty = false;
  state.storageUi.editorError = null;
  elements.storageEditorHint.textContent = "已保存并推送 storage.sync。";
  updateStorageEditorButtons();
  renderStoragePanel();
  pushStorageSyncToKit();
}

function deleteSelectedStorageKey() {
  const key = safeText(state.storageUi.selectedKey);
  if (!key) {
    return;
  }

  if (!confirm(`Delete storage key: ${key} ?`)) {
    return;
  }

  const storage = getActiveStorage();
  const scopeKey = getActiveStorageScopeKey();
  const next = { ...storage };
  delete next[key];
  state.storageScopes.byKey[scopeKey] = next;
  state.storageUi.selectedKey = null;
  state.storageUi.editorDirty = false;
  state.storageUi.editorError = null;
  elements.storageSelectedKey.textContent = "-";
  elements.storageValueEditor.value = "";
  elements.storageEditorHint.textContent = "已删除并推送 storage.sync。";
  updateStorageEditorButtons();
  renderStoragePanel({ preserveSelection: false });
  pushStorageSyncToKit();
}

const TASK_RUNNING_STATUSES = new Set(["queued", "running", "canceling"]);
const TASK_TERMINAL_STATUSES = new Set(["succeeded", "failed", "canceled"]);
const MAX_TASK_HISTORY = 80;

function normalizeTaskRecord(value) {
  if (!value || typeof value !== "object") {
    return null;
  }
  const taskId = safeText(value.taskId);
  if (!taskId) {
    return null;
  }
  const seq = Number.isFinite(value.seq) ? value.seq : 0;
  const status = safeText(value.status);
  const kind = safeText(value.kind);
  return {
    ...value,
    taskId,
    seq,
    status,
    kind
  };
}

function upsertTask(taskPatch, { emitToKit = true } = {}) {
  const normalized = normalizeTaskRecord(taskPatch);
  if (!normalized) {
    return null;
  }

  const existing = state.tasks.byId[normalized.taskId] ?? null;
  const nextSeq = normalized.seq > 0 ? normalized.seq : (existing?.seq ?? 0) + 1;
  const now = nowIso();

  const merged = {
    ...(existing && typeof existing === "object" ? existing : {}),
    ...normalized,
    seq: nextSeq,
    updatedAt: now,
    createdAt: safeText(existing?.createdAt) || safeText(normalized.createdAt) || now
  };

  state.tasks.byId = { ...state.tasks.byId, [merged.taskId]: merged };

  const status = safeText(merged.status);
  let runningIds = Array.isArray(state.tasks.runningIds) ? state.tasks.runningIds.slice() : [];
  let historyIds = Array.isArray(state.tasks.historyIds) ? state.tasks.historyIds.slice() : [];

  const isRunning = TASK_RUNNING_STATUSES.has(status);
  const isTerminal = TASK_TERMINAL_STATUSES.has(status);

  if (isRunning) {
    runningIds = [merged.taskId, ...runningIds.filter((id) => id !== merged.taskId)];
    historyIds = historyIds.filter((id) => id !== merged.taskId);
  } else if (isTerminal) {
    runningIds = runningIds.filter((id) => id !== merged.taskId);
    historyIds = [merged.taskId, ...historyIds.filter((id) => id !== merged.taskId)];
    if (historyIds.length > MAX_TASK_HISTORY) {
      historyIds = historyIds.slice(0, MAX_TASK_HISTORY);
    }
  } else {
    runningIds = runningIds.filter((id) => id !== merged.taskId);
  }

  state.tasks.runningIds = runningIds;
  state.tasks.historyIds = historyIds;

  if (emitToKit) {
    postToKit(buildHostEnvelope("task.update", { task: merged }));
  }

  renderTasksPanel();
  return merged;
}

function createTask({ kind, status = "queued", cancellable = true, progress = null, relatedRequestId = null } = {}) {
  const taskId = nextId("task");
  return upsertTask(
    {
      taskId,
      seq: 1,
      kind: safeText(kind) || "task",
      status: safeText(status) || "queued",
      cancellable: Boolean(cancellable),
      progress: progress && typeof progress === "object" ? progress : null,
      relatedRequestId: safeText(relatedRequestId) || null,
      createdAt: nowIso()
    },
    { emitToKit: true }
  );
}

function buildTasksSyncPayload() {
  const byId = state.tasks.byId || {};
  const running = (Array.isArray(state.tasks.runningIds) ? state.tasks.runningIds : [])
    .map((id) => byId[id])
    .filter(Boolean);
  const history = (Array.isArray(state.tasks.historyIds) ? state.tasks.historyIds : [])
    .map((id) => byId[id])
    .filter(Boolean);
  return { running, history };
}

function renderTasksPanel() {
  if (!elements.tasksList) {
    return;
  }

  const byId = state.tasks.byId || {};
  const ids = [...(Array.isArray(state.tasks.runningIds) ? state.tasks.runningIds : []), ...(Array.isArray(state.tasks.historyIds) ? state.tasks.historyIds : [])];
  const selectedId = safeText(state.tasks.selectedId);

  elements.tasksList.textContent = "";
  const fragment = document.createDocumentFragment();
  ids.forEach((taskId) => {
    const task = byId[taskId];
    if (!task) {
      return;
    }
    const label = safeText(task.kind) || "task";
    const meta = safeText(task.status) || "-";
    const item = document.createElement("div");
    item.className = ["tasks-item", selectedId === taskId ? "tasks-item--selected" : ""].filter(Boolean).join(" ");
    item.dataset.id = taskId;
    item.innerHTML = `
      <div class="key">${escapeHtml(label)} · ${escapeHtml(taskId)}</div>
      <div class="meta">${escapeHtml(meta)}</div>
    `;
    item.addEventListener("click", () => {
      state.tasks.selectedId = taskId;
      elements.tasksDetails.textContent = prettyJson(task);
      renderTasksPanel();
    });
    fragment.appendChild(item);
  });
  elements.tasksList.appendChild(fragment);

  if (!selectedId) {
    elements.tasksDetails.textContent = "{}";
  } else if (byId[selectedId]) {
    elements.tasksDetails.textContent = prettyJson(byId[selectedId]);
  } else {
    state.tasks.selectedId = null;
    elements.tasksDetails.textContent = "{}";
  }

  renderToolPanelsUi();
}

function renderNetworkPanel() {
  if (!elements.networkList) {
    return;
  }

  const selectedId = safeText(state.network.selectedId);
  elements.networkList.textContent = "";
  const fragment = document.createDocumentFragment();

  state.network.records.forEach((record) => {
    if (!record) {
      return;
    }
    const id = safeText(record.id);
    const item = document.createElement("div");
    item.className = ["network-item", selectedId === id ? "network-item--selected" : ""].filter(Boolean).join(" ");
    item.dataset.id = id;
    item.innerHTML = `
      <div class="key">${escapeHtml(record.method || "GET")} ${escapeHtml(record.url || "")}</div>
      <div class="meta">${escapeHtml(record.statusText || record.status || "-")}</div>
    `;
    item.addEventListener("click", () => {
      state.network.selectedId = id;
      elements.networkDetails.textContent = prettyJson(record);
      renderNetworkPanel();
    });
    fragment.appendChild(item);
  });

  elements.networkList.appendChild(fragment);
  if (!selectedId) {
    elements.networkDetails.textContent = "{}";
  }

  renderToolPanelsUi();
  renderWorkspaceSummary();
}

async function refreshFilesFromServer() {
  const resp = await fetch("/api/files", { cache: "no-store" });
  const data = await resp.json();
  const files = Array.isArray(data.files) ? data.files : [];
  state.files.records = files;
  renderFilesPanel();
}

function renderFilesPanel() {
  if (!elements.filesList) {
    return;
  }

  const selectedId = safeText(state.files.selectedId);
  elements.filesList.textContent = "";
  const fragment = document.createDocumentFragment();

  state.files.records.forEach((file) => {
    if (!file || typeof file !== "object") {
      return;
    }
    const fileId = safeText(file.fileId);
    if (!fileId) {
      return;
    }
    const name = safeText(file.name) || fileId;
    const size = Number.isFinite(file.sizeBytes) ? `${file.sizeBytes}B` : "-";
    const item = document.createElement("div");
    item.className = ["files-item", selectedId === fileId ? "files-item--selected" : ""].filter(Boolean).join(" ");
    item.dataset.id = fileId;
    item.innerHTML = `
      <div class="key">${escapeHtml(name)} · ${escapeHtml(fileId)}</div>
      <div class="meta">${escapeHtml(size)}</div>
    `;
    item.addEventListener("click", () => {
      state.files.selectedId = fileId;
      elements.filesDetails.textContent = prettyJson({
        ...file,
        downloadUrl: `${window.location.origin}/api/files/${encodeURIComponent(fileId)}`
      });
      renderFilesPanel();
    });
    fragment.appendChild(item);
  });

  elements.filesList.appendChild(fragment);
  if (!selectedId) {
    elements.filesDetails.textContent = "{}";
  }

  renderToolPanelsUi();
}

function fnv1aHashHex(value) {
  const text = String(value ?? "");
  let hash = 0x811c9dc5;
  for (let idx = 0; idx < text.length; idx += 1) {
    hash ^= text.charCodeAt(idx);
    hash = (hash * 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}

function buildAiMockMatchInfo(requestEnvelope) {
  const envelope = isPlainObject(requestEnvelope) ? requestEnvelope : { type: "ai.request", payload: {} };
  const payload = isPlainObject(envelope?.payload) ? envelope.payload : {};
  const responseType = safeText(payload?.response?.type).toLowerCase() || "json";
  const routeKind = safeText(payload?.route?.kind).toLowerCase();
  const taskTitle = safeText(payload?.task?.title);
  const systemPrompt = safeText(payload?.systemPrompt);
  const userPrompt = getLastUserMessageText(payload?.messages);
  const prompt = stringOrEmpty(payload?.prompt);
  const extractedSource = extractSourceTextFromPrompt(userPrompt) || extractSourceTextFromPrompt(prompt);
  const inputText = pickDemoInputText(payload?.input);
  const base = extractedSource || inputText || userPrompt || prompt;
  const normalizedBase = safeText(base).replaceAll("\r\n", "\n");
  const basePreview = normalizedBase.length > 180 ? `${normalizedBase.slice(0, 180)}...` : normalizedBase;
  const contentSignature = fnv1aHashHex([systemPrompt.slice(0, 1000), normalizedBase.slice(0, 4000)].join("\n---\n"));
  const match = normalizeAiReplayMatch({
    kitId: safeText(envelope?.kitId) || safeText(state.kitId) || "unknown-kit",
    requestType: safeText(envelope?.type) || "ai.request",
    taskTitle,
    responseType,
    routeKind,
    contentSignature,
    contentPreview: basePreview
  });

  return {
    key: buildAiReplayKey(match),
    match,
    responseType,
    taskTitle,
    basePreview
  };
}

function buildAiMockCapture({
  source,
  requestEnvelope,
  responseEnvelope,
  provider = null,
  providerRequest = null,
  providerResponse = null
} = {}) {
  if (!isPlainObject(requestEnvelope) || !isPlainObject(responseEnvelope)) {
    return null;
  }
  const requestPayload = isPlainObject(requestEnvelope.payload) ? cloneJson(requestEnvelope.payload) : {};
  const responsePayload = isPlainObject(responseEnvelope.payload) ? cloneJson(responseEnvelope.payload) : {};
  const output = normalizeAiMockOutput(responsePayload?.output);
  if (!output) {
    return null;
  }

  return {
    source: safeText(source) || "demo",
    capturedAtEpochMs: Date.now(),
    requestEnvelope: cloneJson(requestEnvelope),
    responseEnvelope: cloneJson(responseEnvelope),
    requestPayload,
    responsePayload,
    output,
    provider: normalizeAiProviderDescriptor(provider),
    providerRequest: isPlainObject(providerRequest) ? cloneJson(providerRequest) : null,
    providerResponse: isPlainObject(providerResponse) ? cloneJson(providerResponse) : null
  };
}

function setAiMockLastCapture(capture) {
  state.aiMock.lastCapture = capture || null;
  updateAiMockSaveLastAvailability();
}

function findLatestAiRequestResponsePair() {
  for (let idx = state.log.length - 1; idx >= 0; idx -= 1) {
    const record = state.log[idx];
    if (!record || record.direction !== "host->ui" || !isPlainObject(record.envelope)) {
      continue;
    }
    if (record.envelope.type !== "ai.response") {
      continue;
    }
    const replyTo = safeText(record.envelope.replyTo);
    if (!replyTo) {
      continue;
    }

    for (let j = idx - 1; j >= 0; j -= 1) {
      const request = state.log[j];
      if (!request || request.direction !== "ui->host" || !isPlainObject(request.envelope)) {
        continue;
      }
      if (request.envelope.type !== "ai.request") {
        continue;
      }
      if (safeText(request.envelope.messageId) !== replyTo) {
        continue;
      }
      return { requestRecord: request, responseRecord: record };
    }
  }

  return null;
}

function getCurrentAiMockCapture() {
  if (state.aiMock.lastCapture && isPlainObject(state.aiMock.lastCapture)) {
    return state.aiMock.lastCapture;
  }
  const pair = findLatestAiRequestResponsePair();
  if (!pair) {
    return null;
  }
  return buildAiMockCapture({
    source: safeText(pair.responseRecord?.origin).replace(/^ai:/, "") || "log",
    requestEnvelope: pair.requestRecord?.envelope,
    responseEnvelope: pair.responseRecord?.envelope
  });
}

function getSelectedAiMockRecord() {
  const selectedId = safeText(state.aiMock.selectedId);
  if (!selectedId) {
    return null;
  }
  return state.aiMock.records.find((record) => record && record.id === selectedId) || null;
}

function setAiMockLastStatus(text) {
  state.aiMock.lastStatus = safeText(text) || "-";
  updateAiMockStatusLine();
}

function updateAiMockStatusLine() {
  if (!elements.aiMockStatus) {
    return;
  }
  const editorError = safeText(state.aiMock.editorError);
  elements.aiMockStatus.textContent = editorError ? `editor: ${editorError}` : safeText(state.aiMock.lastStatus) || "-";
}

function formatAiProviderConfigLabel(config) {
  const normalized = normalizeAiProviderConfig(config);
  return [normalized.kind, normalized.baseUrl, normalized.model].filter(Boolean).join(" · ");
}

function populateAiProviderInputs(config = state.aiMock.providerConfig) {
  const normalized = normalizeAiProviderConfig(config);
  if (elements.aiProviderKindSelect) {
    elements.aiProviderKindSelect.value = normalized.kind;
  }
  if (elements.aiProviderBaseUrlInput) {
    elements.aiProviderBaseUrlInput.value = normalized.baseUrl;
  }
  if (elements.aiProviderApiKeyInput) {
    elements.aiProviderApiKeyInput.value = normalized.apiKey;
  }
  if (elements.aiProviderModelInput) {
    elements.aiProviderModelInput.value = normalized.model;
  }
  if (elements.aiProviderTimeoutInput) {
    elements.aiProviderTimeoutInput.value = String(normalized.timeoutMs);
  }
}

function readAiProviderInputs() {
  return normalizeAiProviderConfig({
    kind: elements.aiProviderKindSelect?.value,
    baseUrl: elements.aiProviderBaseUrlInput?.value,
    apiKey: elements.aiProviderApiKeyInput?.value,
    model: elements.aiProviderModelInput?.value,
    timeoutMs: Number.parseInt(elements.aiProviderTimeoutInput?.value || "", 10)
  });
}

function updateAiProviderStatus() {
  if (!elements.aiProviderStatus) {
    return;
  }
  const config = normalizeAiProviderConfig(state.aiMock.providerConfig);
  if (isAiProviderConfigured(config)) {
    elements.aiProviderStatus.textContent =
      `已配置：${formatAiProviderConfigLabel(config)} · timeout=${config.timeoutMs}ms · 仅保存在当前浏览器。`;
    return;
  }
  elements.aiProviderStatus.textContent = "未完成配置：需要 Base URL、API Key、Model。配置仅保存在当前浏览器。";
}

function updateAiMockModeHint() {
  if (!elements.aiMockModeHint) {
    return;
  }

  const mode = normalizeAiMockMode(state.aiMock.mode) || "demo";
  const count = Array.isArray(state.aiMock.records) ? state.aiMock.records.length : 0;

  if (mode === "demo") {
    elements.aiMockModeHint.textContent = `demo：仅接管 ai.request，本地生成 demo 结果（${count} records）。`;
    return;
  }

  if (mode === "replay") {
    elements.aiMockModeHint.textContent = `replay：仅接管 ai.request，按显式 match 命中 replay record；未命中会直接报错（${count} records）。`;
    return;
  }

  const config = normalizeAiProviderConfig(state.aiMock.providerConfig);
  if (!isAiProviderConfigured(config)) {
    elements.aiMockModeHint.textContent = "real：未配置真实 provider；ai.request 会直接报错，不会回退 demo。";
    return;
  }
  elements.aiMockModeHint.textContent =
    `real：仅接管 ai.request，通过 /api/ai/request 调用真实 provider（${formatAiProviderConfigLabel(config)}）。成功后可保存为 replay。`;
}

function updateAiMockEditorButtons() {
  const record = getSelectedAiMockRecord();
  const selected = Boolean(record);
  const dirty = state.aiMock.editorDirty === true;
  const hasError = Boolean(safeText(state.aiMock.editorError));

  if (elements.aiMockDeleteSelectedButton) {
    elements.aiMockDeleteSelectedButton.disabled = !selected;
  }
  if (elements.aiMockSaveEditButton) {
    elements.aiMockSaveEditButton.disabled = !selected || !dirty || hasError;
  }
  if (elements.aiMockResetEditButton) {
    elements.aiMockResetEditButton.disabled = !selected || !dirty;
  }

  updateAiMockFormEnabled(record);
  updateAiMockStatusLine();
}

function updateAiMockSaveLastAvailability() {
  if (!elements.aiMockSaveLastButton) {
    return;
  }
  elements.aiMockSaveLastButton.disabled = !getCurrentAiMockCapture();
}

function selectAiMockRecord(recordId, { allowDiscard = true } = {}) {
  const wanted = safeText(recordId);
  if (allowDiscard && state.aiMock.editorDirty === true) {
    const ok = confirm("当前 replay record 有未保存修改，切换会丢失。是否继续？");
    if (!ok) {
      return;
    }
  }

  state.aiMock.selectedId = wanted || null;
  state.aiMock.editorDirty = false;
  state.aiMock.editorError = null;
  syncSelectedAiMockRecordToUi();
  renderAiMockList();
  updateAiMockEditorButtons();
}

function updateAiMockFormEnabled(record) {
  const enabled = Boolean(record);
  if (elements.aiMockRecordNameInput) {
    elements.aiMockRecordNameInput.disabled = !enabled;
  }
  if (elements.aiMockRecordEnabledCheckbox) {
    elements.aiMockRecordEnabledCheckbox.disabled = !enabled;
  }
  if (elements.aiMockRecordNoteInput) {
    elements.aiMockRecordNoteInput.disabled = !enabled;
  }
  if (elements.aiMockEditor) {
    elements.aiMockEditor.disabled = !enabled;
  }
}

function formatAiReplayMatchText(match, { withPreview = true } = {}) {
  const normalized = normalizeAiReplayMatch(match);
  const parts = [
    normalized.kitId && `kitId=${normalized.kitId}`,
    normalized.requestType && `requestType=${normalized.requestType}`,
    normalized.taskTitle && `taskTitle=${normalized.taskTitle}`,
    normalized.responseType && `responseType=${normalized.responseType}`,
    normalized.routeKind && `routeKind=${normalized.routeKind}`,
    normalized.contentSignature && `contentSignature=${normalized.contentSignature}`
  ].filter(Boolean);
  if (withPreview && safeText(normalized.contentPreview)) {
    parts.push(`contentPreview=${safeText(normalized.contentPreview)}`);
  }
  return parts.length ? parts.join(" | ") : "-";
}

function buildAiMockViewerPayload(record, kind) {
  if (!record) {
    return {};
  }
  if (kind === "request") {
    return {
      request: cloneJson(record.requestPayload) || {},
      providerRequest: cloneJson(record.providerRequest) || null
    };
  }
  return {
    response: cloneJson(record.responsePayload) || {},
    providerResponse: cloneJson(record.providerResponse) || null
  };
}

function syncSelectedAiMockRecordToUi() {
  const record = getSelectedAiMockRecord();
  updateAiMockFormEnabled(record);

  if (!record) {
    if (elements.aiMockRecordNameInput) {
      elements.aiMockRecordNameInput.value = "";
    }
    if (elements.aiMockRecordEnabledCheckbox) {
      elements.aiMockRecordEnabledCheckbox.checked = false;
    }
    if (elements.aiMockRecordNoteInput) {
      elements.aiMockRecordNoteInput.value = "";
    }
    if (elements.aiMockRecordMatch) {
      elements.aiMockRecordMatch.textContent = "-";
    }
    if (elements.aiMockRequestViewer) {
      elements.aiMockRequestViewer.value = "";
    }
    if (elements.aiMockResponseViewer) {
      elements.aiMockResponseViewer.value = "";
    }
    if (elements.aiMockEditor) {
      elements.aiMockEditor.value = "";
    }
    return;
  }

  if (elements.aiMockRecordNameInput) {
    elements.aiMockRecordNameInput.value = record.name || "";
  }
  if (elements.aiMockRecordEnabledCheckbox) {
    elements.aiMockRecordEnabledCheckbox.checked = record.enabled !== false;
  }
  if (elements.aiMockRecordNoteInput) {
    elements.aiMockRecordNoteInput.value = typeof record.note === "string" ? record.note : "";
  }
  if (elements.aiMockRecordMatch) {
    const updatedAt = Number.isFinite(record.updatedAtEpochMs) ? record.updatedAtEpochMs : record.createdAtEpochMs;
    const timestamp = Number.isFinite(updatedAt) ? new Date(updatedAt).toISOString() : "-";
    elements.aiMockRecordMatch.textContent =
      `${formatAiReplayMatchText(record.match)} | source=${safeText(record.source) || "-"} | updatedAt=${timestamp}`;
  }
  if (elements.aiMockRequestViewer) {
    elements.aiMockRequestViewer.value = prettyJson(buildAiMockViewerPayload(record, "request"));
  }
  if (elements.aiMockResponseViewer) {
    elements.aiMockResponseViewer.value = prettyJson(buildAiMockViewerPayload(record, "response"));
  }
  if (elements.aiMockEditor) {
    elements.aiMockEditor.value = prettyJson(record.output);
  }
}

function renderAiMockList() {
  if (!elements.aiMockList) {
    return;
  }

  const selectedId = safeText(state.aiMock.selectedId);
  elements.aiMockList.textContent = "";
  const fragment = document.createDocumentFragment();

  state.aiMock.records.forEach((record) => {
    if (!record) {
      return;
    }

    const id = safeText(record.id);
    if (!id) {
      return;
    }

    const title = safeText(record.name) || safeText(record.taskTitle) || "(unnamed replay)";
    const previewLine =
      safeText(record.match?.contentPreview || record.basePreview).replaceAll("\r\n", "\n").split("\n")[0] || "";
    const subtitle = previewLine ? `${safeText(record.taskTitle) || "-"} · ${previewLine}` : safeText(record.taskTitle) || "-";
    const at = Number.isFinite(record.updatedAtEpochMs) ? record.updatedAtEpochMs : record.createdAtEpochMs;
    const timestamp = Number.isFinite(at) ? new Date(at).toISOString().slice(0, 19).replace("T", " ") : "-";
    const metaParts = [
      record.enabled === false ? "disabled" : "enabled",
      safeText(record.source) || "-",
      safeText(record.responseType) || "-",
      timestamp
    ].filter(Boolean);

    const item = document.createElement("div");
    item.className = ["ai-mock-item", selectedId === id ? "ai-mock-item--selected" : ""].filter(Boolean).join(" ");
    item.dataset.id = id;
    item.innerHTML = `
      <div class="key">${escapeHtml(title)}</div>
      <div class="meta">${escapeHtml(subtitle)}</div>
      <div class="meta">${escapeHtml(metaParts.join(" · "))}</div>
    `;
    item.addEventListener("click", () => selectAiMockRecord(id));
    fragment.appendChild(item);
  });

  elements.aiMockList.appendChild(fragment);

  const selected = getSelectedAiMockRecord();
  if (!selected) {
    state.aiMock.selectedId = null;
    state.aiMock.editorDirty = false;
    state.aiMock.editorError = null;
    syncSelectedAiMockRecordToUi();
  }

  updateAiMockEditorButtons();
}

function parseJsonOrError(text) {
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch (error) {
    return { ok: false, value: null, error };
  }
}

function validateAiMockEditorValue(raw) {
  const text = String(raw ?? "").trim();
  if (!text) {
    return { ok: false, output: null, error: "empty" };
  }
  const parsed = parseJsonOrError(text);
  if (!parsed.ok) {
    return { ok: false, output: null, error: "invalid JSON" };
  }

  const output = normalizeAiMockOutput(parsed.value);
  if (!output) {
    return { ok: false, output: null, error: 'expected {"type":"text","text":...} or {"type":"json","json":...}' };
  }

  return { ok: true, output, error: null };
}

function resetAiMockEditorEdits() {
  const record = getSelectedAiMockRecord();
  if (!record) {
    return;
  }
  state.aiMock.editorDirty = false;
  state.aiMock.editorError = null;
  syncSelectedAiMockRecordToUi();
  updateAiMockEditorButtons();
}

function saveAiMockEditorEdits() {
  const record = getSelectedAiMockRecord();
  if (!record || !elements.aiMockEditor) {
    return;
  }

  const validation = validateAiMockEditorValue(elements.aiMockEditor.value);
  if (!validation.ok) {
    state.aiMock.editorError = validation.error;
    updateAiMockEditorButtons();
    return;
  }

  const updatedAtEpochMs = Date.now();
  const responsePayload = isPlainObject(record.responsePayload)
    ? { ...cloneJson(record.responsePayload), output: cloneJson(validation.output) }
    : { status: "succeeded", output: cloneJson(validation.output) };
  const nextRecord = normalizeAiMockRecord({
    ...record,
    name: safeText(elements.aiMockRecordNameInput?.value) || record.name,
    note: typeof elements.aiMockRecordNoteInput?.value === "string" ? elements.aiMockRecordNoteInput.value : record.note,
    enabled: elements.aiMockRecordEnabledCheckbox?.checked !== false,
    updatedAtEpochMs,
    responsePayload,
    output: validation.output
  });
  if (!nextRecord) {
    state.aiMock.editorError = "record normalization failed";
    updateAiMockEditorButtons();
    return;
  }

  const nextRecords = [nextRecord, ...state.aiMock.records.filter((item) => item && item.id !== record.id)];
  state.aiMock.records = normalizeAiMockRecords(nextRecords);
  persistAiMockRecords(state.aiMock.records);

  state.aiMock.selectedId = nextRecord.id;
  state.aiMock.editorDirty = false;
  state.aiMock.editorError = null;
  setAiMockLastStatus("saved replay record");
  renderAiMockList();
  syncSelectedAiMockRecordToUi();
}

function deleteSelectedAiMockRecord() {
  const record = getSelectedAiMockRecord();
  if (!record) {
    return;
  }
  const ok = confirm(`删除 replay record？\n\n${record.name || record.taskTitle || "(unnamed)"}\n${formatAiReplayMatchText(record.match, { withPreview: false })}`);
  if (!ok) {
    return;
  }

  state.aiMock.records = state.aiMock.records.filter((item) => item && item.id !== record.id);
  persistAiMockRecords(state.aiMock.records);

  state.aiMock.selectedId = null;
  state.aiMock.editorDirty = false;
  state.aiMock.editorError = null;

  setAiMockLastStatus("deleted replay record");
  renderAiMockList();
  updateAiMockSaveLastAvailability();
}

function saveLastAiMockFromLog() {
  const capture = getCurrentAiMockCapture();
  if (!capture) {
    alert("未找到最近的 ai.request/ai.response capture。");
    return;
  }

  const matchInfo = buildAiMockMatchInfo(capture.requestEnvelope);
  const output = normalizeAiMockOutput(capture.output || capture.responsePayload?.output);
  if (!output || !matchInfo) {
    alert("无法从最近一次 AI 结果生成 replay record。");
    return;
  }

  const now = Date.now();
  const existing = state.aiMock.records.find((item) => item && item.key === matchInfo.key) || null;
  const record = normalizeAiMockRecord({
    id: existing?.id || nextId("ai-mock"),
    key: matchInfo.key,
    name: existing?.name || safeText(matchInfo.taskTitle) || "replay-record",
    note: existing?.note || "",
    enabled: existing?.enabled !== false,
    source: safeText(capture.source) || existing?.source || "demo",
    match: matchInfo.match,
    kitId: matchInfo.match.kitId,
    requestType: matchInfo.match.requestType,
    taskTitle: matchInfo.taskTitle,
    responseType: matchInfo.responseType,
    basePreview: matchInfo.basePreview,
    createdAtEpochMs: existing?.createdAtEpochMs || now,
    updatedAtEpochMs: now,
    provider: capture.provider || existing?.provider || null,
    requestPayload: cloneJson(capture.requestPayload),
    responsePayload: cloneJson(capture.responsePayload),
    providerRequest: cloneJson(capture.providerRequest),
    providerResponse: cloneJson(capture.providerResponse),
    output
  });
  if (!record) {
    alert("replay record 生成失败。");
    return;
  }

  state.aiMock.records = normalizeAiMockRecords([record, ...state.aiMock.records.filter((item) => item && item.id !== record.id)]);
  persistAiMockRecords(state.aiMock.records);

  state.aiMock.selectedId = record.id;
  state.aiMock.editorDirty = false;
  state.aiMock.editorError = null;
  syncSelectedAiMockRecordToUi();
  setAiMockLastStatus(`saved replay (${record.key})`);
  renderAiMockList();
  updateAiMockSaveLastAvailability();
}

function scoreAiReplayRecordMatch(record, info) {
  if (!record || record.enabled === false || !info) {
    return null;
  }

  const recordMatch = normalizeAiReplayMatch(record.match, record);
  const requestMatch = normalizeAiReplayMatch(info.match);
  let score = 0;
  const reasons = [];

  for (const field of AI_REPLAY_MATCH_FIELDS) {
    const expected = safeText(recordMatch[field]);
    if (!expected) {
      continue;
    }
    const actual = safeText(requestMatch[field]);
    if (!actual || actual !== expected) {
      return null;
    }
    score += 1;
    reasons.push(`${field}=${expected}`);
  }

  return score > 0 ? { score, reasons } : null;
}

function findAiMockReplayRecord(info) {
  let best = null;
  state.aiMock.records.forEach((record) => {
    const matched = scoreAiReplayRecordMatch(record, info);
    if (!matched) {
      return;
    }
    if (!best || matched.score > best.score) {
      best = { record, score: matched.score, reasons: matched.reasons };
    }
  });
  return best;
}

async function exportAiMockRecords() {
  const kitId = state.kitId || "workspace";
  const filename = `kitstudio-ai-mock-${kitId}-${formatFileTimestamp()}.json`;
  await saveJsonFile(filename, {
    kind: AI_MOCK_EXPORT_KIND,
    version: AI_MOCK_EXPORT_VERSION,
    exportedAt: nowIso(),
    kitId: state.kitId,
    records: state.aiMock.records
  });
}

async function importAiMockFromFile(file) {
  const text = await file.text();
  const snapshot = safeJsonParse(text, null);
  if (!snapshot || typeof snapshot !== "object") {
    throw new Error("Invalid JSON.");
  }
  if (snapshot.kind !== AI_MOCK_EXPORT_KIND || snapshot.version !== AI_MOCK_EXPORT_VERSION) {
    throw new Error("Unsupported AI mock export format.");
  }

  const imported = normalizeAiMockRecords(snapshot.records);
  if (!imported.length) {
    throw new Error("No valid records.");
  }

  const merged = normalizeAiMockRecords([...imported, ...state.aiMock.records]);
  state.aiMock.records = merged;
  persistAiMockRecords(merged);
  setAiMockLastStatus(`imported ${imported.length} recording(s)`);
  renderAiMockList();
  updateAiMockSaveLastAvailability();
}

function initAiMockControls() {
  if (!elements.aiMockModeSelect) {
    return;
  }

  state.aiMock.mode = getAiMockModePreference();
  state.aiMock.records = getAiMockRecordsPreference();
  state.aiMock.providerConfig = getAiProviderConfigPreference();

  elements.aiMockModeSelect.value = normalizeAiMockMode(state.aiMock.mode) || "demo";
  populateAiProviderInputs(state.aiMock.providerConfig);
  updateAiProviderStatus();
  updateAiMockModeHint();
  updateAiMockSaveLastAvailability();
  renderAiMockList();
  syncSelectedAiMockRecordToUi();
  updateAiMockStatusLine();

  elements.aiMockModeSelect.addEventListener("change", () => {
    state.aiMock.mode = normalizeAiMockMode(elements.aiMockModeSelect.value) || "demo";
    persistAiMockMode(state.aiMock.mode);
    updateAiMockModeHint();
    setAiMockLastStatus(`mode=${state.aiMock.mode}`);
  });

  elements.aiProviderSaveButton?.addEventListener("click", () => {
    state.aiMock.providerConfig = readAiProviderInputs();
    persistAiProviderConfig(state.aiMock.providerConfig);
    populateAiProviderInputs(state.aiMock.providerConfig);
    updateAiProviderStatus();
    updateAiMockModeHint();
    setAiMockLastStatus(`saved provider config (${state.aiMock.providerConfig.kind})`);
  });
  elements.aiProviderResetButton?.addEventListener("click", () => {
    state.aiMock.providerConfig = defaultAiProviderConfig();
    persistAiProviderConfig(state.aiMock.providerConfig);
    populateAiProviderInputs(state.aiMock.providerConfig);
    updateAiProviderStatus();
    updateAiMockModeHint();
    setAiMockLastStatus("reset provider config");
  });

  elements.aiMockSaveLastButton?.addEventListener("click", () => saveLastAiMockFromLog());
  elements.aiMockDeleteSelectedButton?.addEventListener("click", () => deleteSelectedAiMockRecord());
  elements.aiMockExportButton?.addEventListener("click", () => void exportAiMockRecords());
  elements.aiMockImportButton?.addEventListener("click", () => elements.aiMockImportFile?.click());
  elements.aiMockImportFile?.addEventListener("change", async () => {
    const file = elements.aiMockImportFile.files && elements.aiMockImportFile.files[0];
    elements.aiMockImportFile.value = "";
    if (!file) {
      return;
    }
    try {
      await importAiMockFromFile(file);
    } catch (error) {
      console.error(error);
      alert(`导入失败：${String(error?.message || error)}`);
    }
  });

  elements.aiMockSaveEditButton?.addEventListener("click", () => saveAiMockEditorEdits());
  elements.aiMockResetEditButton?.addEventListener("click", () => resetAiMockEditorEdits());
  const markDirty = () => {
    if (!getSelectedAiMockRecord()) {
      return;
    }
    state.aiMock.editorDirty = true;
    const validation = validateAiMockEditorValue(elements.aiMockEditor.value);
    state.aiMock.editorError = validation.ok ? null : validation.error;
    updateAiMockEditorButtons();
  };
  elements.aiMockEditor?.addEventListener("input", markDirty);
  elements.aiMockRecordNameInput?.addEventListener("input", markDirty);
  elements.aiMockRecordNoteInput?.addEventListener("input", markDirty);
  elements.aiMockRecordEnabledCheckbox?.addEventListener("change", markDirty);
}

async function uploadFileToFilestore(file) {
  const nameHeader = encodeURIComponent(file.name || "file");
  const mime = typeof file.type === "string" && file.type ? file.type : "application/octet-stream";
  const resp = await fetch("/api/files", {
    method: "POST",
    headers: {
      "x-kitstudio-file-name": nameHeader,
      "x-kitstudio-file-mime": mime
    },
    body: file
  });
  const data = await resp.json();
  if (!data || data.ok !== true) {
    const message = data?.error?.message || "upload failed";
    throw new Error(message);
  }
  return data.file;
}

function generateDemoCandidates({ preferredTone = "balanced", modifiers = [] } = {}) {
  const toneSuffix = preferredTone === "direct" ? "（偏直接）" : preferredTone === "warm" ? "（偏温和）" : "（平衡）";
  const modifierText = Array.isArray(modifiers) ? modifiers.filter(Boolean).join("；") : "";
  const base = [
    "收到，我先把第一版整理出来，今晚前发你过一遍。",
    "明白，我先把结构和关键点收一下，整理好后发你确认。",
    "可以，我先处理手头上的，整理好后发你。"
  ];
  const offset = state.seed++ % base.length;
  const rotated = base.slice(offset).concat(base.slice(0, offset));
  return rotated.map((text, idx) => ({
    id: `demo-${state.seed}-${idx + 1}`,
    text: modifierText ? `${text}（已附加指令：${modifierText}）` : text,
    tone: `Demo${toneSuffix}`,
    risk: "low",
    rationale: "KitStudio 本地示例候选（用于调试 Host Bridge 链路）。",
    actions: [
      { type: "insert", label: "插入" },
      { type: "replace", label: "替换" }
    ]
  }));
}

function collectStringValues(value, out, depth = 2, limit = 80) {
  if (!value || out.length >= limit || depth < 0) {
    return;
  }

  if (typeof value === "string") {
    out.push(value);
    return;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      collectStringValues(item, out, depth - 1, limit);
      if (out.length >= limit) {
        return;
      }
    }
    return;
  }

  if (isPlainObject(value)) {
    for (const item of Object.values(value)) {
      collectStringValues(item, out, depth - 1, limit);
      if (out.length >= limit) {
        return;
      }
    }
  }
}

function stringOrEmpty(value) {
  return typeof value === "string" ? value : "";
}

function demoRewriteText(rawText) {
  const normalized = safeText(rawText).replaceAll("\r\n", "\n").replaceAll("\u3000", " ");
  if (!normalized) {
    return "";
  }

  const trimmedLines = normalized
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n");

  return trimmedLines.replace(/[ \t]{2,}/g, " ").trim();
}

function normalizeMessageContent(content) {
  if (typeof content === "string") {
    return content;
  }

  if (Array.isArray(content)) {
    return content
      .map((item) => {
        if (typeof item === "string") {
          return item;
        }
        if (isPlainObject(item)) {
          return stringOrEmpty(item.text) || stringOrEmpty(item.content) || stringOrEmpty(item.value);
        }
        return "";
      })
      .join("");
  }

  if (isPlainObject(content)) {
    return stringOrEmpty(content.text) || stringOrEmpty(content.content) || "";
  }

  return "";
}

function getLastUserMessageText(messages) {
  if (!Array.isArray(messages)) {
    return "";
  }

  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const message = messages[index];
    if (!isPlainObject(message)) {
      continue;
    }
    const role = safeText(message.role).toLowerCase();
    if (role && role !== "user") {
      continue;
    }
    const content = normalizeMessageContent(message.content);
    if (safeText(content)) {
      return content;
    }
  }

  return "";
}

function extractSourceTextFromPrompt(promptText) {
  const raw = stringOrEmpty(promptText);
  if (!raw) {
    return "";
  }

  const markers = ["原文：", "原文:", "Original:", "Original text:", "Input:", "Text:", "文本：", "文本:", "内容：", "内容:"];
  for (const marker of markers) {
    const idx = raw.lastIndexOf(marker);
    if (idx === -1) {
      continue;
    }
    let tail = raw.slice(idx + marker.length);
    tail = tail.replace(/^\s*\r?\n?/, "");

    const fenced = tail.match(/^```[a-zA-Z0-9_-]*\s*[\r\n]([\s\S]*?)\s*```/);
    if (fenced) {
      return String(fenced[1] ?? "").trimEnd();
    }

    return tail.trimEnd();
  }

  return "";
}

function replaceSome(text, from, to, limit = 1) {
  const needle = String(from);
  if (!needle) {
    return { text: String(text), count: 0 };
  }

  let next = String(text);
  let count = 0;
  let cursor = 0;
  while (count < limit) {
    const idx = next.indexOf(needle, cursor);
    if (idx === -1) {
      break;
    }
    next = next.slice(0, idx) + to + next.slice(idx + needle.length);
    cursor = idx + String(to).length;
    count += 1;
  }

  return { text: next, count };
}

function demoMinimalEditText(rawText) {
  let text = stringOrEmpty(rawText).replaceAll("\r\n", "\n").replaceAll("\u3000", " ");
  if (!safeText(text)) {
    return "";
  }

  text = text
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n");

  // Collapse obviously-duplicated punctuation (common typo).
  text = text.replace(/([，。！？；：,.!?;:])\1{1,}/g, "$1");

  // A tiny set of high-confidence typo fixes for demo purposes only.
  const rules = [
    { from: "觉的", to: "觉得", limit: 2 },
    { from: "自已", to: "自己", limit: 2 },
    { from: "因该", to: "应该", limit: 2 },
    { from: "以经", to: "已经", limit: 2 },
    { from: "在那裡", to: "在哪里", limit: 1 },
    { from: "那裡", to: "那里", limit: 2 }
  ];

  let edits = 0;
  for (const rule of rules) {
    if (edits >= 6) {
      break;
    }
    const applied = replaceSome(text, rule.from, rule.to, rule.limit);
    text = applied.text;
    edits += applied.count;
  }

  return text.trim();
}

function pickDemoInputText(input) {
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
  collectStringValues(input, collected);
  if (!collected.length) {
    return "";
  }

  let best = "";
  for (const value of collected) {
    const candidate = safeText(value);
    if (candidate.length > best.length) {
      best = candidate;
    }
  }

  return best;
}

function generateDemoTextForAiRequest(payload) {
  const inputText = pickDemoInputText(payload?.input);
  const userPrompt = getLastUserMessageText(payload?.messages);
  const prompt = stringOrEmpty(payload?.prompt);
  const extractedFromUserPrompt = extractSourceTextFromPrompt(userPrompt);
  const extractedFromPrompt = extractSourceTextFromPrompt(prompt);
  const extractedSource = extractedFromUserPrompt || extractedFromPrompt;

  const base = extractedSource || inputText || userPrompt || prompt;

  const hintBlob = [payload?.task?.title, payload?.systemPrompt, userPrompt].map((item) => safeText(item)).join("\n");
  const wantsMinimalEdit = /纠错|校对|错别字|最小必要|proofread|minimal|typo|grammar/i.test(hintBlob);
  if (wantsMinimalEdit) {
    const edited = demoMinimalEditText(base);
    if (edited) {
      return edited.length > 8000 ? edited.slice(0, 8000) : edited;
    }
  }

  const rewritten = demoRewriteText(base);
  if (rewritten) {
    return rewritten.length > 8000 ? rewritten.slice(0, 8000) : rewritten;
  }

  const fallback = generateDemoCandidates({
    preferredTone: payload?.input?.preferredTone,
    modifiers: payload?.input?.modifiers
  })[0]?.text;
  return fallback || "(kitstudio demo)";
}

function buildAiSuccessResponsePayload(output) {
  return {
    status: "succeeded",
    requestContext: cloneJson(state.context),
    output: cloneJson(output)
  };
}

function postAiSuccessResponse(
  requestEnvelope,
  output,
  { origin = "ai:demo", source = "demo", provider = null, providerRequest = null, providerResponse = null } = {}
) {
  const responsePayload = buildAiSuccessResponsePayload(output);
  const responseEnvelope = buildHostEnvelope("ai.response", responsePayload, { replyTo: requestEnvelope?.messageId });
  const capture = buildAiMockCapture({
    source,
    requestEnvelope,
    responseEnvelope,
    provider,
    providerRequest,
    providerResponse
  });
  if (capture) {
    setAiMockLastCapture(capture);
  }
  postToKit(responseEnvelope, { logMeta: origin ? { origin } : null });
  return responseEnvelope;
}

async function requestRealAiResponse(requestEnvelope) {
  const providerConfig = normalizeAiProviderConfig(state.aiMock.providerConfig);
  if (!isAiProviderConfigured(providerConfig)) {
    return {
      ok: false,
      error: {
        code: "ai_real_provider_not_configured",
        message: "Real AI provider is not configured. Fill Base URL, API Key, and Model in DevTools -> AI.",
        retryable: false,
        details: {
          configured: false
        }
      }
    };
  }

  try {
    const response = await fetch("/api/ai/request", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        provider: providerConfig,
        envelope: cloneJson(requestEnvelope)
      })
    });
    const body = await response.json().catch(() => null);
    if (!response.ok || !body || body.ok !== true) {
      const error = isPlainObject(body?.error) ? body.error : {};
      return {
        ok: false,
        error: {
          code: safeText(error.code) || "ai_real_request_failed",
          message: safeText(error.message) || `Real AI request failed (${response.status}).`,
          retryable: error.retryable !== false,
          details: isPlainObject(error.details) ? error.details : { status: response.status }
        }
      };
    }

    const output = normalizeAiMockOutput(body.output);
    if (!output) {
      return {
        ok: false,
        error: {
          code: "ai_real_invalid_output",
          message: "Real AI response did not contain a valid output payload.",
          retryable: false,
          details: {}
        }
      };
    }

    return {
      ok: true,
      output,
      provider: normalizeAiProviderDescriptor(body.provider),
      providerRequest: isPlainObject(body.providerRequest) ? body.providerRequest : null,
      providerResponse: isPlainObject(body.providerResponse) ? body.providerResponse : null
    };
  } catch (error) {
    return {
      ok: false,
      error: {
        code: "ai_real_request_failed",
        message: `Real AI request failed: ${String(error?.message || error)}`,
        retryable: true,
        details: {}
      }
    };
  }
}

async function handleAiRequestEnvelope(envelope) {
  const payload = isPlainObject(envelope?.payload) ? envelope.payload : {};
  const mockMode = normalizeAiMockMode(state.aiMock?.mode) || "demo";
  const matchInfo = buildAiMockMatchInfo(envelope);

  if (mockMode === "replay") {
    const matched = findAiMockReplayRecord(matchInfo);
    if (!matched?.record) {
      setAiMockLastStatus(`replay miss (${matchInfo.key})`);
      bridgeError({
        replyTo: envelope.messageId,
        code: "ai_mock_miss",
        message:
          "AI replay miss: no enabled replay record matched this ai.request.\n\n" +
          "Open DevTools -> AI, run the request in demo/real, then click \"保存为 Replay\".",
        retryable: false,
        details: {
          match: matchInfo.match
        }
      });
      return;
    }

    setAiMockLastStatus(`replay hit (${matched.reasons.join(", ")})`);
    postAiSuccessResponse(envelope, matched.record.output, {
      origin: "ai:replay",
      source: "replay",
      provider: matched.record.provider,
      providerRequest: matched.record.providerRequest,
      providerResponse: matched.record.providerResponse
    });
    return;
  }

  if (mockMode === "real") {
    const realResult = await requestRealAiResponse(envelope);
    if (!realResult.ok) {
      setAiMockLastStatus(`real error (${realResult.error.code})`);
      bridgeError({
        replyTo: envelope.messageId,
        code: realResult.error.code,
        message: realResult.error.message,
        retryable: realResult.error.retryable,
        details: realResult.error.details
      });
      return;
    }

    setAiMockLastStatus(`real ok (${formatAiProviderConfigLabel(realResult.provider || state.aiMock.providerConfig)})`);
    postAiSuccessResponse(envelope, realResult.output, {
      origin: "ai:real",
      source: "real",
      provider: realResult.provider,
      providerRequest: realResult.providerRequest,
      providerResponse: realResult.providerResponse
    });
    return;
  }

  const responseType = safeText(payload?.response?.type).toLowerCase();
  const wantsText =
    responseType === "text" || responseType === "plain-text" || responseType === "markdown" || responseType === "string";
  if (wantsText) {
    const text = generateDemoTextForAiRequest(payload);
    setAiMockLastStatus(`demo text (${matchInfo.key})`);
    postAiSuccessResponse(envelope, { type: "text", text }, { origin: "ai:demo", source: "demo" });
    return;
  }

  const candidates = generateDemoCandidates({
    preferredTone: payload?.input?.preferredTone,
    modifiers: payload?.input?.modifiers
  }).map((candidate) => ({
    text: candidate.text,
    tone: "AI（Demo）",
    risk: candidate.risk,
    rationale: candidate.rationale
  }));

  setAiMockLastStatus(`demo json (${matchInfo.key})`);
  postAiSuccessResponse(
    envelope,
    {
      type: "json",
      json: { candidates }
    },
    { origin: "ai:demo", source: "demo" }
  );
}

function renderCandidates(replyTo, requestPayload) {
  const candidates = generateDemoCandidates({
    preferredTone: requestPayload?.preferredTone,
    modifiers: requestPayload?.modifiers
  });
  postToKit(
    buildHostEnvelope(
      "candidates.render",
      {
        requestContext: { ...state.context },
        result: { candidates }
      },
      replyTo ? { replyTo } : {}
    )
  );
}

function respondStorageSync(replyTo, keys) {
  const values = {};
  const storage = getActiveStorage();
  const resolvedKeys = Array.isArray(keys) && keys.length ? keys : Object.keys(storage);
  resolvedKeys.forEach((key) => {
    if (Object.prototype.hasOwnProperty.call(storage, key)) {
      values[key] = storage[key];
    }
  });
  postToKit(buildHostEnvelope("storage.sync", { values }, replyTo ? { replyTo } : {}));
}

function permissionDenied(permission, replyTo) {
  postToKit(
    buildHostEnvelope(
      "permission.denied",
      {},
      {
        replyTo,
        error: {
          code: "permission_denied",
          message: `Permission not granted: ${permission}`,
          retryable: false,
          details: { permission }
        }
      }
    )
  );
}

function bridgeError({ replyTo, code, message, retryable = false, details = {} }) {
  postToKit(
    buildHostEnvelope(
      "bridge.error",
      {},
      {
        replyTo,
        error: {
          code,
          message,
          retryable: Boolean(retryable),
          details: isPlainObject(details) ? details : { details }
        }
      }
    )
  );
}

function ensurePermission(permission, replyTo) {
  if (state.grantedPermissions.has(permission)) {
    return true;
  }
  permissionDenied(permission, replyTo);
  return false;
}

async function loadRuntimePermissionsFromManifest(kitId) {
  const resolvedKitId = safeText(kitId);
  if (!resolvedKitId) {
    return [];
  }
  try {
    const resp = await fetch(`/function-kits/${encodeURIComponent(resolvedKitId)}/manifest.json`, { cache: "no-store" });
    if (!resp.ok) {
      return [];
    }
    const manifest = await resp.json();
    if (!manifest || typeof manifest !== "object") {
      return [];
    }
    const perms = Array.isArray(manifest.runtimePermissions)
      ? manifest.runtimePermissions.map((entry) => safeText(entry)).filter(Boolean)
      : [];
    return perms;
  } catch {
    return [];
  }
}

function normalizeStoreKitId(value) {
  const id = safeText(value);
  return id || null;
}

function isPlausibleKitId(value) {
  return typeof value === "string" && /^[a-z0-9][a-z0-9-]{0,63}$/i.test(value);
}

function normalizeCatalogSourceEntry(value) {
  if (!value || typeof value !== "object") {
    return null;
  }
  const url = safeText(value.url);
  if (!/^https?:\/\//i.test(url)) {
    return null;
  }
  return {
    url,
    enabled: value.enabled !== false
  };
}

function normalizeCatalogSources(value) {
  const entries = Array.isArray(value) ? value : [];
  const seen = new Set();
  const out = [];
  entries.forEach((entry) => {
    const normalized = normalizeCatalogSourceEntry(entry);
    if (!normalized) {
      return;
    }
    if (seen.has(normalized.url)) {
      return;
    }
    seen.add(normalized.url);
    out.push(normalized);
  });
  return out;
}

function normalizeStoreKitSimSnapshot(value) {
  if (!value || typeof value !== "object") {
    return null;
  }
  const version = Number.isFinite(value.version) ? value.version : null;
  if (version !== 1) {
    return null;
  }
  const kits = Array.isArray(value.kits) ? value.kits.filter((entry) => entry && typeof entry === "object") : [];
  const catalogSources = normalizeCatalogSources(value.catalogSources);
  return { version: 1, kits, catalogSources };
}

function loadStoreKitSimSnapshot() {
  try {
    const raw = localStorage.getItem(STORE_KIT_SIM_STATE_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    return normalizeStoreKitSimSnapshot(safeJsonParse(raw));
  } catch {
    return null;
  }
}

function persistStoreKitSimSnapshot() {
  try {
    const snapshot = {
      version: 1,
      kits: Array.isArray(state.storeKit.kits) ? state.storeKit.kits : [],
      catalogSources: Array.isArray(state.storeKit.catalog.sources) ? state.storeKit.catalog.sources : []
    };
    localStorage.setItem(STORE_KIT_SIM_STATE_STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // ignore
  }
}

function pickDefaultInstalledKitIds(availableKits) {
  const pool = Array.isArray(availableKits) ? availableKits.filter(Boolean) : [];
  const candidates = ["kit-store", "file-upload-lab", "bridge-debugger", "ime-hooks"];
  const out = [];
  const seen = new Set();
  candidates.forEach((id) => {
    if (pool.includes(id) && !seen.has(id)) {
      seen.add(id);
      out.push(id);
    }
  });
  if (!out.length && pool.length) {
    out.push(pool[0]);
  }
  return out;
}

function defaultStoreKitCatalogSources() {
  return normalizeCatalogSources([{ url: `${window.location.origin}/api/kit-packages`, enabled: true }]);
}

function initStoreKitSimState(availableKits = []) {
  if (state.storeKit.loaded) {
    return;
  }

  const snapshot = loadStoreKitSimSnapshot();
  if (snapshot) {
    state.storeKit.kits = snapshot.kits;
    state.storeKit.catalog.sources = snapshot.catalogSources;
    state.storeKit.loaded = true;
    return;
  }

  const installed = pickDefaultInstalledKitIds(availableKits);
  state.storeKit.kits = installed.map((kitId) => ({
    kitId,
    source: "bundled",
    enabled: true,
    pinned: false,
    userInstalled: false
  }));
  state.storeKit.catalog.sources = defaultStoreKitCatalogSources();
  state.storeKit.loaded = true;
  persistStoreKitSimSnapshot();
}

async function ensureStoreKitSimStateLoaded() {
  if (state.storeKit.loaded) {
    return;
  }

  const cached = Array.isArray(state.availableKits) ? state.availableKits : [];
  if (cached.length) {
    initStoreKitSimState(cached);
    return;
  }

  try {
    const resp = await fetch("/api/kits");
    const data = await resp.json();
    const kits = Array.isArray(data.kits) ? data.kits : [];
    initStoreKitSimState(kits);
  } catch {
    initStoreKitSimState([]);
  }
}

async function fetchKitManifest(kitId) {
  const resolvedKitId = normalizeStoreKitId(kitId);
  if (!resolvedKitId) {
    return null;
  }
  try {
    const resp = await fetch(`/function-kits/${encodeURIComponent(resolvedKitId)}/manifest.json`, { cache: "no-store" });
    if (!resp.ok) {
      return null;
    }
    const manifest = await resp.json();
    return manifest && typeof manifest === "object" ? manifest : null;
  } catch {
    return null;
  }
}

function summarizeBindings(bindings) {
  const list = Array.isArray(bindings) ? bindings : [];
  return list
    .map((binding) => {
      if (!binding || typeof binding !== "object") {
        return null;
      }
      const id = safeText(binding.id);
      if (!id) {
        return null;
      }
      const categories = Array.isArray(binding.categories) ? binding.categories.map((c) => safeText(c)).filter(Boolean) : [];
      const preferredPresentation = safeText(binding.preferredPresentation);
      return {
        id,
        title: safeText(binding.title) || id,
        categories,
        ...(preferredPresentation ? { preferredPresentation } : {})
      };
    })
    .filter(Boolean);
}

function categoriesFromBindings(bindingSummaries) {
  const seen = new Set();
  const out = [];
  (Array.isArray(bindingSummaries) ? bindingSummaries : []).forEach((binding) => {
    (Array.isArray(binding?.categories) ? binding.categories : []).forEach((category) => {
      const text = safeText(category);
      if (!text || seen.has(text)) {
        return;
      }
      seen.add(text);
      out.push(text);
    });
  });
  return out;
}

function buildKitRecordFromManifest(kitId, manifest, existing = {}) {
  const bindings = summarizeBindings(manifest?.bindings);
  const runtimePermissions = Array.isArray(manifest?.runtimePermissions)
    ? manifest.runtimePermissions.map((entry) => safeText(entry)).filter(Boolean)
    : [];

  const record = {
    kitId,
    name: safeText(manifest?.name) || kitId,
    displayName: safeText(manifest?.name) || kitId,
    version: safeText(manifest?.version) || "",
    description: safeText(manifest?.description) || "",
    runtimePermissions,
    bindings,
    categories: categoriesFromBindings(bindings),
    ...(existing && typeof existing === "object" ? existing : {})
  };

  record.enabled = typeof record.enabled === "boolean" ? record.enabled : true;
  record.pinned = typeof record.pinned === "boolean" ? record.pinned : false;
  record.userInstalled = record.userInstalled === true;
  record.source = safeText(record.source) || (record.userInstalled ? "user" : "bundled");
  return record;
}

async function enrichStoreKitRecord(record) {
  if (!record || typeof record !== "object") {
    return null;
  }
  const kitId = normalizeStoreKitId(record.kitId ?? record.id);
  if (!kitId) {
    return null;
  }

  const manifest =
    safeText(record.name) && safeText(record.version) && Array.isArray(record.runtimePermissions) ? null : await fetchKitManifest(kitId);
  if (!manifest) {
    return { ...record, kitId };
  }
  return buildKitRecordFromManifest(kitId, manifest, record);
}

function upsertStoreKitRecord(record) {
  const kitId = normalizeStoreKitId(record?.kitId);
  if (!kitId) {
    return;
  }

  const normalized = { ...(record && typeof record === "object" ? record : {}), kitId };
  const list = Array.isArray(state.storeKit.kits) ? state.storeKit.kits.slice() : [];
  const idx = list.findIndex((entry) => normalizeStoreKitId(entry?.kitId) === kitId);
  if (idx >= 0) {
    list[idx] = normalized;
  } else {
    list.unshift(normalized);
  }
  state.storeKit.kits = list;
}

function removeStoreKitRecord(kitId) {
  const resolvedKitId = normalizeStoreKitId(kitId);
  if (!resolvedKitId) {
    return;
  }
  state.storeKit.kits = (Array.isArray(state.storeKit.kits) ? state.storeKit.kits : []).filter(
    (entry) => normalizeStoreKitId(entry?.kitId) !== resolvedKitId
  );
}

function resolveZipUrl(zipUrl, catalogUrl) {
  const raw = safeText(zipUrl);
  if (!raw) {
    return null;
  }

  try {
    const base = new URL(catalogUrl);
    const shouldTreatAsDir = !base.pathname.endsWith("/") && !base.pathname.endsWith(".json");
    const baseForResolve = shouldTreatAsDir ? `${catalogUrl}/` : catalogUrl;
    return new URL(raw, baseForResolve).toString();
  } catch {
    return raw;
  }
}

function normalizeCatalogPackages(packages, { catalogUrl }) {
  const list = Array.isArray(packages) ? packages : [];
  const out = [];
  list.forEach((pkg) => {
    if (!pkg || typeof pkg !== "object") {
      return;
    }
    const kitId = normalizeStoreKitId(pkg.kitId ?? pkg.id);
    if (!kitId) {
      return;
    }
    const name = safeText(pkg.name ?? pkg.displayName) || kitId;
    const version = safeText(pkg.version) || "";
    const zipUrl = safeText(pkg.resolvedZipUrl ?? pkg.zipUrl);
    const resolvedZipUrl = resolveZipUrl(zipUrl, catalogUrl);
    out.push({
      ...pkg,
      kitId,
      name,
      version,
      ...(zipUrl ? { zipUrl } : {}),
      ...(resolvedZipUrl ? { resolvedZipUrl } : {}),
      catalogUrl
    });
  });
  return out;
}

async function fetchJsonViaServer(url) {
  const resolvedUrl = safeText(url);
  if (!resolvedUrl) {
    throw new Error("empty url");
  }
  const resp = await fetch("/api/network/fetch", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ url: resolvedUrl, init: { method: "GET", headers: [["accept", "application/json"]] } })
  });
  const data = await resp.json();
  if (!data || data.ok !== true) {
    const message = data?.error?.message || "request failed";
    throw new Error(message);
  }
  const body = data?.payload?.response?.body ?? "";
  return JSON.parse(body);
}

function inferKitIdFromFileName(name) {
  const raw = safeText(name);
  if (!raw) {
    return null;
  }
  const match = raw.match(/([a-z0-9][a-z0-9-]{0,63})\\.zip$/i);
  if (!match) {
    return null;
  }
  return normalizeStoreKitId(match[1]);
}

function inferKitIdFromUrl(urlText) {
  const raw = safeText(urlText);
  if (!raw) {
    return null;
  }
  try {
    const parsed = new URL(raw, window.location.origin);
    const parts = parsed.pathname.split("/").filter(Boolean);
    const last = parts[parts.length - 1] || "";
    const decoded = decodeURIComponent(last);
    const kitId = decoded.toLowerCase().endsWith(".zip") ? decoded.slice(0, -4) : decoded;
    const normalized = normalizeStoreKitId(kitId);
    return normalized && isPlausibleKitId(normalized) ? normalized : null;
  } catch {
    return null;
  }
}

async function resolveFilestoreEntry(fileId) {
  const resolvedFileId = safeText(fileId);
  if (!resolvedFileId) {
    return null;
  }
  try {
    const resp = await fetch("/api/files", { cache: "no-store" });
    const data = await resp.json();
    const files = Array.isArray(data.files) ? data.files : [];
    return files.find((entry) => safeText(entry?.fileId) === resolvedFileId) ?? null;
  } catch {
    return null;
  }
}

async function handleKitsSyncRequest(envelope, payload) {
  await ensureStoreKitSimStateLoaded();
  const records = Array.isArray(state.storeKit.kits) ? state.storeKit.kits : [];
  const enriched = await Promise.all(records.map((record) => enrichStoreKitRecord(record)));
  const next = [];
  const seen = new Set();
  enriched.forEach((record) => {
    const kitId = normalizeStoreKitId(record?.kitId);
    if (!kitId || seen.has(kitId)) {
      return;
    }
    seen.add(kitId);
    next.push(record);
  });
  state.storeKit.kits = next;
  persistStoreKitSimSnapshot();
  postToKit(buildHostEnvelope("kits.sync", { kits: next }, { replyTo: envelope.messageId }));
}

async function handleKitsInstallRequest(envelope, payload) {
  await ensureStoreKitSimStateLoaded();
  const replyTo = envelope.messageId;
  const source = isPlainObject(payload?.source) ? payload.source : {};
  const kind = safeText(source.kind) || "url";

  let kitId = normalizeStoreKitId(payload?.kitId) || normalizeStoreKitId(source.kitId);
  const url = safeText(source.url);

  if (!kitId && kind === "file") {
    const fileId = safeText(source.fileId);
    const entry = fileId ? await resolveFilestoreEntry(fileId) : null;
    kitId = inferKitIdFromFileName(entry?.name);
  }

  if (!kitId) {
    kitId = inferKitIdFromUrl(url);
  }

  if (!kitId) {
    bridgeError({
      replyTo,
      code: "kits_install_unknown_kit",
      message: "kits.install could not determine kitId from the provided source.",
      retryable: false,
      details: { kind, source }
    });
    return;
  }

  const existing = (Array.isArray(state.storeKit.kits) ? state.storeKit.kits : []).find(
    (entry) => normalizeStoreKitId(entry?.kitId) === kitId
  );
  const manifest = await fetchKitManifest(kitId);
  const baseRecord = {
    ...(existing && typeof existing === "object" ? existing : {}),
    kitId,
    enabled: true,
    userInstalled: true,
    source: "user"
  };
  const record = manifest ? buildKitRecordFromManifest(kitId, manifest, baseRecord) : baseRecord;
  upsertStoreKitRecord(record);
  persistStoreKitSimSnapshot();

  postToKit(buildHostEnvelope("kits.install.result", { ok: true, kitId, replaced: Boolean(existing) }, { replyTo }));
  postToKit(buildHostEnvelope("kits.sync", { kits: Array.isArray(state.storeKit.kits) ? state.storeKit.kits : [] }));
}

async function handleKitsUninstallRequest(envelope, payload) {
  await ensureStoreKitSimStateLoaded();
  const replyTo = envelope.messageId;
  const kitId = normalizeStoreKitId(payload?.kitId);
  if (!kitId) {
    bridgeError({
      replyTo,
      code: "kits_uninstall_invalid_payload",
      message: "kits.uninstall requires kitId.",
      retryable: false,
      details: {}
    });
    return;
  }

  const existing = (Array.isArray(state.storeKit.kits) ? state.storeKit.kits : []).find(
    (entry) => normalizeStoreKitId(entry?.kitId) === kitId
  );
  if (existing && existing.userInstalled !== true) {
    bridgeError({
      replyTo,
      code: "kits_uninstall_forbidden",
      message: "Cannot uninstall a bundled kit in KitStudio simulator.",
      retryable: false,
      details: { kitId }
    });
    return;
  }

  removeStoreKitRecord(kitId);
  persistStoreKitSimSnapshot();
  postToKit(buildHostEnvelope("kits.uninstall.result", { ok: true, kitId }, { replyTo }));
  postToKit(buildHostEnvelope("kits.sync", { kits: Array.isArray(state.storeKit.kits) ? state.storeKit.kits : [] }));
}

async function handleKitsSettingsUpdateRequest(envelope, payload) {
  await ensureStoreKitSimStateLoaded();
  const replyTo = envelope.messageId;
  const kitId = normalizeStoreKitId(payload?.kitId);
  const patch = isPlainObject(payload?.patch) ? payload.patch : null;
  if (!kitId || !patch) {
    bridgeError({
      replyTo,
      code: "kits_settings_update_invalid_payload",
      message: "kits.settings.update requires kitId and patch.",
      retryable: false,
      details: { kitId: kitId || null }
    });
    return;
  }

  const existing = (Array.isArray(state.storeKit.kits) ? state.storeKit.kits : []).find(
    (entry) => normalizeStoreKitId(entry?.kitId) === kitId
  );
  const next = { ...(existing && typeof existing === "object" ? existing : { kitId }), ...patch, kitId };
  upsertStoreKitRecord(next);
  persistStoreKitSimSnapshot();
  postToKit(buildHostEnvelope("kits.settings.update.result", { ok: true, kitId }, { replyTo }));
  postToKit(buildHostEnvelope("kits.sync", { kits: Array.isArray(state.storeKit.kits) ? state.storeKit.kits : [] }));
}

async function handleCatalogSourcesGetRequest(envelope) {
  await ensureStoreKitSimStateLoaded();
  const sources = Array.isArray(state.storeKit.catalog.sources) ? state.storeKit.catalog.sources : [];
  postToKit(buildHostEnvelope("catalog.sources.sync", { sources }, { replyTo: envelope.messageId }));
}

async function handleCatalogSourcesSetRequest(envelope, payload) {
  await ensureStoreKitSimStateLoaded();
  const replyTo = envelope.messageId;
  const sources = normalizeCatalogSources(payload?.sources);
  state.storeKit.catalog.sources = sources;
  persistStoreKitSimSnapshot();
  postToKit(buildHostEnvelope("catalog.sources.sync", { sources }, { replyTo }));
}

async function handleCatalogRefreshRequest(envelope) {
  await ensureStoreKitSimStateLoaded();
  const replyTo = envelope.messageId;
  const sources = Array.isArray(state.storeKit.catalog.sources) ? state.storeKit.catalog.sources : [];
  const enabled = sources.filter((src) => src && src.enabled !== false && typeof src.url === "string");

  const errors = [];
  const packages = [];
  for (const src of enabled) {
    const url = safeText(src.url);
    if (!url) {
      continue;
    }
    try {
      const catalogJson = await fetchJsonViaServer(url);
      const catalogPackages = normalizeCatalogPackages(catalogJson?.packages, { catalogUrl: url });
      packages.push(...catalogPackages);
    } catch (error) {
      errors.push({ url, message: String(error?.message || error || "catalog.refresh failed") });
    }
  }

  const byKitId = {};
  const ordered = [];
  packages.forEach((pkg) => {
    const kitId = normalizeStoreKitId(pkg?.kitId);
    if (!kitId || byKitId[kitId]) {
      return;
    }
    byKitId[kitId] = pkg;
    ordered.push(pkg);
  });

  state.storeKit.catalog.packages = ordered;
  state.storeKit.catalog.lastRefreshedAt = nowIso();
  state.storeKit.catalog.lastError = errors.length ? prettyJson(errors) : null;

  postToKit(
    buildHostEnvelope(
      "catalog.sync",
      {
        packages: ordered,
        ...(errors.length ? { errors } : {})
      },
      { replyTo }
    )
  );
}

async function handleFilesDownloadRequest(envelope, payload) {
  const replyTo = envelope.messageId;
  const urlText = safeText(payload?.url);
  if (!urlText) {
    bridgeError({
      replyTo,
      code: "files_download_invalid_payload",
      message: "files.download requires url.",
      retryable: false,
      details: {}
    });
    return;
  }

  let resolvedUrl = urlText;
  try {
    resolvedUrl = new URL(urlText, window.location.origin).toString();
  } catch {
    // ignore
  }

  let resp;
  try {
    resp = await fetch(resolvedUrl);
  } catch (error) {
    bridgeError({
      replyTo,
      code: "files_download_failed",
      message: `files.download failed: ${String(error?.message || error)}`,
      retryable: true,
      details: { url: resolvedUrl }
    });
    return;
  }

  if (!resp.ok) {
    bridgeError({
      replyTo,
      code: "files_download_failed",
      message: `files.download failed: http ${resp.status}`,
      retryable: true,
      details: { url: resolvedUrl, status: resp.status }
    });
    return;
  }

  const blob = await resp.blob();
  const mime = safeText(resp.headers.get("content-type")) || safeText(blob.type) || "application/octet-stream";
  const fileNameFromPayload = safeText(payload?.name) || safeText(payload?.fileName);
  let inferredName = "download";
  try {
    inferredName = safeText(new URL(resolvedUrl).pathname.split("/").filter(Boolean).pop()) || inferredName;
  } catch {
    // ignore
  }
  const name = fileNameFromPayload || inferredName;

  let file;
  try {
    file = new File([blob], name, { type: mime });
  } catch {
    file = blob;
  }

  try {
    const entry = await uploadFileToFilestore(file);
    const fileId = safeText(entry?.fileId);
    if (!fileId) {
      throw new Error("upload did not return fileId");
    }
    state.storeKit.downloads.byFileId[fileId] = resolvedUrl;
    postToKit(buildHostEnvelope("files.download.result", { ok: true, fileId, url: resolvedUrl }, { replyTo }));
    refreshFilesFromServer().catch(() => {});
  } catch (error) {
    bridgeError({
      replyTo,
      code: "files_download_failed",
      message: `files.download failed: ${String(error?.message || error)}`,
      retryable: true,
      details: { url: resolvedUrl }
    });
  }
}

function handleFilesGetUrlRequest(envelope, payload) {
  const replyTo = envelope.messageId;
  const fileId = safeText(payload?.fileId);
  if (!fileId) {
    bridgeError({
      replyTo,
      code: "files_get_url_invalid_payload",
      message: "files.getUrl requires fileId.",
      retryable: false,
      details: {}
    });
    return;
  }
  const originalUrl = safeText(state.storeKit.downloads.byFileId?.[fileId]) || null;
  postToKit(
    buildHostEnvelope(
      "files.getUrl.result",
      {
        ok: true,
        fileId,
        url: `${window.location.origin}/api/files/${encodeURIComponent(fileId)}`,
        originalUrl
      },
      { replyTo }
    )
  );
}

async function handleNetworkFetchRequest(envelope, payload) {
  const replyTo = envelope.messageId;
  const url = safeText(payload?.url) || safeText(payload?.request?.url);
  const init = isPlainObject(payload?.init) ? payload.init : {};
  const method = safeText(init.method) || "GET";

  const task = createTask({
    kind: "network.fetch",
    status: "queued",
    cancellable: true,
    progress: { stage: "queued", message: "network.fetch queued", url },
    relatedRequestId: replyTo
  });

  const requestId = safeText(replyTo);
  if (requestId) {
    state.inFlight.networkByRequestId[requestId] = { taskId: task.taskId, controller: null, abortRequested: false };
    state.inFlight.requestIdByTaskId[task.taskId] = requestId;
  }

  state.network.records = [
    {
      id: requestId,
      taskId: task.taskId,
      url,
      method,
      startedAt: nowIso(),
      status: "queued",
      statusText: "queued",
      init: cloneJson(init)
    },
    ...state.network.records
  ].slice(0, 200);
  renderNetworkPanel();

  upsertTask({
    taskId: task.taskId,
    status: "running",
    progress: { stage: "request", message: "network.fetch running", url }
  });

  const controller = new AbortController();
  if (requestId && state.inFlight.networkByRequestId[requestId]) {
    state.inFlight.networkByRequestId[requestId].controller = controller;
    if (state.inFlight.networkByRequestId[requestId].abortRequested === true) {
      controller.abort();
    }
  }

  try {
    const resp = await fetch("/api/network/fetch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, init }),
      signal: controller.signal
    });
    const data = await resp.json();
    if (!resp.ok || !data || data.ok !== true) {
      const message = data?.error?.message || `network.fetch failed (status=${resp.status})`;
      const code = data?.error?.code || "network_fetch_failed";
      throw Object.assign(new Error(message), { code, details: data?.error?.details ?? null });
    }

    const payloadOut = isPlainObject(data.payload) ? data.payload : {};
    payloadOut.taskId = task.taskId;

    postToKit(buildHostEnvelope("network.fetch.result", payloadOut, { replyTo }));
    upsertTask({
      taskId: task.taskId,
      status: "succeeded",
      progress: { stage: "done", message: "network.fetch succeeded", url },
      result: { summary: `HTTP ${payloadOut?.response?.status ?? "-"}` }
    });

    state.network.records = state.network.records.map((record) => {
      if (!record || record.id !== requestId) {
        return record;
      }
      return {
        ...record,
        status: "succeeded",
        statusText: String(payloadOut?.response?.status ?? "ok"),
        endedAt: nowIso(),
        payload: cloneJson(payloadOut)
      };
    });
    renderNetworkPanel();
  } catch (error) {
    const isCanceled = error?.name === "AbortError" || controller.signal.aborted === true;
    const code = safeText(error?.code) || (isCanceled ? "task_canceled" : "network_fetch_io_error");
    const message = isCanceled ? "network.fetch canceled." : String(error?.message || error || "network.fetch failed.");

    upsertTask({
      taskId: task.taskId,
      status: isCanceled ? "canceled" : "failed",
      progress: { stage: "error", message, url },
      error: { code, message, retryable: !isCanceled, details: error?.details ?? null }
    });

    bridgeError({
      replyTo,
      code,
      message,
      retryable: !isCanceled,
      details: { taskId: task.taskId, url }
    });

    state.network.records = state.network.records.map((record) => {
      if (!record || record.id !== requestId) {
        return record;
      }
      return {
        ...record,
        status: isCanceled ? "canceled" : "failed",
        statusText: isCanceled ? "canceled" : "error",
        endedAt: nowIso(),
        error: { code, message }
      };
    });
    renderNetworkPanel();
  } finally {
    if (requestId) {
      delete state.inFlight.networkByRequestId[requestId];
    }
    delete state.inFlight.requestIdByTaskId[task.taskId];
  }
}

async function handleFilesPickRequest(envelope, payload) {
  const replyTo = envelope.messageId;
  const multiple = payload?.multiple === true;
  const acceptMimeTypes = Array.isArray(payload?.acceptMimeTypes)
    ? payload.acceptMimeTypes.map((entry) => safeText(entry)).filter(Boolean)
    : [];
  const accept = acceptMimeTypes.join(",");

  if (state.pending.filePick) {
    bridgeError({
      replyTo,
      code: "files_pick_in_progress",
      message: "files.pick already has an in-flight request.",
      retryable: true,
      details: {}
    });
    return;
  }

  state.pending.filePick = {
    requestId: safeText(replyTo),
    multiple,
    acceptMimeTypes
  };

  elements.actionDialogTitle.textContent = "files.pick";
  elements.actionDialogBody.textContent = accept ? `Kit 请求选择文件（accept=${accept}）。` : "Kit 请求选择文件。";
  elements.actionDialogConfirm.textContent = "选择文件";
  elements.actionDialogCancel.textContent = "取消";

  const dialog = elements.actionDialog;
  const input = elements.hostFilesInput;

  function cleanup() {
    state.pending.filePick = null;
    elements.actionDialogConfirm.onclick = null;
    elements.actionDialogCancel.onclick = null;
    elements.actionDialogConfirm.disabled = false;
    elements.actionDialogCancel.disabled = false;
  }

  function respondCanceled() {
    postToKit(
      buildHostEnvelope(
        "files.pick.result",
        {
          ok: true,
          canceled: true,
          files: []
        },
        { replyTo }
      )
    );
  }

  elements.actionDialogCancel.onclick = (event) => {
    event.preventDefault();
    cleanup();
    dialog.close("cancel");
    respondCanceled();
  };

  elements.actionDialogConfirm.onclick = async (event) => {
    event.preventDefault();

    input.value = "";
    input.multiple = multiple;
    input.accept = accept;

    const files = await new Promise((resolve) => {
      input.addEventListener(
        "change",
        () => {
          resolve(input.files ? [...input.files] : []);
        },
        { once: true }
      );
      input.click();
    });

    if (!files.length) {
      dialog.close("cancel");
      cleanup();
      respondCanceled();
      return;
    }

    elements.actionDialogConfirm.disabled = true;
    elements.actionDialogCancel.disabled = true;
    elements.actionDialogBody.textContent = `上传中…（${files.length} 个文件）`;

    try {
      const uploaded = [];
      for (const file of files) {
        const uploadedFile = await uploadFileToFilestore(file);
        uploaded.push(uploadedFile);
      }
      await refreshFilesFromServer().catch(() => {});

      dialog.close("ok");
      cleanup();
      postToKit(
        buildHostEnvelope(
          "files.pick.result",
          {
            ok: true,
            canceled: false,
            files: uploaded
          },
          { replyTo }
        )
      );
    } catch (error) {
      dialog.close("error");
      cleanup();
      bridgeError({
        replyTo,
        code: "files_pick_upload_failed",
        message: `files.pick upload failed: ${String(error?.message || error)}`,
        retryable: true,
        details: {}
      });
    }
  };

  try {
    dialog.showModal();
  } catch {
    const ok = confirm("Kit 请求 files.pick：是否选择文件？");
    if (!ok) {
      cleanup();
      respondCanceled();
      return;
    }

    input.value = "";
    input.multiple = multiple;
    input.accept = accept;
    const files = await new Promise((resolve) => {
      input.addEventListener("change", () => resolve(input.files ? [...input.files] : []), { once: true });
      input.click();
    });

    if (!files.length) {
      cleanup();
      respondCanceled();
      return;
    }

    try {
      const uploaded = [];
      for (const file of files) {
        const uploadedFile = await uploadFileToFilestore(file);
        uploaded.push(uploadedFile);
      }
      await refreshFilesFromServer().catch(() => {});
      cleanup();
      postToKit(
        buildHostEnvelope(
          "files.pick.result",
          {
            ok: true,
            canceled: false,
            files: uploaded
          },
          { replyTo }
        )
      );
    } catch (error) {
      cleanup();
      bridgeError({
        replyTo,
        code: "files_pick_upload_failed",
        message: `files.pick upload failed: ${String(error?.message || error)}`,
        retryable: true,
        details: {}
      });
    }
  }
}

function handleTasksSyncRequest(envelope, payload) {
  const replyTo = envelope.messageId;
  const includeHistory = payload?.includeHistory !== false;
  const historyLimit = Number.isFinite(payload?.historyLimit) ? payload.historyLimit : 30;

  const { running, history } = buildTasksSyncPayload();
  postToKit(
    buildHostEnvelope(
      "tasks.sync",
      {
        running: Array.isArray(running) ? running : [],
        history: includeHistory ? (Array.isArray(history) ? history.slice(0, Math.max(0, historyLimit)) : []) : []
      },
      { replyTo }
    )
  );
}

function handleTaskCancelRequest(envelope, payload) {
  const replyTo = envelope.messageId;
  const taskId = safeText(payload?.taskId);
  if (!taskId) {
    bridgeError({
      replyTo,
      code: "task_cancel_invalid_payload",
      message: "task.cancel requires a non-empty taskId.",
      retryable: false,
      details: {}
    });
    return;
  }

  const existing = state.tasks.byId?.[taskId] ?? null;
  if (!existing) {
    postToKit(buildHostEnvelope("task.cancel.ack", { ok: false, taskId, status: "not_found" }, { replyTo }));
    return;
  }

  const currentStatus = safeText(existing.status);
  if (TASK_TERMINAL_STATUSES.has(currentStatus)) {
    postToKit(buildHostEnvelope("task.cancel.ack", { ok: false, taskId, status: currentStatus }, { replyTo }));
    return;
  }

  upsertTask({
    taskId,
    status: "canceling",
    progress: { stage: "cancel", message: "cancel requested" }
  });

  const requestId = state.inFlight.requestIdByTaskId[taskId];
  const inFlight = requestId ? state.inFlight.networkByRequestId[requestId] : null;
  if (inFlight) {
    if (inFlight.controller) {
      inFlight.controller.abort();
    } else {
      inFlight.abortRequested = true;
    }
  }

  postToKit(buildHostEnvelope("task.cancel.ack", { ok: true, taskId }, { replyTo }));
}

function handleUiEnvelope(envelope) {
  logEnvelope("ui->host", envelope);

  if (!envelope || typeof envelope !== "object") {
    return;
  }

  if (envelope.version && envelope.version !== PROTOCOL_VERSION) {
    return;
  }

  mirrorEnvelopeToRemote("ui->host", envelope);

  if (shouldBypassLocalHostSimulator(envelope.type)) {
    return;
  }

  if (tryHandleWithFixture(envelope)) {
    return;
  }

  if (!state.kitId && typeof envelope.kitId === "string") {
    state.kitId = envelope.kitId;
  }
  if (!state.surface && typeof envelope.surface === "string") {
    state.surface = envelope.surface;
  }
  setStatus();

  const type = envelope.type;
  const payload = envelope.payload && typeof envelope.payload === "object" ? envelope.payload : {};

  switch (type) {
    case "bridge.ready": {
      const requestedFromPayload = Array.isArray(payload.requestedPermissions)
        ? payload.requestedPermissions.map((entry) => safeText(entry)).filter(Boolean)
        : [];
      const requested = requestedFromPayload.length ? requestedFromPayload : state.requestedPermissions;
      state.requestedPermissions = Array.isArray(requested) ? requested.slice() : [];
      if (state.grantedPermissions.size === 0) {
        state.requestedPermissions.forEach((p) => state.grantedPermissions.add(p));
      }
      updatePermissionsUi();

      state.sessionId = `session-${state.channelId || nextId("channel")}`;
      setStatus();

      postToKit(
        buildHostEnvelope(
          "bridge.ready.ack",
          {
            sessionId: state.sessionId,
            grantedPermissions: Array.from(state.grantedPermissions),
            hostInfo: {
              platform: "kitstudio",
              runtime: "browser",
              executionMode: "devtools-simulator",
              build: { displayName: "kitstudio" }
            }
          },
          { replyTo: envelope.messageId }
        )
      );

      // Provide an initial context so kits that wait for it can render quickly.
      if (state.grantedPermissions.has("context.read")) {
        syncContext(null);
      }
      return;
    }
    case "context.request": {
      if (!ensurePermission("context.read", envelope.messageId)) {
        return;
      }
      syncContext(envelope.messageId, {
        context: buildObservedContext({ maxChars: state.observe?.bestEffort?.maxChars }),
        request: {
          reason: safeText(payload?.reason),
          trigger: safeText(payload?.trigger)
        }
      });
      return;
    }
    case "storage.get": {
      if (!ensurePermission("storage.read", envelope.messageId)) {
        return;
      }
      respondStorageSync(envelope.messageId, payload.keys);
      return;
    }
    case "storage.set": {
      if (!ensurePermission("storage.write", envelope.messageId)) {
        return;
      }
      const patch = payload.values && typeof payload.values === "object" ? payload.values : {};
      const scopeKey = getActiveStorageScopeKey();
      const storage = getActiveStorage();
      state.storageScopes.byKey[scopeKey] = { ...storage, ...patch };
      respondStorageSync(envelope.messageId, Object.keys(patch));
      renderStoragePanel();
      return;
    }
    case "candidates.regenerate": {
      if (!ensurePermission("candidates.regenerate", envelope.messageId)) {
        return;
      }
      renderCandidates(envelope.messageId, payload);
      return;
    }
    case "candidate.insert":
    case "candidate.replace": {
      if (type === "candidate.insert" && !ensurePermission("input.insert", envelope.messageId)) {
        return;
      }
      if (type === "candidate.replace" && !ensurePermission("input.replace", envelope.messageId)) {
        return;
      }
      const text = typeof payload.text === "string" ? payload.text : "";
      if (type === "candidate.replace") {
        elements.targetInput.value = text;
      } else {
        elements.targetInput.value = (elements.targetInput.value || "") + text;
      }
      updateHostInputState(type, { details: { textLength: text.length } });
      scheduleBestEffortContextSync(type);
      postToKit(
        buildHostEnvelope("host.state.update", {
          label: type === "candidate.replace" ? "已替换到目标输入框" : "已插入到目标输入框",
          details: { textLength: text.length }
        })
      );
      return;
    }
    case "input.commitImage": {
      if (!ensurePermission("input.commitImage", envelope.messageId)) {
        return;
      }
      postToKit(
        buildHostEnvelope("host.state.update", {
          label: "input.commitImage 已接收（模拟）",
          details: { hasDataUrl: typeof payload.dataUrl === "string", dataUrlLength: payload.dataUrl?.length ?? 0 }
        })
      );
      return;
    }
    case "input.observe.best_effort.start":
    case "input.observe.best_effort.stop": {
      if (!ensurePermission("input.observe.best_effort", envelope.messageId)) {
        return;
      }
      const enabled = type === "input.observe.best_effort.start";
      const observer = state.observe?.bestEffort;
      if (observer) {
        if (enabled) {
          observer.enabled = true;
          observer.throttleMs = clampInt(payload?.throttleMs, 16, 5000, observer.throttleMs);
          observer.maxChars = clampInt(payload?.maxChars, 16, 4096, observer.maxChars);
          scheduleBestEffortContextSync("observe.start");
        } else {
          observer.enabled = false;
          if (observer.scheduledHandle) {
            window.clearTimeout(observer.scheduledHandle);
            observer.scheduledHandle = null;
          }
        }
      }
      postToKit(buildHostEnvelope("input.observe.best_effort.ack", { enabled }, { replyTo: envelope.messageId }));
      renderHostInputLab();
      renderWorkspaceSummary();
      return;
    }
    case "send.intercept.ime_action.register":
    case "send.intercept.ime_action.unregister": {
      if (!ensurePermission("send.intercept.ime_action", envelope.messageId)) {
        return;
      }
      const registered = type === "send.intercept.ime_action.register";
      if (state.intercept) {
        state.intercept.registered = registered;
      }
      postToKit(buildHostEnvelope("send.intercept.ime_action.ack", { ok: true }, { replyTo: envelope.messageId }));
      renderHostInputLab();
      renderWorkspaceSummary();
      return;
    }
    case "send.intercept.ime_action.result": {
      if (!ensurePermission("send.intercept.ime_action", envelope.messageId)) {
        return;
      }
      const allow = typeof payload.allow === "boolean" ? payload.allow : true;
      const replyTo = safeText(envelope.replyTo);
      const pending = replyTo ? state.intercept?.pendingByMessageId?.[replyTo] : null;

      if (pending) {
        try {
          if (pending.timeoutHandle) {
            window.clearTimeout(pending.timeoutHandle);
          }
        } catch {
          // ignore
        }

        try {
          delete state.intercept.pendingByMessageId[replyTo];
        } catch {
          // ignore
        }

        const applied = applyImeAction(pending.action, { allow, reason: "ime_action.result" });
        postToKit(
          buildHostEnvelope("host.state.update", {
            label: "send.intercept.ime_action.result（模拟）",
            details: { allow, replyTo, applied }
          })
        );
      } else {
        postToKit(
          buildHostEnvelope("host.state.update", {
            label: "send.intercept.ime_action.result（模拟）",
            details: { allow, replyTo: replyTo || null }
          })
        );
      }
      return;
    }
    case "composer.open":
    case "composer.focus":
    case "composer.update":
    case "composer.close": {
      const composer = state.composer;
      if (type === "composer.close") {
        composer.open = typeof payload.open === "boolean" ? payload.open : false;
        composer.focused = false;
      } else {
        composer.open = true;
        composer.focused = typeof payload.focused === "boolean" ? payload.focused : true;
      }

      const composerId = safeText(payload?.composerId);
      if (composerId) {
        composer.composerId = composerId;
      }
      if (typeof payload.text === "string") {
        composer.text = payload.text;
      }
      if (Number.isFinite(payload.selectionStart)) {
        composer.selectionStart = payload.selectionStart;
      }
      if (Number.isFinite(payload.selectionEnd)) {
        composer.selectionEnd = payload.selectionEnd;
      }
      renderHostInputLab();
      renderWorkspaceSummary();
      scheduleBestEffortContextSync(type);

      postToKit(
        buildHostEnvelope(
          "composer.state.sync",
          {
            reason: type,
            composer: { ...composer },
            capabilities: {
              canInsert: state.grantedPermissions.has("input.insert"),
              canReplace: state.grantedPermissions.has("input.replace"),
              targetAvailable: true
            }
          },
          { replyTo: envelope.messageId }
        )
      );
      return;
    }
    case "runtime.message.send": {
      if (!ensurePermission("runtime.message.send", envelope.messageId)) {
        return;
      }
      const replyTo = envelope.messageId;
      const toKitId = safeText(payload?.toKitId);
      const channel = safeText(payload?.channel) || null;
      const data = payload?.data ?? null;
      if (!toKitId) {
        bridgeError({
          replyTo,
          code: "runtime_message_send_invalid_payload",
          message: "runtime.message.send requires a non-empty toKitId.",
          retryable: false,
          details: { toKitId: payload?.toKitId ?? null }
        });
        return;
      }

      const canReceive = state.grantedPermissions.has("runtime.message.receive");
      const delivered = toKitId === state.kitId && canReceive;

      postToKit(
        buildHostEnvelope(
          "runtime.message.send.ack",
          {
            ok: true,
            toKitId,
            channel,
            delivered
          },
          { replyTo }
        )
      );

      if (delivered) {
        postToKit(
          buildHostEnvelope("runtime.message", {
            fromKitId: state.kitId || "unknown-kit",
            fromSurface: state.surface || null,
            channel,
            data,
            sentAtEpochMs: Date.now()
          })
        );
      } else {
        const reason =
          toKitId !== state.kitId
            ? "target_not_attached"
            : !canReceive
              ? "permission_missing:runtime.message.receive"
              : "unknown";
        postToKit(
          buildHostEnvelope("host.state.update", {
            label: "runtime.message.send（模拟）",
            details: { toKitId, channel, delivered: false, reason }
          })
        );
      }
      return;
    }
    case "panel.state.update": {
      if (!ensurePermission("panel.state.write", envelope.messageId)) {
        return;
      }
      postToKit(buildHostEnvelope("panel.state.ack", { ok: true }, { replyTo: envelope.messageId }));
      return;
    }
    case "settings.open": {
      if (!ensurePermission("settings.open", envelope.messageId)) {
        return;
      }
      postToKit(
        buildHostEnvelope("host.state.update", {
          label: "settings.open（模拟）",
          details: { section: payload.section ?? null }
        })
      );
      return;
    }
    case "network.fetch": {
      if (!ensurePermission("network.fetch", envelope.messageId)) {
        return;
      }
      handleNetworkFetchRequest(envelope, payload).catch((error) => {
        console.error(error);
        bridgeError({
          replyTo: envelope.messageId,
          code: "network_fetch_unexpected_error",
          message: `network.fetch failed: ${String(error?.message || error)}`,
          retryable: true,
          details: {}
        });
      });
      return;
    }
    case "files.pick": {
      if (!ensurePermission("files.pick", envelope.messageId)) {
        return;
      }
      handleFilesPickRequest(envelope, payload).catch((error) => {
        console.error(error);
        bridgeError({
          replyTo: envelope.messageId,
          code: "files_pick_unexpected_error",
          message: `files.pick failed: ${String(error?.message || error)}`,
          retryable: true,
          details: {}
        });
      });
      return;
    }
    case "files.download": {
      if (!ensurePermission("files.download", envelope.messageId)) {
        return;
      }
      handleFilesDownloadRequest(envelope, payload).catch((error) => {
        console.error(error);
        bridgeError({
          replyTo: envelope.messageId,
          code: "files_download_unexpected_error",
          message: `files.download failed: ${String(error?.message || error)}`,
          retryable: true,
          details: {}
        });
      });
      return;
    }
    case "files.getUrl": {
      if (!ensurePermission("files.download", envelope.messageId)) {
        return;
      }
      handleFilesGetUrlRequest(envelope, payload);
      return;
    }
    case "tasks.sync.request": {
      handleTasksSyncRequest(envelope, payload);
      return;
    }
    case "task.cancel": {
      handleTaskCancelRequest(envelope, payload);
      return;
    }
    case "kits.sync.request": {
      if (!ensurePermission("kits.manage", envelope.messageId)) {
        return;
      }
      handleKitsSyncRequest(envelope, payload).catch((error) => {
        console.error(error);
        bridgeError({
          replyTo: envelope.messageId,
          code: "kits_sync_unexpected_error",
          message: `kits.sync failed: ${String(error?.message || error)}`,
          retryable: true,
          details: {}
        });
      });
      return;
    }
    case "kits.install": {
      if (!ensurePermission("kits.manage", envelope.messageId)) {
        return;
      }
      handleKitsInstallRequest(envelope, payload).catch((error) => {
        console.error(error);
        bridgeError({
          replyTo: envelope.messageId,
          code: "kits_install_unexpected_error",
          message: `kits.install failed: ${String(error?.message || error)}`,
          retryable: true,
          details: {}
        });
      });
      return;
    }
    case "kits.uninstall": {
      if (!ensurePermission("kits.manage", envelope.messageId)) {
        return;
      }
      handleKitsUninstallRequest(envelope, payload).catch((error) => {
        console.error(error);
        bridgeError({
          replyTo: envelope.messageId,
          code: "kits_uninstall_unexpected_error",
          message: `kits.uninstall failed: ${String(error?.message || error)}`,
          retryable: true,
          details: {}
        });
      });
      return;
    }
    case "kits.settings.update": {
      if (!ensurePermission("kits.manage", envelope.messageId)) {
        return;
      }
      handleKitsSettingsUpdateRequest(envelope, payload).catch((error) => {
        console.error(error);
        bridgeError({
          replyTo: envelope.messageId,
          code: "kits_settings_update_unexpected_error",
          message: `kits.settings.update failed: ${String(error?.message || error)}`,
          retryable: true,
          details: {}
        });
      });
      return;
    }
    case "catalog.sources.get": {
      if (!ensurePermission("kits.manage", envelope.messageId)) {
        return;
      }
      handleCatalogSourcesGetRequest(envelope, payload).catch((error) => {
        console.error(error);
        bridgeError({
          replyTo: envelope.messageId,
          code: "catalog_sources_get_unexpected_error",
          message: `catalog.sources.get failed: ${String(error?.message || error)}`,
          retryable: true,
          details: {}
        });
      });
      return;
    }
    case "catalog.sources.set": {
      if (!ensurePermission("kits.manage", envelope.messageId)) {
        return;
      }
      handleCatalogSourcesSetRequest(envelope, payload).catch((error) => {
        console.error(error);
        bridgeError({
          replyTo: envelope.messageId,
          code: "catalog_sources_set_unexpected_error",
          message: `catalog.sources.set failed: ${String(error?.message || error)}`,
          retryable: true,
          details: {}
        });
      });
      return;
    }
    case "catalog.refresh": {
      if (!ensurePermission("kits.manage", envelope.messageId)) {
        return;
      }
      handleCatalogRefreshRequest(envelope, payload).catch((error) => {
        console.error(error);
        bridgeError({
          replyTo: envelope.messageId,
          code: "catalog_refresh_unexpected_error",
          message: `catalog.refresh failed: ${String(error?.message || error)}`,
          retryable: true,
          details: {}
        });
      });
      return;
    }
    case "ai.request": {
      if (!ensurePermission("ai.request", envelope.messageId)) {
        return;
      }
      void handleAiRequestEnvelope(envelope);
      return;
    }
    case "ai.agent.list": {
      if (!ensurePermission("ai.agent.list", envelope.messageId)) {
        return;
      }
      postToKit(buildHostEnvelope("ai.agent.list.result", { agents: [] }, { replyTo: envelope.messageId }));
      return;
    }
    case "ai.agent.run": {
      if (!ensurePermission("ai.agent.run", envelope.messageId)) {
        return;
      }
      postToKit(
        buildHostEnvelope(
          "ai.agent.run.result",
          {
            status: "completed",
            output: { type: "text", text: "(kitstudio demo agent)" }
          },
          { replyTo: envelope.messageId }
        )
      );
      return;
    }
    default: {
      // Ignore unknown message types in Phase 0.
      return;
    }
  }
}

function openKit(kitId) {
  if (!kitId) {
    return;
  }

  persistLastKitPreference(kitId);
  if (elements.kitSelect && elements.kitSelect.value !== kitId) {
    elements.kitSelect.value = kitId;
  }

  const options = arguments.length > 1 && arguments[1] && typeof arguments[1] === "object" ? arguments[1] : {};
  const resetPermissions = options.resetPermissions !== false;
  const resetStorage = options.resetStorage !== false;
  const resetLog = options.resetLog !== false;
  const resetSeed = options.resetSeed !== false;
  const preserveStorageScope = options.preserveStorageScope === true;

  state.channelId = `${kitId}-${Date.now()}`;
  state.kitId = kitId;
  state.surface = null;
  state.sessionId = null;

  if (elements.remoteChannelInput && !safeText(elements.remoteChannelInput.value) && state.remoteAttach.connected !== true) {
    elements.remoteChannelInput.value = state.channelId;
    state.remoteAttach.channelId = state.channelId;
    updateRemoteAttachUi();
  }

  const observer = state.observe?.bestEffort;
  if (observer) {
    observer.enabled = false;
    observer.lastSentAtEpochMs = 0;
    if (observer.scheduledHandle) {
      window.clearTimeout(observer.scheduledHandle);
      observer.scheduledHandle = null;
    }
  }
  Object.assign(state.composer, {
    open: false,
    focused: false,
    composerId: null,
    text: "",
    selectionStart: 0,
    selectionEnd: 0
  });
  Object.assign(state.hostInput, {
    focused: false,
    valueLength: typeof elements.targetInput?.value === "string" ? elements.targetInput.value.length : 0,
    selectionStart: 0,
    selectionEnd: 0,
    lastEvent: "session.reset",
    lastEventAtEpochMs: Date.now(),
    lastDetails: null
  });

  if (state.intercept) {
    state.intercept.registered = false;
    const pending = state.intercept.pendingByMessageId && typeof state.intercept.pendingByMessageId === "object"
      ? state.intercept.pendingByMessageId
      : {};
    Object.values(pending).forEach((entry) => {
      if (entry && entry.timeoutHandle) {
        try {
          window.clearTimeout(entry.timeoutHandle);
        } catch {
          // ignore
        }
      }
    });
    state.intercept.pendingByMessageId = {};
  }

  if (resetPermissions) {
    state.requestedPermissions = [];
    state.grantedPermissions = new Set();

    loadRuntimePermissionsFromManifest(kitId).then((perms) => {
      if (state.kitId !== kitId || !Array.isArray(perms) || perms.length === 0) {
        return;
      }
      state.requestedPermissions = perms.slice();
      if (state.grantedPermissions.size === 0) {
        perms.forEach((p) => state.grantedPermissions.add(p));
      }
      updatePermissionsUi();
    });
  }
  if (preserveStorageScope) {
    ensureStorageScope(getActiveStorageScopeKey());
    if (resetStorage) {
      state.storageScopes.byKey[getActiveStorageScopeKey()] = {};
    }
  } else {
    const scopeKey = kitStorageScopeKey(kitId);
    state.storageScopes.activeKey = scopeKey;
    ensureStorageScope(scopeKey);
    if (resetStorage) {
      state.storageScopes.byKey[scopeKey] = {};
    }
  }
  if (resetSeed) {
    state.seed = 0;
  }

  setStatus();
  updatePermissionsUi();
  renderHostInputLab();
  renderWorkspaceSummary();
  renderStorageScopeOptions();
  renderStoragePanel({ preserveSelection: false });
  if (resetLog) {
    clearLog();
  } else {
    renderLogList();
  }

  const url = `/function-kits/${encodeURIComponent(kitId)}/ui/app/index.html?__kitstudio=1&__kitstudioChannel=${encodeURIComponent(
    state.channelId
  )}`;
  elements.kitFrame.src = url;
  elements.frameUrl.textContent = url;
}

async function bootstrap() {
  initThemeControls();
  initRunnerPresetControls();
  initRunnerScaleControls();
  initKeyboardMockControls();
  initRemoteAttachControls();
  initPackagesControls();
  initAiMockControls();
  void refreshKitPackages();
  void refreshHealthMeta();

  setStatus();
  setActivePanel(state.activePanel);
  setLeftPaneGroup(getLeftPaneGroupPreference() || state.leftPaneGroup, { scrollToTop: false });
  elements.contextEditor.value = prettyJson(state.context);
  renderHostInputLab();
  renderWorkspaceSummary();
  elements.fixtureModeCheckbox.disabled = true;
  elements.fixtureModeCheckbox.checked = false;
  elements.fixtureModeCheckbox.addEventListener("change", () => {
    state.fixture.enabled = Boolean(elements.fixtureModeCheckbox.checked) && state.fixture.loaded;
  });

  elements.tabs.forEach((tab) => {
    tab.addEventListener("click", () => setActivePanel(tab.dataset.panel));
  });

  elements.hostToolsToggleButton?.addEventListener("click", () => {
    const expanded = state.toolPanelsExpanded === true || isToolPanel(state.activePanel);
    if (expanded) {
      state.toolPanelsExpanded = false;
      if (isToolPanel(state.activePanel)) {
        setActivePanel("inspector");
        return;
      }
      renderToolPanelsUi();
      return;
    }
    state.toolPanelsExpanded = true;
    renderToolPanelsUi();
  });

  elements.leftGroupTabs.forEach((tab) => {
    tab.addEventListener("click", () => setLeftPaneGroup(tab.dataset.leftGroup));
  });

  elements.openKitButton.addEventListener("click", () => openKit(elements.kitSelect.value));
  elements.reloadKitButton.addEventListener("click", () => openKit(state.kitId || elements.kitSelect.value));
  elements.clearLogButton.addEventListener("click", clearLog);

  elements.exportSessionButton.addEventListener("click", () => void exportSession());
  elements.importSessionButton.addEventListener("click", () => elements.importSessionFile.click());
  elements.importSessionFile.addEventListener("change", async () => {
    const file = elements.importSessionFile.files && elements.importSessionFile.files[0];
    elements.importSessionFile.value = "";
    if (!file) {
      return;
    }
    try {
      await importSessionFromFile(file);
    } catch (error) {
      console.error(error);
      alert(`导入失败：${String(error?.message || error)}`);
    }
  });

  elements.exportWorkspaceButton?.addEventListener("click", () => void exportWorkspace());
  elements.importWorkspaceButton?.addEventListener("click", () => elements.importWorkspaceFile?.click());
  elements.importWorkspaceFile?.addEventListener("change", async () => {
    const file = elements.importWorkspaceFile.files && elements.importWorkspaceFile.files[0];
    elements.importWorkspaceFile.value = "";
    if (!file) {
      return;
    }
    try {
      await importWorkspaceFromFile(file);
    } catch (error) {
      console.error(error);
      alert(`导入失败：${String(error?.message || error)}`);
    }
  });

  elements.logFilterInput.addEventListener("input", () => {
    state.inspector.query = elements.logFilterInput.value || "";
    renderLogList();
  });
  elements.showUiToHostCheckbox.addEventListener("change", () => {
    state.inspector.showUiToHost = Boolean(elements.showUiToHostCheckbox.checked);
    renderLogList();
  });
  elements.showHostToUiCheckbox.addEventListener("change", () => {
    state.inspector.showHostToUi = Boolean(elements.showHostToUiCheckbox.checked);
    renderLogList();
  });
  elements.onlyErrorsCheckbox.addEventListener("change", () => {
    state.inspector.onlyErrors = Boolean(elements.onlyErrorsCheckbox.checked);
    renderLogList();
  });
  elements.threadByReplyToCheckbox.addEventListener("change", () => {
    state.inspector.threaded = Boolean(elements.threadByReplyToCheckbox.checked);
    renderLogList();
  });

  elements.grantAllButton.addEventListener("click", () => {
    state.requestedPermissions.forEach((p) => state.grantedPermissions.add(p));
    updatePermissionsUi();
  });
  elements.revokeAllButton.addEventListener("click", () => {
    state.grantedPermissions.clear();
    updatePermissionsUi();
  });
  elements.syncPermissionsButton.addEventListener("click", syncPermissions);

  elements.syncContextButton.addEventListener("click", () => {
    const next = safeJsonParse(elements.contextEditor.value, null);
    if (next && typeof next === "object") {
      state.context = next;
      syncContext(null);
    }
  });
  elements.resetContextButton.addEventListener("click", () => {
    state.context = defaultContext();
    elements.contextEditor.value = prettyJson(state.context);
    syncContext(null);
  });

  elements.clearTargetInputButton?.addEventListener("click", () => {
    elements.targetInput.value = "";
    try {
      elements.targetInput.selectionStart = 0;
      elements.targetInput.selectionEnd = 0;
    } catch {
      // ignore
    }
    updateHostInputState("targetInput.clear", { emitToKit: true, details: { reason: "manual" } });
    scheduleBestEffortContextSync("targetInput.clear");
  });
  elements.targetInput.addEventListener("focus", () => {
    updateHostInputState("targetInput.focus", { emitToKit: true });
  });
  elements.targetInput.addEventListener("blur", () => {
    updateHostInputState("targetInput.blur", { emitToKit: true });
  });
  elements.targetInput.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") {
      return;
    }
    const shouldTriggerImeIntent =
      !event.shiftKey &&
      !event.ctrlKey &&
      !event.altKey &&
      !event.metaKey &&
      state.grantedPermissions.has("send.intercept.ime_action") &&
      state.intercept?.registered === true;
    if (shouldTriggerImeIntent) {
      event.preventDefault();
      updateHostInputState("targetInput.enter", { emitToKit: true, details: { autoImeIntent: true } });
      simulateImeActionIntent();
      return;
    }
    updateHostInputState("targetInput.enter", { emitToKit: true, details: { autoImeIntent: false } });
  });
  elements.targetInput.addEventListener("input", (event) => {
    updateHostInputState("targetInput.input", {
      emitToKit: true,
      details: {
        inputType: safeText(event?.inputType) || null,
        dataLength: typeof event?.data === "string" ? event.data.length : 0,
        isComposing: event?.isComposing === true
      }
    });
    scheduleBestEffortContextSync("targetInput.input");
  });
  elements.targetInput.addEventListener("mouseup", () => {
    updateHostInputState("targetInput.mouseup");
    scheduleBestEffortContextSync("targetInput.mouseup");
  });
  elements.targetInput.addEventListener("select", () => {
    updateHostInputState("targetInput.select", { emitToKit: true });
    scheduleBestEffortContextSync("targetInput.select");
  });

  elements.simulateBindingInvokeButton?.addEventListener("click", simulateBindingInvoke);
  elements.simulateImeIntentButton?.addEventListener("click", simulateImeActionIntent);

  renderStorageScopeOptions();
  renderStoragePanel({ preserveSelection: false });
  elements.storageScopeSelect.addEventListener("change", () => {
    setActiveStorageScope(elements.storageScopeSelect.value, { preserveSelection: false });
  });
  elements.storageFilterInput.addEventListener("input", () => {
    state.storageUi.keyQuery = elements.storageFilterInput.value || "";
    renderStoragePanel();
  });
  elements.storagePushSyncButton.addEventListener("click", () => pushStorageSyncToKit());
  elements.storageCreateKeyButton.addEventListener("click", () => createStorageKeyFromInput());
  elements.storageNewKeyInput.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") {
      return;
    }
    event.preventDefault();
    createStorageKeyFromInput();
  });
  elements.storageDeleteKeyButton.addEventListener("click", () => deleteSelectedStorageKey());
  elements.storageValueEditor.addEventListener("input", () => {
    state.storageUi.editorDirty = true;
    updateStorageEditorButtons();
  });
  elements.storageSaveValueButton.addEventListener("click", () => saveSelectedStorageValue());
  elements.storageResetValueButton.addEventListener("click", () => resetSelectedStorageValue());

  renderNetworkPanel();
  elements.networkClearButton.addEventListener("click", () => {
    state.network.records = [];
    state.network.selectedId = null;
    elements.networkDetails.textContent = "{}";
    renderNetworkPanel();
  });

  renderFilesPanel();
  elements.filesRefreshButton.addEventListener("click", () => {
    refreshFilesFromServer().catch((error) => {
      console.error(error);
      alert(`刷新失败：${String(error?.message || error)}`);
    });
  });
  elements.filesUploadButton.addEventListener("click", async () => {
    try {
      elements.hostFilesInput.value = "";
      elements.hostFilesInput.multiple = true;
      elements.hostFilesInput.accept = "";
      const files = await new Promise((resolve) => {
        elements.hostFilesInput.addEventListener(
          "change",
          () => resolve(elements.hostFilesInput.files ? [...elements.hostFilesInput.files] : []),
          { once: true }
        );
        elements.hostFilesInput.click();
      });
      for (const file of files) {
        await uploadFileToFilestore(file);
      }
      await refreshFilesFromServer();
    } catch (error) {
      console.error(error);
      alert(`上传失败：${String(error?.message || error)}`);
    }
  });

  renderTasksPanel();
  elements.tasksSyncButton.addEventListener("click", () => {
    postToKit(buildHostEnvelope("tasks.sync", buildTasksSyncPayload()));
  });
  elements.tasksClearButton.addEventListener("click", () => {
    state.tasks.byId = {};
    state.tasks.runningIds = [];
    state.tasks.historyIds = [];
    state.tasks.selectedId = null;
    elements.tasksDetails.textContent = "{}";
    renderTasksPanel();
  });

  renderToolPanelsUi();

  window.addEventListener("message", (event) => {
    if (!event || event.origin !== window.location.origin) {
      return;
    }
    const data = event && event.data;
    if (!data || data.channelId !== state.channelId) {
      return;
    }
    if (event.source && elements.kitFrame?.contentWindow && event.source !== elements.kitFrame.contentWindow) {
      return;
    }
    const envelope = data[WRAPPER_KEY];
    if (!envelope) {
      return;
    }
    handleUiEnvelope(envelope);
  });

  const resp = await fetch("/api/kits");
  const data = await resp.json();
  const kits = Array.isArray(data.kits) ? data.kits : [];
  state.availableKits = kits;
  initStoreKitSimState(kits);
  elements.kitSelect.textContent = "";
  kits.forEach((kitId) => {
    const option = document.createElement("option");
    option.value = kitId;
    option.textContent = kitId;
    elements.kitSelect.appendChild(option);
  });
  if (kits.length) {
    const stored = getLastKitPreference();
    const preferred = stored && kits.includes(stored) ? stored : kits.includes("chat-auto-reply") ? "chat-auto-reply" : kits[0];
    elements.kitSelect.value = preferred;
    openKit(elements.kitSelect.value);
  }

  // Load the canonical bridge schema (optional; used for type enum + strict validation hints).
  try {
    const resp = await fetch("/function-kits/host-bridge/message-envelope.schema.json", { cache: "no-store" });
    if (resp.ok) {
      const schema = await resp.json();
      const props = schema && typeof schema === "object" ? schema.properties : null;
      const typeEnum = props?.type?.enum;
      const surfaceEnum = props?.surface?.enum;
      const sourceEnum = props?.source?.enum;
      const targetEnum = props?.target?.enum;
      const versionConst = props?.version?.const;

      if (typeof versionConst === "string") {
        state.bridgeSchema.versionConst = versionConst;
      }
      if (Array.isArray(surfaceEnum) && surfaceEnum.every((item) => typeof item === "string")) {
        state.bridgeSchema.surfaceEnum = surfaceEnum;
      }
      if (Array.isArray(sourceEnum) && sourceEnum.every((item) => typeof item === "string")) {
        state.bridgeSchema.sourceEnum = sourceEnum;
      }
      if (Array.isArray(targetEnum) && targetEnum.every((item) => typeof item === "string")) {
        state.bridgeSchema.targetEnum = targetEnum;
      }
      if (Array.isArray(typeEnum) && typeEnum.every((item) => typeof item === "string")) {
        state.bridgeSchema.typeEnum = typeEnum;
      }
      state.bridgeSchema.loaded = true;
    }
  } catch (error) {
    state.bridgeSchema.loaded = false;
    console.warn("[kit-studio] failed to load bridge schema", error);
  }

  refreshFilesFromServer().catch(() => {});
}

bootstrap().catch((error) => {
  console.error(error);
});
