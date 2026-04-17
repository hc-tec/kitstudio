const { contextBridge, ipcRenderer } = require("electron");

function safeClone(value) {
  if (value === null || value === undefined) {
    return value;
  }
  try {
    return JSON.parse(JSON.stringify(value));
  } catch {
    return null;
  }
}

contextBridge.exposeInMainWorld("__kitstudioElectron__", {
  saveJson: async ({ suggestedName, data } = {}) => {
    const name = typeof suggestedName === "string" ? suggestedName : "kitstudio.json";
    const cloned = safeClone(data);
    return await ipcRenderer.invoke("kitstudio:saveJson", {
      suggestedName: name,
      data: cloned
    });
  },
  saveUrl: async ({ suggestedName, url } = {}) => {
    const name = typeof suggestedName === "string" ? suggestedName : "function-kit.zip";
    const targetUrl = typeof url === "string" ? url : "";
    return await ipcRenderer.invoke("kitstudio:saveUrl", {
      suggestedName: name,
      url: targetUrl
    });
  }
});
