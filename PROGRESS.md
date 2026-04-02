# KitStudio Progress

> 编码：UTF-8  
> 创建时间：2026-03-30T00:00:00+08:00  
> 更新时间：2026-04-02T17:03:17+08:00  
> 说明：按日期记录“已完成什么/证据是什么/下一步是什么”，用于长期追踪。

## 2026-03-30

- 初始化仓库：`TODO/ime-research/repos/kit-studio/`
- Phase 0 原型可运行：
  - server：`src/server.mjs`
  - devtools：`web/index.html` + `web/app.js` + `web/styles.css`
  - 启动脚本：`scripts/dev.ps1`
- UI 设计要求（流程约束）：
  - KitStudio 的 UI/UX 设计与界面改动必须使用 `ui-ux-pro-max` Skill（已安装到 `$CODEX_HOME/skills/ui-ux-pro-max`，需重启 Codex 才会在技能列表中生效）。
- 已验证能力（本地）：
  - `GET /api/kits` 能列出 kits
  - kit HTML 在 `__kitstudio=1` 时会注入 `FunctionKitHost` 桥接脚本
  - devtools 侧可完成握手、同步 context/permissions/storage、生成候选并写回目标输入框
- Phase 1 基础能力（可复现）：
  - 会话导出/导入：工具栏「导出会话 / 导入会话」按钮
  - Fixture/回放模式：
    - 导入会话后，可用记录的 request→response 重建队列，响应并驱动 UI pending requests（replyTo 重写为当前 request messageId）
    - 若队列耗尽，fallback 到“按 type 的最后一次 host→ui payload 模板响应”
  - DevTools Panels：Inspector / Storage / Network / Files / Tasks（右侧 Tab 形态）
  - Bridge Inspector：关键字过滤、方向过滤、仅错误筛选 + 线程折叠（按 `replyTo`）
  - Envelope 校验：启动时加载 `message-envelope.schema.json`，并在日志中标记 invalid / error
  - 关联信息：详情里提供 `messageId/replyTo` 的 request/response links
  - Storage 面板：scope 隔离（`kit:<kitId>` / `global`）+ 可视化编辑 + `storage.sync` 主动推送
  - Network 面板：实现 `network.fetch`（Node 代理 `/api/network/fetch`）+ 请求/响应详情 + 记录列表
  - Files 面板：实现 `files.pick`（桌面文件选择）+ FileStore（`/api/files`）+ `bodyRef.fileId` 可用于上传
  - Tasks 面板：实现 `task.update` / `tasks.sync.request` / `task.cancel`（可取消 `network.fetch`）
  - `task.cancel` 细节：对 `not_found` / 终态任务返回明确 `task.cancel.ack`
  - Host Simulator 权限约束：对 `context/storage/network/input/panel/settings/ai` 等按 `grantedPermissions` 返回 `permission.denied`
  - UI 质量修正（按 `ui-ux-pro-max`）：
    - Accessibility：`role=tablist/tab/tabpanel`、可见 `:focus-visible`
    - Interaction：Tab/列表选中态、hover/active、禁用态
    - 信息层级：右侧多面板收敛为 tabs，减少滚动与信息噪音
- UI（shadcn/ui + Light/Dark/System）：
  - 引入 Tailwind（用于 shadcn/ui 风格 tokens + 组件 class 组合），并保留现有 DOM/ID（避免影响 E2E 与业务逻辑）：`tailwind.config.cjs`、`web/styles.src.css`
  - 支持 Light / Dark / System 主题切换（localStorage：`kitstudio.theme`），并在首屏脚本提前应用主题避免闪烁：`web/index.html`、`web/app.js`
  - 控件（Button/Input/Select/Textarea/Checkbox）使用 shadcn/ui 的 Tailwind class 组合（不自造组件库）
  - 关键布局修复：恢复 App 全高布局（`body` 设为 flex column）并保证 `[hidden]` 始终生效（避免 `.panel { display:flex }` 覆盖 `hidden` 导致多面板同时显示）：`web/styles.src.css`
