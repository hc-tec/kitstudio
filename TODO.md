# KitStudio TODO

> 编码：UTF-8  
> 创建时间：2026-03-30T00:00:00+08:00  
> 更新时间：2026-04-14T16:45:00+08:00

## Phase 0（已落地：能跑 + 能抓包 + 能模拟宿主）

- [x] 初始化独立 git 仓库（不与主工程耦合）
- [x] 本地 server 挂载 `function-kits/` 与 `function-kit-runtime-sdk/`
- [x] Runner：iframe 加载 kit 的 `ui/app/index.html`
- [x] 对 kit HTML 做桥接注入（`FunctionKitHost.postMessage` → `parent.postMessage`）
- [x] Host Simulator（最小集）：
  - [x] `bridge.ready` → `bridge.ready.ack`
  - [x] `permissions.sync`（授予/撤销权限）
  - [x] `context.request` → `context.sync`
  - [x] `storage.get/set` → `storage.sync`
  - [x] `candidates.regenerate` → `candidates.render`（本地 demo）
  - [x] `candidate.insert/replace` → 写回“目标输入框” + `host.state.update`
  - [x] `ai.request` → `ai.response`（本地 demo）
  - [x] `panel.state.update` → `panel.state.ack`
- [x] Bridge Inspector：展示 UI↔Host envelopes（时间线 + 详情）

## Phase 1（可复现 + 可回放）

- [x] Envelope schema 校验与错误提示（基于 `message-envelope.schema.json`）
- [x] Session export/import：
  - [x] 导出 `context/permissions/storage/envelopes`
  - [x] 导入（恢复 context/permissions/storage/log 并打开对应 kit）
  - [x] Fixture 模式（用导入会话的 host→ui payload 作为模板响应）
  - [x] 回放（按导入会话的 `messageId/replyTo` 重建 request→response 队列，驱动 UI pending requests）
- [x] Bridge Inspector 增强：
  - [x] type 过滤 / 关键字搜索 / 方向过滤 / 仅错误
  - [x] request/response 线程化折叠（按 `replyTo` 关联）
- [x] Storage 面板（可视化编辑 + 作用域隔离：`kit:<kitId>` / `global`）
- [x] Network/Files 的可控实现：
  - [x] `network.fetch`：Node 代理 + 记录面板 + tasks
  - [x] `files.pick`：桌面文件选择 + FileStore（`bodyRef.fileId`）
- [x] Tasks 面板：
  - [x] `task.update` / `tasks.sync` / `task.cancel` 可视化 + 可取消 `network.fetch`
- [x] AI 面板（AI request 级别控制，而不是全局网络劫持）：
  - [x] `demo / replay / real` 三种模式
  - [x] 只接管 `ai.request`，普通 `network.fetch/files/...` 继续走原链路
  - [x] 录制最近一次 `ai.request -> ai.response`
  - [x] 录制结果支持编辑 / 导入 / 导出 / 工作区持久化
  - [x] `replay` 按显式 match 命中，不依赖“第几个请求”，并发时不靠队列猜测
  - [x] `real` 通过本地 `POST /api/ai/request` 调用最小 `openai-compatible` provider，而不是继续依赖 Remote Attach 占位
  - [x] replay record 支持编辑 `output.text/output.json`、名称、备注、启用状态，并保留 provider request/response 以便回放和排查
- [x] 端到端测试（agent-browser）：基于 `vercel-labs/agent-browser` 覆盖核心 UI/功能的“视觉 E2E”（脚本：`scripts/e2e.ps1`）
  - `file-upload-lab`：`settings.open` / `storage.get/set` / `files.pick` / `network.fetch bodyRef`（`/api/e2e/echo`）
  - `task.cancel`：慢 `network.fetch`（`/api/e2e/delay`）→ canceled（kit 内「取消任务」按钮触发）
  - DevTools Panels：Inspector/Storage/Network/Files/Tasks
  - Topbar：导出/导入会话、导出工作区、Reload Kit
