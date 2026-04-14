# KitStudio Architecture

> 编码：UTF-8  
> 当前范围：Phase 1（Web Runner + Host Simulator + DevTools Panels + 可回放）

## 分层

- Runner：加载 kit 的浏览器式 UI（iframe / 未来 Electron）
- Host Simulator：在 DevTools 侧实现 Host Bridge 的最小宿主能力
- DevTools Panels：Inspector / Storage / Network / Files / Tasks

## 当前原型的关键做法

1) 本地 server 同时挂载：
   - `/function-kits/*` → `TODO/function-kits/*`
   - `/function-kit-runtime-sdk/*` → `TODO/function-kit-runtime-sdk/*`
2) DevTools 通过 iframe 打开：`/function-kits/<kitId>/ui/app/index.html?__kitstudio=1&__kitstudioChannel=<id>`
3) server 对 kit HTML 注入 `FunctionKitHost`（仅当 `__kitstudio=1`）：
   - `FunctionKitHost.postMessage(envelope)` → `parent.postMessage(...)`
   - host→ui：parent 用 `postMessage` 回传 envelope，注入脚本通过 Runtime SDK 的 `__FUNCTION_KIT_HOST_BRIDGE__.dispatchEnvelope` 派发

## 已实现的 Host Bridge 覆盖

- `bridge.ready` → `bridge.ready.ack`
- `context.request` → `context.sync`
- `storage.get/set` → `storage.sync`
- `candidates.regenerate` → `candidates.render`（本地 demo）
- `candidate.insert/replace` → 写入“目标输入框” + `host.state.update`
- `ai.request` → `ai.response`（本地 demo）
  - `response.type = "json"`：返回 `output.type = "json"`，结构为 `{ candidates }`（用于候选/结构化验证）
  - `response.type = "text"`：返回 `output.type = "text"`（用于正文类预览）
    - 会优先从 `messages` / `prompt` 里提取 `原文：...` 等提示后的正文，避免把“指令+原文”整段回传给 kit。
    - 当 `task.title/systemPrompt/prompt` 包含“纠错/最小必要/校对”等关键词时，返回更保守的 minimal-edit demo（避免被纠错类 kit 的边界守卫判定为改写）。
  - DevTools `AI` 面板支持 `demo / replay / real`：
    - `demo`：继续使用本地 demo 生成。
    - `replay`：按显式 match 命中本地 replay record。当前 match 至少包含 `kitId + requestType + taskTitle + responseType + route.kind + contentSignature`，并在 UI 中可见。
    - `real`：通过本地 `POST /api/ai/request` 调用最小 `openai-compatible` provider；请求完成后可保存为 replay record，并可继续编辑 `output.text / output.json`、名称、备注、启用状态。
  - 该能力只接管 `ai.request`，不接管普通 `network.fetch/files/tasks/...` 请求。
- `ai.agent.list/run` → `ai.agent.list.result` / `ai.agent.run.result`（本地 stub）
- `panel.state.update` → `panel.state.ack`
- `network.fetch` → `network.fetch.result`（Node 代理）
- `files.pick` → `files.pick.result`（桌面文件选择 + FileStore）
- `tasks.sync.request` → `tasks.sync`
- `task.cancel` → `task.cancel.ack`
- `task.update`：宿主侧任务进度推送（用于 `network.fetch`）
- `permission.denied` / `bridge.error`：权限与错误（用于自动化断言与 UI 恢复）

## Server APIs（本地代理）

- `GET /api/kits`：列出可用 kits 与挂载路径
- `POST /api/ai/request`：执行真实 `ai.request`（当前支持最小 `openai-compatible` provider）
- `POST /api/network/fetch`：执行 `network.fetch`（绕过浏览器 CORS，返回 `network.fetch.result` payload）
- `GET /api/files`：列出 FileStore 条目
- `POST /api/files`：上传文件到 FileStore（用于 `files.pick`/`bodyRef`）
- `GET /api/files/:fileId`：下载文件
- `DELETE /api/files/:fileId`：删除文件

FileStore 默认落盘在：`TODO/ime-research/repos/kit-studio/.kitstudio-data/filestore/`（已在 `.gitignore` 忽略）。

## 可回放（Fixture）

- 会话可导出/导入（context/permissions/storage/envelopes）
- 导入后可开启 Fixture 模式：用历史 host→ui 记录作为模板响应，并按 `messageId/replyTo` 重建 request→response 队列，驱动 UI 的 pending requests
- `Fixture` 继续用于“整段会话回放”；当请求类型为 `ai.request` 时，显式让位给 `AI` 面板，避免会话回放和 AI request replay 抢同一条请求的控制权

## 下一步（Phase 2）

- Runner 升级 Electron（更接近“微信开发者工具”形态）
- Remote Attach：Android/Windows 宿主把 envelopes 推到 KitStudio（WebSocket/HTTP）
- 安全模型：allowlist + 禁止远程导航/下载/弹窗/权限请求
