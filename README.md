# KitStudio

> 编码：UTF-8  
> 目标：一个类似“微信开发者工具”的 Function Kit / IME 调试器。  
> 当前状态：Phase 1（Web Runner + Host Simulator + DevTools Panels + 可回放）。

## 快速开始

```powershell
cd TODO/ime-research/repos/kit-studio
powershell -ExecutionPolicy Bypass -File .\scripts\dev.ps1
```

打开：

- `http://127.0.0.1:39001/`

## 默认挂载

`kitstudio.config.json` 默认挂载当前 workspace 的：

- `TODO/function-kits`（浏览器式 kit UI）
- `TODO/function-kit-runtime-sdk`（浏览器 bundle）

## 文档

- `docs/ARCHITECTURE.md`
- `TODO.md`
- `PROGRESS.md`

## 本地数据

KitStudio 的 FileStore 会把上传文件落盘到：

- `.kitstudio-data/`（已在 `.gitignore` 忽略）