- [x] AI real smoke（agent-browser，可选）：`scripts/e2e.ps1 -AiRealOnly` / `scripts/e2e.ps1 -IncludeAiReal` / `scripts/e2e-ai-real.ps1`
  - 通过 env 或参数传入 `KITSTUDIO_E2E_AI_BASE_URL / KITSTUDIO_E2E_AI_API_KEY / KITSTUDIO_E2E_AI_MODEL`
  - 覆盖 `runtime-lab` 的 `real -> 保存为 Replay -> replay hit`
- [x] E2E 扩展：覆盖 `bridge-debugger` 的 `binding.invoke` 与 `ime-hooks` 的 observe/intercept，并产出多张截图（含 `--annotate`）
- [x] Runner 视角预设：IME 面板/Inline + 桌面自适应（用于“输入法功能件”尺度验收）
- [x] Runner 设备预览：中间增加“假手机屏幕”，并把 IME 面板 viewport 锚定到屏幕底部（更贴近真实宿主）
- [x] Runner 预览控制：缩放（持久化）+ 键盘 mock（可选高度，持久化），用于更真实的 IME 比例验收
- [x] Host Simulator 同步 Runtime SDK：
  - [x] `context.request` → `context.sync` 附带 `request.reason/trigger`（兼容 ime-hooks 的 meta 展示）
  - [x] `input.observe.best_effort.*`：启用后对 Target Input 变更做节流 `context.sync` 推送（best-effort）
  - [x] `composer.*` → `composer.state.sync`（保持 editable/composer 链路可用）
  - [x] 宿主主动事件：提供按钮模拟 `binding.invoke` 与 `send.intercept.ime_action.intent`（用于 bridge-debugger/拦截器调试）
- [x] Host Input / DevTools UX 收敛：
  - [x] 顶栏把低频“导入/导出/清空日志”收进工作区工具菜单，减少首屏噪音
  - [x] 左侧重组为 `Workspace` + `Host Input Lab` + 折叠的高级区（Permissions / Context / Packages / Remote Attach）
  - [x] DevTools 顶部只保留核心入口（`Inspector / Storage / AI`）；低频的 `Network / Files / Tasks` 下沉为按需展开的 `Host Tools`
  - [x] `targetInput` 变成可观测宿主输入：focus/blur/input/select/Enter 都会更新状态，并把关键事件作为 `host.state.update` 打到 Inspector
  - [x] `composer` 状态、observe/intercept 开关、网络能力在首屏做摘要，不再要求开发者翻日志猜当前宿主状态
  - 涉及文件：`web/index.html`、`web/app.js`、`web/styles.src.css`、`web/styles.css`、`PROGRESS.md`
- [x] 视觉 E2E 回归（agent-browser）恢复通过：
  - [x] 修复 `kitstudio.config.json` 默认挂载路径（改为 `../../../function-kits` 与 `../../../function-kit-runtime-sdk`），解决 Runner 报 `ENOENT`、Packages 为空、E2E 假失败
  - [x] `scripts/e2e.ps1` 同步新 UI：自动展开 `Packages / Context / Remote Attach` 折叠区，并在点击顶栏导入/导出前自动展开“工作区工具”
  - [x] `scripts/e2e.ps1` 第二轮补强：新增 `Get-HostInputLabProbe`，对 `Host Input Lab` 的 `targetInput / observe / intercept / hint / capability pills` 做可视断言
  - [x] 重新执行 `powershell -ExecutionPolicy Bypass -File .\scripts\e2e.ps1`，完整通过并产出截图
  - 关键产物：`e2e/screenshots/kitstudio-e2e-99-annotated.png`、`e2e/screenshots/kitstudio-e2e-04a-host-input-observe.png`、`e2e/screenshots/kitstudio-e2e-04-ime-hooks-observe.png`、`e2e/screenshots/kitstudio-e2e-05a-host-input-intercept.png`、`e2e/screenshots/kitstudio-e2e-05-ime-hooks-intercept.png`
  - 涉及文件：`kitstudio.config.json`、`scripts/e2e.ps1`、`README.md`
