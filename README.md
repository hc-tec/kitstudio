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

## UI（shadcn/ui + 主题）

- UI 使用 shadcn/ui 风格（Tailwind + CSS variables tokens），并支持 Light / Dark / System 主题切换（右上角「主题」）。
- 若你要改 UI 样式：先执行 `npm install`，然后执行 `npm run css:watch`（或 `npm run css:build`）。

## IME 视角（手机预览）

- 中间 Runner 右上角「视角」支持 IME 面板/Inline 的固定 viewport（更贴近“输入法功能件”的真实尺寸）。
- 默认 IME 视角会显示“假手机屏幕”（bezel + status bar + app placeholder），并将 IME 面板锚定在屏幕底部；`桌面自适应` 会自动还原为全尺寸。

## Host Events（宿主主动推送）

- 左侧 `Host Events` 支持模拟：
  - `binding.invoke`（用于 `bridge-debugger` 验收绑定触发链路）
  - `send.intercept.ime_action.intent`（用于拦截器/策略调试）

## 端到端测试（agent-browser / vercel-labs）

```powershell
cd TODO/ime-research/repos/kit-studio
powershell -ExecutionPolicy Bypass -File .\scripts\e2e.ps1
```

可视化（有头浏览器，便于调试）：

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\e2e.ps1 -Headed
```

说明：

- 本脚本按 `vercel-labs/agent-browser` README 的 CLI 工作流跑 E2E（`open/wait/select/click/upload/get/eval`）。
- 为避免 Windows PowerShell 捕获输出导致 agent-browser daemon 首次启动卡住，脚本内部通过 `cmd.exe` 重定向输出文件来读取 `--json` 结果（详见 `e2e/logs/`，已忽略）。
- kit UI 在同源 iframe 内，脚本用 `eval -b` 操作 iframe 内的 DOM，避免 `frame` 在该环境下偶发不稳定。
- 若机器上已有 Chrome/Edge，会自动使用；否则可先执行：`npx --yes agent-browser install`
- 当前覆盖：
  - `file-upload-lab`：`files.pick` + `network.fetch(bodyRef)`
  - `bridge-debugger`：模拟 `binding.invoke`
  - `ime-hooks`：`input.observe.best_effort` + `send.intercept.ime_action`（含 intent→result→宿主落地）
- 截图输出：`e2e/screenshots/kitstudio-e2e*.png`（包含 `kitstudio-e2e-99-annotated.png` 的可视化标注截图）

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