- E2E（agent-browser / vercel-labs）：
  - 新增稳定回环端点：`src/server.mjs` 的 `GET/POST /api/e2e/echo`
  - E2E 脚本：`scripts/e2e.ps1`（调用 `npx --yes agent-browser ... --json`；输出重定向到 `e2e/logs/`）
  - UI 截图稳定性：E2E 固定 viewport 为 `1600×900` 并在截图前 `scroll up`，确保输出截图能覆盖完整三栏布局（便于人工验收）
  - 覆盖用例：打开 `file-upload-lab` → 触发 `files.pick` 并自动注入 `e2e/fixtures/hello.txt` → `network.fetch bodyRef` 上传到 `/api/e2e/echo` → 断言 `bodyBytes==fixtureSize` + DevTools 面板 Network/Tasks 有记录
  - 关键稳定性修正：
    - 避免 PowerShell 捕获 agent-browser 输出导致 daemon 首次启动卡住：改为通过 `cmd.exe` 重定向输出文件读取 `--json`
    - 避免 `frame` 在该环境下偶发不稳定：kit iframe 内交互改用 `eval -b`（同源）
  - 证据（截图，已忽略）：`e2e/screenshots/kitstudio-e2e.png`
- 当前限制（刻意留空给 Phase 1/2）：
  - `network.fetch` cancel 为 best-effort（会 abort devtools→server 请求；server 侧外部请求可能仍在进行）
  - Runner 仍为 iframe（尚未升级 Electron）
  - Remote Attach（真机/宿主推 envelopes 到 KitStudio）未实现

- IME 视角与拟真度（按 `ui-ux-pro-max` 约束修正）：
  - Runner 视角预设：支持 IME 面板/Inline 的固定 viewport（默认 360×320），避免“网页视角过大”不贴近输入法功能件。
  - 设备预览：Runner 中加入“假手机屏幕”外观（bezel + status bar + app placeholder），并把 IME 面板 viewport 放到底部区域，便于肉眼验收真实比例：`web/index.html`、`web/styles.src.css`、`web/app.js`
  - 关键准则（来自 `ui-ux-pro-max`）：
    - Layout & Responsive：固定 viewport + 无横向溢出（IME 面板满宽贴底）
    - Dark mode pairing：手机框与背景在 Light/Dark 下保持一致对比与层级
    - Accessibility：装饰元素 `aria-hidden`，不影响 kit iframe 的可操作性

- Runtime SDK 更新同步（KitStudio Host Simulator）：
  - `context.request` → `context.sync` 增补 `request.reason/trigger`（兼容 `ime-hooks` 的 meta 展示）。
  - `input.observe.best_effort.start/stop`：启用后对 `Target Input` 的输入/选区变化节流推送 `context.sync`（best-effort）。
  - `composer.*`：接入并回 `composer.state.sync`（保持 editable/composer 协议链路可用）。
  - 宿主主动事件：新增按钮模拟 `binding.invoke` 与 `send.intercept.ime_action.intent`，用于 `bridge-debugger` 这类 kit 的事件验收：`web/index.html`、`web/app.js`

下一步：见 `TODO.md` 的 Phase 1。

## 2026-03-31

- Host Simulator（协议贴近度）：
  - `context.sync` 的 context 快照补齐 `selectionStart/selectionEnd/beforeCursor/selectedText/afterCursor/preeditText`（用于 `ime-hooks` 可视化）。
  - `send.intercept.ime_action`：
    - 记录 register 状态，仅在已注册时允许发 intent（更贴近真实宿主）。
    - intent→result 相关联：收到 `send.intercept.ime_action.result(replyTo=intent.messageId)` 后，宿主会将动作落地到 `Target Input`（allow 才落地），并触发 observe 的 `context.sync`。
    - 超时策略：intent 5s 未回包 → 默认 allow 并落地（用于避免“卡死”）。