- [x] Host Simulator：支持“下载中心/商店 UI 做成 Store Kit”的特权管理接口（用于开发/回放）
  - 需求文档：`../../../function-kits/store/DOWNLOAD_CENTER_AS_KIT.md`
  - [x] `kits.sync.request` / `kits.sync`（已安装/内置 kits 列表 + enabled/pinned/permissions 摘要）
  - [x] `kits.install`（from url/fileId/catalog）→ task + 进度模拟 + 安装完成后触发 `kits.sync`
  - [x] `kits.uninstall` / `kits.settings.update`（enabled/pinned/permissionOverrides）
  - [x] `catalog.*`（sources/get/set/refresh/sync）：用于模拟多目录源与错误态
  - [x] `files.download` + `files.getUrl`：把远程图标/截图下载到 FileStore 并给 kit 返回“可在 iframe 内加载的本地 URL”（对齐 Android WebView 的“禁止外网资源加载”模型）
- [ ] Local-first 收敛（当前主路线）：
  - [x] 路线声明：`Remote Attach` 降级为实验能力，不再占据当前主流程优先级
  - [x] UI 降权：左侧 `Remote Attach` 明确标记 `Experimental`，`Workspace` 概览同步降权
  - [x] 缺口清单：新增 `LOCAL_FIRST_GAPS.md`
  - [x] Host Input Lab 补强：新增动态状态条、`Host snapshot`、更直白的 `Input / Observe / Enter / Composer` 摘要
  - [x] `agent-browser` 补强：新增 selection 与 `Shift+Enter` 的视觉断言与截图
  - [x] 首屏再减噪一轮：按 `Mission Control / Stage / Signals` 重排首屏，`Packages` 改成 `Ship ZIP` 主路径，`Remote Attach` 明确退到 off-path 实验区，输入实验区与提示文案改成更短的 action-first 表达
  - [ ] 本地高频链路补强：输入 / 网络 / 文件 / 安装分别补更直白的空态、错态和回执
  - [ ] `agent-browser` 继续扩展：优先覆盖 local-first 主路径，而不是远程调试路径
  - 关键产物：`e2e/screenshots/kitstudio-e2e-04b-host-input-selection.png`、`e2e/screenshots/kitstudio-e2e-05b-host-input-shift-enter.png`
  - 涉及文件：`LOCAL_FIRST_GAPS.md`、`web/index.html`、`web/app.js`、`web/styles.src.css`、`scripts/e2e.ps1`、`README.md`、`PROGRESS.md`

- [x] 2026-04-18 KitStudio UI 彻底重构（Run/Input/Inspect/Ship 主线）：
  - 信息架构：左侧改成 `Mission Control + Workbench + Input Lab + Ship ZIP`，中间统一为 `Stage`，右侧改成 `Signals`；保留现有 DOM id / data-* / host 协议，不破坏现有逻辑与 e2e 选择器
  - 视觉系统：改成暖色 control-room 风格，统一圆角、玻璃层次、字体与按钮/表单视觉，不再沿用旧的“深蓝表单拼贴”观感
  - 文案收口：删除大段“小字说明”，把高频引导压缩为状态条、action hint 和短标签；`Remote Attach` 改成实验室语义，`Packages / Catalog` 改成 `Ship ZIP`
  - 包列表：每个 kit 卡片改为 ZIP-first，窄栏下改成纵向信息 + 双按钮布局，消除横向滚动导致的主操作遮挡
  - 验证：
    - `npm run css:build`
    - `node --check web/app.js`
    - `node --check src/server.mjs`
    - `npm run e2e`
  - 排障备注：发现 39001 端口残留旧 `kit-studio` server，会导致 e2e 实际打开旧页面；本轮已停掉旧进程并在当前工作区重新跑通 e2e
  - 涉及文件：
    - `web/index.html`
    - `web/styles.src.css`
    - `web/styles.css`
    - `web/app.js`
    - `scripts/e2e.ps1`
    - `TODO.md`

