# KitStudio Progress

## 2026-04-08

### Host Input + UI 收敛

- 目标：把“功能存在但开发者感觉不可用”的问题收敛成一条可发现、可验证的主流程。
- 结果：
  - 左侧首屏改为 `Workspace` + `Host Input Lab`，其余低频能力折叠到 `Permissions`、`Context`、`Packages / Catalog`、`Remote Attach`。
  - 顶栏把低频工作区动作收进 `工作区工具` 下拉，减少第一屏按钮噪音。
  - `targetInput` 现在会对 `focus`、`blur`、`input`、`select`、`Enter` 更新宿主状态；关键输入事件会发 `host.state.update`，方便在 Inspector 里直接看到“打字到底有没有触发宿主链路”。
  - `send.intercept.ime_action` 已注册时，`Enter` 会直接触发 IME intent，`Shift+Enter` 保留换行。
  - `composer`、`observe`、`intercept`、`network` 都在首屏做摘要和状态提示，减少开发者在多个区域来回找状态。
  - `context.sync` 的 best-effort 观察现在会带上 `preeditText=composer.text`，更接近真实宿主输入上下文。

### 本次采用的 UI/UX 准则

- Accessibility：保留现有按钮语义和表单控件，不把关键操作藏到 hover-only 交互里。
- Information hierarchy：把高频主任务前置，把低频能力折叠，避免“所有功能同时抢注意力”。
- Touch & Interaction：维持现有按钮尺寸和焦点环，新增的 `summary`/折叠区仍可键盘访问。
- Layout & Responsive：左栏采用摘要卡 + 折叠区，避免中等宽度下长列表把主流程挤出首屏。

### 入口文件

- `web/index.html`
- `web/app.js`
- `web/styles.src.css`
- `web/styles.css`