- E2E（可视化证据加强）：
  - `scripts/e2e.ps1` 现在会输出多张截图（含 `--annotate`），并覆盖：
    - `file-upload-lab`：files.pick + network.fetch(bodyRef)
    - `bridge-debugger`：binding.invoke
    - `ime-hooks`：observe + intercept（含 intent→result→落地）
  - 截图目录：`e2e/screenshots/`（已忽略，用于人工验收）。

- Remote Attach（Phase 2 骨架）：
  - server：新增
    - `POST /api/attach/envelope`（外部推 envelopes）
    - `GET /api/attach/stream?channelId=...`（SSE 实时订阅）
    - `GET /api/attach/history?channelId=...`（历史回看）
  - UI：左侧新增 `Remote Attach` 卡片，用于订阅与实时进入 Bridge Inspector（只做抓包/验收，宿主侧接线待做）：`web/index.html`、`web/app.js`、`src/server.mjs`

- Runner（IME 拟真与尺度）：
  - Runner header 新增「缩放」「键盘」控制并持久化；默认缩放 80% 便于“输入法功能件”比例验收：`web/index.html`、`web/app.js`、`web/styles.src.css`
  - 键盘 mock 为装饰层：`aria-hidden` + `pointer-events:none`，不影响 iframe 可操作性。
  - 关键准则（ui-ux-pro-max）：Layout & Responsive（缩放/viewport）、Accessibility（labels + reduced-motion）。
  - 证据（截图，已忽略）：`e2e/screenshots/kitstudio-e2e-99-annotated.png`

- Remote Attach（体验增强）：
  - 连接后自动拉取 history（limit=200）+ eventId 去重；日志使用 `receivedAtEpochMs` 作为时间戳并保留 `origin/channelId/seq` 元信息：`web/app.js`
  - server 侧对 channelId 做长度归一化（≤160）避免滥用：`src/server.mjs`

- E2E 稳定性：
  - 固定使用 `agent-browser@0.23.0`（可通过 env `KITSTUDIO_AGENT_BROWSER_VERSION` 覆盖），避免 npx 请求不存在版本导致 `ETARGET`：`scripts/e2e.ps1`
  - Remote Attach 场景新增可视化用例：bridge 模式注入 `binding.invoke` 并截图留证：`scripts/e2e.ps1`
  - 防止“旧 server 常驻导致 endpoint 404”：E2E 启动前会探测 `GET /api/attach/history`；缺失则自动停止占用端口的旧 KitStudio（仅匹配 `node ... src\\server.mjs`）并拉起新进程：`scripts/e2e.ps1`
  - 脚本编码修正：`scripts/e2e.ps1` 以 UTF-8 BOM 保存，避免 Windows PowerShell 对 UTF-8 无 BOM 脚本误解码导致解析失败

- Remote Attach（Phase 2：更接近真实宿主）：
  - 模式：抓包（observe）/ 镜像（tap）/ 桥接（bridge）/ Remote Host（绕过本地 Host Simulator）
  - 本地镜像：kit 的 `ui->host/host->ui` 会写入 channel（origin=kitstudio:devtools，避免自回环）
  - 桥接注入：remote 的 `host->ui` 可注入到当前 kit（仅当 envelope.kitId 与当前 kit 匹配）
  - 证据（截图，已忽略）：`e2e/screenshots/kitstudio-e2e-03b-remote-attach.png`