## Phase 2（贴近真实宿主：Windows/WebView2、Electron、远程真机）

- [x] Runner 升级为 Electron（更接近“微信开发者工具”形态）
  - [x] `npm run electron`：自动拉起 server 并加载 `http://127.0.0.1:39001/`
- [ ] Remote Attach（实验能力，暂停作为主路线推进）：
  - [x] HTTP/SSE 骨架：`/api/attach/envelope` + `/api/attach/stream` + DevTools UI 订阅（用于抓包/验收）
  - [x] Attach 体验增强：连接后自动拉取 history + eventId 去重 + 保留 receivedAt 时间戳
  - [x] Attach 模式：抓包（observe）/ 镜像（tap）/ 桥接（bridge）/ Remote Host（绕过本地 Host Simulator）
  - [x] 桥接注入：remote 的 `host->ui` envelopes 可注入到当前 kit（同 kitId 才注入）
  - [x] 镜像输出：本地 kit 的 `ui->host/host->ui` 会写入 channel（origin=kitstudio:devtools，避免自回环）
  - [x] Channels 管理与导出：`GET /api/attach/channels`、`DELETE /api/attach/channel`、UI 高级区（复制 URL/导出 channel）
  - [x] Channel 选择体验：channel 留空可自动选择“最近可用”channel；Channels 列表展示 origin/kitId/client/type 元信息；点列表即可一键连接
  - [ ] Android/Windows 宿主可把 envelopes 推到 KitStudio（WebSocket/HTTP）
    - [x] Android（fcitx5-android）：HTTP push（可开关 + baseUrl/token prefs，`POST /api/attach/envelope`）
    - [ ] Android 真机验收：Remote Attach 实时抓包 + 截图留证（agent-browser `screenshot --annotate`）
    - [ ] Windows（WebView2）：待做
  - [ ] KitStudio 可作为“桥接抓包中心”
- [ ] 安全模型补齐：
  - [x] Electron 安全护栏：阻止远程导航/弹窗/权限请求；限制 http(s) 仅允许 devtools origin
  - [x] Web 端基础护栏：仅接受来自 kit iframe 的同源 postMessage（origin+source 校验）
  - [x] 禁止下载（Electron）：阻止所有下载；导出会话/导出 channel 改为 Save Dialog 写文件（避免依赖 blob download）
  - [x] Remote Attach allowlist（origin/clientId/kitId）：`kitstudio.config.json` 的 `attach.allow*`
  - [x] Capability allowlist（origin/capabilities）：按能力粒度限制 kit 的外部访问/下载/网络等（`kitstudio.config.json capabilities.allow/deny`，覆盖 `/api/network/fetch`、`/api/files*`、`/api/kit-packages*`）

## Phase 3（真机闭环：宿主接线 + 项目化 + 可发布）

- [ ] Host Adapter（Android/Windows）把真实 envelopes 推送到 KitStudio：
  - [x] Android（fcitx5-android）：在 host service/bridge 层增加可开关的 Remote Attach transport（HTTP 已落地；WebSocket 待做）
  - [ ] Windows（WebView2）：在 host runner 增加 transport（HTTP / WebSocket）
  - [ ] channel 生成与绑定策略：同设备/同 app/同 kit 的 session 如何映射到 channelId
  - [ ] 断线重连 + 去重（eventId/seq）+ backfill（history）策略
- [x] KitStudio “项目化”：保存最近打开的 kit / 会话 / 设备 / attach 配置（workspace profile）
- [x] KitStudio “项目化”（workspace profile）：
  - [x] 最近打开 kit 记忆：localStorage `kitstudio.lastKitId`
  - [x] 最近 attach channel/mode 记忆：localStorage `kitstudio.remoteAttach.*`
  - [x] workspace profile（文件化）：保存 kit / 会话 / 设备 / attach 配置