- Remote Attach（Channels 工具化 + 安全）：
  - Channels API：`GET /api/attach/channels`（列表）+ `DELETE /api/attach/channel?channelId=...`（清空）
  - UI 高级区：复制 SSE URL / 复制 POST 示例 / 清空与导出当前 channel / 刷新 channels 列表：`web/index.html`、`web/app.js`
  - 导出格式：`kind=kitstudio.attach.channel`（含 `events[]`）
  - 导入：工具栏「导入会话」支持导入 `kind=kitstudio.attach.channel`（写入 Inspector log + 生成 fixture queue）
  - token（可选）：`kitstudio.config.json attach.token` / env `KITSTUDIO_ATTACH_TOKEN`；SSE 走 query `?token=...`，fetch/POST 走 `Authorization: Bearer ...`：`src/server.mjs`、`web/index.html`、`web/app.js`
  - allowlist：`kitstudio.config.json` 可选 `attach.allowOrigins/allowClientIds/allowKitIds`（不配置则默认全允许）：`src/server.mjs`
  - 版本标识：`/api/health` 输出 `version/gitCommit`，并在 UI 顶部展示短 commit：`src/server.mjs`、`web/index.html`、`web/app.js`
  - “项目化”小步：默认记忆最近打开的 kit（localStorage：`kitstudio.lastKitId`）
  - UI 质量修正（按 `ui-ux-pro-max`）：
    - Layout & Responsive：Remote Attach 控件改为“channel 输入”与“连接/模式”分组，避免在左侧窄栏里换行错位
    - 信息层级：把少用动作收敛到 `<details>` 的高级区，降低首屏噪音
    - Accessibility：`summary` 提供 focus ring，按钮保持可键盘操作
  - 手工可视化截图（agent-browser，已忽略）：
    - `e2e/screenshots/manual-02-home-after-remote-attach-layout.png`
    - `e2e/screenshots/manual-03-remote-attach-advanced.png`
    - `e2e/screenshots/manual-05-remote-attach-advanced-export.png`

- Electron Runner（Phase 2）：
  - 新增 `npm run electron`：Electron 打开 KitStudio（自动拉起 server）
  - 安全护栏：阻止远程导航/弹窗/权限请求；限制 http(s) 仅允许 devtools origin（并在 Web 侧增加 postMessage origin/source 校验）
  - 下载策略：阻止所有下载；导出会话/导出 channel 改为 Save Dialog 写文件（避免 blob download 被误用）
  - 关键落点：`src/electron/main.mjs`、`web/app.js`

- Roadmap：补齐 Phase 3（真机闭环/项目化/可发布）的 TODO 清单：`TODO.md`

- Android Host Adapter（fcitx5-android → KitStudio Remote Attach）：
  - 已落地：在 Android 宿主侧增加可开关的 HTTP transport，把 UI↔Host envelopes 推送到 KitStudio：`POST /api/attach/envelope`（带 `origin/clientId/channelId`，可选 `Authorization: Bearer ...`）。
  - 配置入口：Android 设置 → Function Kit → `Enable KitStudio Remote Attach` / `KitStudio base URL` / `KitStudio attach token`。
  - channelId 约定：`android:<kitId>@<clientId8>`（clientId 为安装级 UUID，首 8 位用于 channelId；完整 clientId 作为 attach allowlist 的 `clientId`）。
  - 代码位置：
    - transport：`TODO/ime-research/repos/fcitx5-android/app/src/main/java/org/fcitx/fcitx5/android/input/functionkit/FunctionKitKitStudioRemoteAttach.kt`
    - hooks：`FunctionKitWebViewHost.dispatchEnvelope`（host→ui）+ `FunctionKitWindow.handleUiEnvelope`（ui→host）
  - 下一步：真机验收（启用 prefs + `adb reverse tcp:39001 tcp:39001` 或 LAN/Tailscale URL），KitStudio Remote Attach 收到 `origin=fcitx5-android` 事件并截图留证（agent-browser `screenshot --annotate`）。

- Remote Attach（可用性改进，减少“抄 channelId / 反复点击”）：
  - channel 输入为空时，点击「连接」会自动选择“最近可用”的 channel；否则会自动展开 Channels 列表引导选择。
  - Channels 列表显示 origin/kitId/client/surface/type 等元信息，并支持“一键点击即连接”。
  - 关键准则（ui-ux-pro-max）：
    - Forms & Feedback：把 “alert 报错” 改为“自动补全 + 引导选择”，减少挫败与重复操作。
    - 信息层级：把高频动作（连接）保持在首屏，把发现/选择（Channels）保持在可展开区域，并提供更强的列表信息密度（但保持可读）。
    - Accessibility：列表仍为 button（可键盘/可聚焦），focus ring 与 hover 状态保持一致。