- [ ] 录制/回放（真实宿主）：
  - [x] 导出 Remote Attach channel history（JSON）
  - [x] 导入 channel history → 写入 Inspector log + 生成 fixture queue（需手动开启 Fixture 模式）
  - [ ] 一键进入回放模式（导入后自动开启 Fixture + 自动打开 kit + 选择合适的 surface）（待做）
- [ ] 发布与分发：
  - [ ] Electron 打包（可选）：生成可分发安装包（含 auto-update 预留）
  - [x] 版本标识：`/api/health` 输出版本号/commit（并在 UI 顶部显示）
  - [ ] Kit 安装包（ZIP）打包/分发（服务 Android Download Center）：
    - [x] pack：为 workspace 下的 kit 生成“可安装 ZIP”（推荐 zip 顶层目录为 `<kitId>/...`，排除 `tests/tools/skills/node_modules/.git` 等）
      - 规范：`../../../function-kits/KIT_PACKAGE_SPEC.md`
      - 说明（IP/安全现实）：`../../../function-kits/DISTRIBUTION_AND_IP.md`
    - [x] serve：
      - [x] `GET /api/kit-packages`：列出可打包 kits + 元数据（`kitId/name/version/sizeBytes/sha256/updatedAt`）
      - [x] `GET /api/kit-packages/<kitId>.zip`：下载 zip（可缓存/ETag）
      - [x] `GET /api/kit-packages/<kitId>.json`：仅 metadata（含 sha256）
      - [x] 接口规范：`../../../function-kits/KIT_CATALOG_SPEC.md`
    - [x] UI：提供每个 kit 的「下载 ZIP」主操作，得到真实 zip 后传到手机安装；Install URL / Catalog URL 仅保留为同局域网调试备选
    - [ ] 验收：Android（fcitx5-android，含下载中心版本）可通过 URL 安装并打开 kit；Remote Attach 仍可抓包
    - [ ] （可选）发布助手：一键把某个 kit 打成 zip + 生成 store entry（`store-index.json` 所需字段）并创建 PR 到公共商店仓库（对接：`../../../function-kits/store/STORE_PLAN.md`）
- [ ] 安全与隔离：
  - [x] Remote Attach allowlist：按 `origin/clientId/kitId` 控制是否接收/注入（`kitstudio.config.json`）
  - [ ] 输入法宿主接线鉴权：
    - [x] token（可选）：`kitstudio.config.json attach.token` / env `KITSTUDIO_ATTACH_TOKEN`
    - [x] 一次性 code（Pair Code）：DevTools 生成 `KS-XXXXXXXX` → Android 兑换为 write-scope pairing token（`/api/attach/pair/code` + `/api/attach/pair/claim`）
    - [ ] 本机回环限制（待做）
  - [ ] 最小权限：Remote Host 模式默认禁用，需显式开启并提示风险

## 约定

- “做成工具”优先于“做成框架”：每个 Phase 都必须可跑、可验收、可导出证据。
- 所有 UI↔Host 通信只允许走 Host Bridge envelope，避免隐式通道导致不可观测。
- **UI 设计强制要求**：所有 KitStudio 的 UI/UX 设计与界面改动，必须使用 `ui-ux-pro-max` Skill 的规则与检查清单；每次 UI 改动需在 `PROGRESS.md` 记录采用了哪些关键准则（Accessibility / 触达面积 / 信息层级 / 响应式等）。
- **UI 组件强制要求**：KitStudio 的 UI 样式与交互组件以 **shadcn/ui（Tailwind + CSS variables tokens）** 为准；禁止自造“组件库/设计系统”。
- **主题强制要求**：必须支持 **Light / Dark / System**（并持久化用户偏好）。