- Runner（缩放 → 布局异常修复）：
  - `device-frame-wrap` wrapper：让缩放同时影响布局尺寸，避免仅 transform 缩放导致 Runner 出现大量空白/滚动异常：`web/index.html`、`web/styles.src.css`
  - 视角默认：非 desktop preset 默认对齐 bottom，默认缩放 80%：`web/app.js`、`web/index.html`
  - 关键准则（ui-ux-pro-max）：Layout & Responsive（避免无意义滚动/空白），Animation（尊重 reduced-motion）。
  - 证据（截图，已忽略）：`e2e/screenshots/kitstudio-e2e-01-home.png`

- Remote Attach（Channels 更“像工具”）：
  - server：`POST /api/attach/envelope` 允许省略 channelId（由 `origin/clientId/envelope.kitId` 推导），降低对 logcat/手抄的依赖：`src/server.mjs`
  - UI：Channels 增加 filter 输入；列表展示 kit manifest 的 name（可读性更强）：`web/index.html`、`web/app.js`
  - auto-pick：优先选“当前 kitId 唯一匹配”的 recent channel；其次仅在“最活跃 channel 明显领先”时自动选：`web/app.js`
  - E2E：新增截图 `e2e/screenshots/kitstudio-e2e-03c-remote-attach-channels.png`；脚本失败时输出 agent-browser args 便于定位 selector：`scripts/e2e.ps1`

### Kit Packages

- Kit Packages（Catalog/ZIP 分发，对接 Android Download Center）：
  - UI：左侧新增 `Packages` 面板（复制 Catalog URL + 单 kit 的 ZIP URL；支持 filter）：`web/index.html`、`web/app.js`
  - Server：新增 `GET /api/kit-packages` + `GET /api/kit-packages/<kitId>.zip` + `GET /api/kit-packages/<kitId>.json`；ZIP 使用 `yazl` 按需构建并缓存到 `.kitstudio-data/kit-packages/`：`src/server.mjs`、`package.json`
  - E2E（视觉）：新增 Packages 截图 `e2e/screenshots/kitstudio-e2e-01b-packages.png`，并将 `/api/kit-packages` 纳入“旧 server 探测/自动重启”条件：`scripts/e2e.ps1`
  - E2E 稳定性：Remote Attach 连接步骤补上 `scrollintoview`，避免左栏滚动导致的点击不稳定：`scripts/e2e.ps1`
  - 关键准则（ui-ux-pro-max）：
    - Forms & Feedback：一键复制（Catalog/ZIP）+ 状态提示（loading/error/loaded）
    - 信息层级：Packages 独立卡片，列表限高 + filter 降噪
    - Accessibility：按钮与输入框保留 `focus-visible` ring，列表项为 button 可键盘操作

### Workspace Profile

- Workspace profile（文件化，Phase 3）：
  - UI：顶栏新增「导出工作区 / 导入工作区」并复用现有 Session 快照（`kind=kitstudio.workspace@v1` 内含 `kitstudio.session@v1`）：`web/index.html`、`web/app.js`
  - 设计准则（ui-ux-pro-max）：
    - Forms & Feedback：导出时对 Remote Attach token 做显式确认（避免无意泄露）；导入失败给出明确错误提示。
    - Information hierarchy：不改变主流程，仅增加“可选的项目化”入口，保持工具首屏可操作性。
    - Accessibility：按钮保留 `focus-visible` ring；文件选择使用隐藏 `<input type=file>` 但由可聚焦按钮触发。
  - 证据（E2E 截图）：`e2e/screenshots/kitstudio-e2e-01c-workspace-import.png`

- 回放体验小修：导入 `kind=kitstudio.attach.channel` 时，若 snapshot 记录 `surface=panel/inline`，会自动切换 Runner 视角预设（不持久化，避免影响用户默认偏好）：`web/app.js`

- 安全模型补齐：Capability allowlist（按能力粒度禁用 server API）
  - 配置：`kitstudio.config.json capabilities.allow/deny`
  - 覆盖：`/api/network/fetch`、`/api/files*`、`/api/kit-packages*`（并在 `/api/health` 输出当前 allow/deny）
  - 代码与文档：`src/server.mjs`、`README.md`

- E2E 脚本修正：`Stop-KitStudioServerOnPort` 的 kit-studio 进程识别改为匹配 `src\\server.mjs`（PowerShell 字符串无需 `\\\\`），避免误判导致无法自动重启旧 server：`scripts/e2e.ps1`

## 2026-04-01

- Remote Attach（一次性配对码 Pair Code，降低真机接线门槛）：
  - server：新增
    - `POST /api/attach/pair/code`：生成 `KS-XXXXXXXX`（可选 `codeTtlSeconds/tokenTtlSeconds`；若配置了 `attach.token` 则需 admin token）
    - `POST /api/attach/pair/claim`：兑换为 write-scope pairing token（绑定 `origin/clientId`，避免复制长 token）
    - 鉴权分级：`/api/attach/envelope` 允许 pairing token（write）；`history/stream/channels/delete` 仍需 admin token：`src/server.mjs`
  - DevTools UI：Remote Attach 高级区新增「一次性配对码」卡片（生成/复制/到期提示），并保持 shadcn/ui tokens + Light/Dark/System：`web/index.html`、`web/app.js`
  - Android（fcitx5-android）：`KitStudio attach token` 支持直接粘贴 `KS-XXXXXXXX`，自动调用 `/api/attach/pair/claim` 兑换并写回 prefs（后续走 bearer token）：`TODO/ime-research/repos/fcitx5-android/app/src/main/java/org/fcitx/fcitx5/android/input/functionkit/FunctionKitKitStudioRemoteAttach.kt`
  - E2E（视觉）：新增配对码截图：`e2e/screenshots/kitstudio-e2e-03d-remote-attach-pair-code.png`；脚本：`scripts/e2e.ps1`
  - Doc：补齐「Android 真机 Remote Attach 验收」手册：`docs/ANDROID_REMOTE_ATTACH_ACCEPTANCE.md`
  - 关键准则（ui-ux-pro-max）：Forms & Feedback（自动复制+到期提示）、信息层级（高级区收纳）、Accessibility（focus ring/可键盘操作）。

- E2E（agent-browser / 视觉）修复：当 `kitstudio.config.json` 里 `host=0.0.0.0`（对外监听）时，浏览器/健康检查不能用 `http://0.0.0.0:...` 访问。
  - 脚本：`scripts/e2e.ps1` 现在区分 `KITSTUDIO_HOST`（listen）与 `KITSTUDIO_CLIENT_HOST`（browser），并在 `clientHost=0.0.0.0` 时自动回退到 `127.0.0.1`。
  - 证据（E2E PASS 截图）：`e2e/screenshots/kitstudio-e2e-01-home.png`、`e2e/screenshots/kitstudio-e2e-02-file-upload-lab.png`、`e2e/screenshots/kitstudio-e2e-03-bridge-debugger.png`、`e2e/screenshots/kitstudio-e2e-99-annotated.png`

- E2E：补齐 `task.cancel` 的真实取消链路（可视化 + 自动断言）。
  - server：新增 `GET/POST /api/e2e/delay?ms=...`（制造慢响应，支撑取消验收）：`src/server.mjs`
  - Host Simulator：`task.cancel` 支持“抢跑取消”（controller 未就绪时记录 `abortRequested`，controller 建立后立即 abort），并把 `controller.signal.aborted` 视作 canceled：`web/app.js`
  - kit（file-upload-lab）：新增「取消任务」按钮，监听 `task.update` 自动记录最新 `network.fetch` taskId，并通过注入的 `FunctionKitHost.postMessage` 发送 `task.cancel`：`TODO/function-kits/file-upload-lab/ui/app/index.html`、`TODO/function-kits/file-upload-lab/ui/app/main.js`
  - E2E：
    - 旧 server 探测/自动重启条件加入 `/api/e2e/delay?ms=0`（避免“旧常驻 server 缺少新 endpoint”导致假通过/误判）：`scripts/e2e.ps1`
    - 用 DevTools Network 列表（按 URL）定位 delay 对应的 taskId；然后点击 kit 内「取消任务」触发取消（agent-browser `eval` 不支持在 iframe 上下文执行）：`scripts/e2e.ps1`
    - 覆盖 JS `confirm()` 自动返回 true，避免 Storage 删除 key 的 confirm 阻塞自动化：`scripts/e2e.ps1`
  - 证据（E2E PASS 截图）：
    - DevTools：`e2e/screenshots/kitstudio-e2e-02a-devtools-inspector.png`、`e2e/screenshots/kitstudio-e2e-02b-devtools-storage.png`、`e2e/screenshots/kitstudio-e2e-02c-devtools-network.png`、`e2e/screenshots/kitstudio-e2e-02d-devtools-files.png`、`e2e/screenshots/kitstudio-e2e-02e-devtools-tasks.png`
    - Topbar/Workspace/Session：`e2e/screenshots/kitstudio-e2e-02f-session-export.png`、`e2e/screenshots/kitstudio-e2e-02g-session-import.png`、`e2e/screenshots/kitstudio-e2e-02h-workspace-export.png`、`e2e/screenshots/kitstudio-e2e-02i-topbar-actions.png`

- Store Kit（下载中心 kit）开发闭环：Host Simulator 支持 `kits.manage` + `catalog.*` + `files.download/getUrl`，并纳入视觉 E2E。
  - Host Simulator：新增对 `kits.sync.request` / `kits.install` / `kits.uninstall` / `kits.settings.update`、`catalog.sources.get/set` / `catalog.refresh`、`files.download` / `files.getUrl` 的模拟实现（状态持久化：localStorage `kitstudio.storeKit.simState`）：`web/app.js`
  - E2E：新增打开 `kit-store` → Manage 渲染已安装列表 → Discover 安装 1 个包 → 进入详情页验证「卸载组件」存在并执行卸载；截图：`e2e/screenshots/kitstudio-e2e-01d-store-kit-manage.png`、`e2e/screenshots/kitstudio-e2e-01e-store-kit-detail.png`：`scripts/e2e.ps1`

## 2026-04-02

- 本地“视觉 E2E”（agent-browser）全绿（回归验收通过）：`powershell -ExecutionPolicy Bypass -File .\\scripts\\e2e.ps1`
  - 证据截图（最新一轮生成）：
    - Home/Runner：`e2e/screenshots/kitstudio-e2e-01-home.png`、`e2e/screenshots/kitstudio-e2e-00-runner-controls.png`
    - Store/Packages：`e2e/screenshots/kitstudio-e2e-01d-store-kit-manage.png`、`e2e/screenshots/kitstudio-e2e-01e-store-kit-detail.png`、`e2e/screenshots/kitstudio-e2e-01b-packages.png`
    - Kits：`e2e/screenshots/kitstudio-e2e-02-file-upload-lab.png`、`e2e/screenshots/kitstudio-e2e-03-bridge-debugger.png`、`e2e/screenshots/kitstudio-e2e-04-ime-hooks-observe.png`、`e2e/screenshots/kitstudio-e2e-05-ime-hooks-intercept.png`
    - 汇总：`e2e/screenshots/kitstudio-e2e-99-annotated.png`
  - 关键修正：
    - E2E selectors 改为“基于真实 UI 文本/DOM 结构”，避免依赖 kit 内并不存在的 `#id`：`scripts/e2e.ps1`
    - `ime-hooks` 的“最近一次拦截事件”badge 在 `variant=""`（放行态）时不再错误回退到 muted（避免 E2E 误判）：`../../../function-kits/ime-hooks/ui/app/main.js`
    - 忽略 `e2e/e2e/` 这类嵌套输出目录（避免误报未跟踪文件）：`.gitignore`
