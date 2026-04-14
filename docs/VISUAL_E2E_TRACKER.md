# KitStudio Visual E2E Tracker

Date: 2026-04-15
Repo: `D:\AIProject\code1\TODO\ime-research\repos\kit-studio`
Method: `agent-browser` visual E2E only
Out of scope for now: `Remote Attach`

## Rules

1. Test one module at a time.
2. Before each module, define the target effect clearly.
3. Record only visually verified results.
4. Keep screenshot evidence for every completed module.
5. Do not treat script behavior as product behavior.

## Status Legend

- `[ ]` not started
- `[~]` in progress
- `[x]` passed
- `[-]` intentionally skipped

## Module Queue

- `[x]` Module 01: `kit-store`
- `[x]` Module 02: `runtime-lab` AI real / replay
- `[ ]` Module 03: `Host Input Lab`
- `[ ]` Module 04: `file-upload-lab`
- `[ ]` Module 05: DevTools `AI / Inspector / Storage`
- `[ ]` Module 06: `Packages / Catalog`
- `[-]` Module 07: `Remote Attach` (user said ignore for now)

---

## Module 01: `kit-store`

### Target effect

1. Discover page can install an external kit package.
2. Installed external kit can enter detail/manage flow.
3. Security tab exposes uninstall action for external kit.
4. Uninstall requires confirm modal.
5. Confirming uninstall removes the external kit and returns to manage/home.
6. Built-in `kit-store` itself is not treated as uninstallable.

### Session / environment

- KitStudio URL: `http://127.0.0.1:39001/`
- Browser session: `visual-e2e`
- Verification date: 2026-04-15

### Checklist

- `[x]` Open `kit-store` home/discover view
- `[x]` Install external package `chat-auto-reply`
- `[x]` Verify installed state is visible in UI
- `[x]` Open package detail / manage flow
- `[x]` Switch to `安全` tab
- `[x]` Verify `卸载组件` action exists
- `[x]` Open uninstall confirm modal
- `[x]` Confirm uninstall
- `[x]` Verify toast shows `已卸载`
- `[x]` Verify UI returns to manage/home after uninstall
- `[x]` Confirm conclusion: built-in `kit-store` non-uninstallable, external kits uninstall normally

### Evidence

- `e2e/screenshots/visual-kit-store-home.png`
- `e2e/screenshots/visual-kit-store-installed.png`
- `e2e/screenshots/visual-kit-store-security-2.png`
- `e2e/screenshots/visual-kit-store-uninstall-modal.png`
- `e2e/screenshots/visual-kit-store-after-uninstall.png`

### Result

- Pass.
- Earlier uninstall confusion came from test path / script assumptions, not from the actual product behavior.
- The real product behavior is:
  - built-in `kit-store` cannot be uninstalled
  - user-installed external kits can be uninstalled normally

---

## Module 02: `runtime-lab` AI real / replay

### Target effect

1. DevTools `AI` panel can switch between `demo / real / replay`.
2. `real` mode can use configured provider and complete one actual `ai.request`.
3. The UI can save that result as a replay record.
4. `replay` mode can hit the saved record deterministically.
5. The UI clearly shows whether the result source is `real` or `replay`.

### Checklist

- `[x]` Open `AI` panel
- `[x]` Verify provider config is present and valid
- `[x]` Switch mode to `real`
- `[x]` Open `runtime-lab`
- `[x]` Trigger one real `ai.request`
- `[x]` Verify result source is `real`
- `[x]` Save current result as replay
- `[x]` Switch mode to `replay`
- `[x]` Trigger the same request again
- `[x]` Verify replay hit and source is `replay`
- `[x]` Keep screenshots for `real` and `replay` states

### Notes

- This is the next module to test.
- Test must be driven from the visual UI, not from a synthetic script assertion.
- Current finding:
  - an older browser session already contains one replay record with `source=real`
  - provider summary inside that record is:
    - `kind=openai-compatible`
    - `baseUrl=https://api.deepseek.com/v1`
    - `model=deepseek-chat`
  - current browser local storage does not retain the live provider config, so a fresh visual `real` run still needs the API key to be present in the UI
- Live verification on 2026-04-15:
  - `AI` panel mode hint shows `real：仅接管 ai.request，通过 /api/ai/request 调用真实 provider`
  - provider status shows configured `openai-compatible · https://api.deepseek.com/v1 · deepseek-chat · timeout=60000ms`
  - `runtime-lab` real request completed successfully:
    - kit badge: `succeeded`
    - kit status: `Android AI chat 已完成`
    - AI panel status: `real ok (openai-compatible · https://api.deepseek.com/v1 · deepseek-chat)`
  - replay save completed successfully:
    - AI panel button `保存为 Replay` was enabled
    - AI panel status became `saved replay (ai-mock:v3:0ec6a826)`
    - replay list count is `1`
  - replay verification completed successfully:
    - AI panel status became `replay hit (kitId=runtime-lab, requestType=ai.request, taskTitle=运行 AI 请求, responseType=json, routeKind=host-shared, contentSignature=274be508)`
    - mode hint stayed on explicit `replay`
    - kit result remained `succeeded`

### Evidence

- `e2e/screenshots/visual-runtime-lab-ai-real.png`
- `e2e/screenshots/visual-runtime-lab-ai-replay-hit.png`

### Result

- Pass.
- `runtime-lab` now has a verified visual path for:
  - provider configured in `AI` panel
  - `real` request succeeds
  - `保存为 Replay` works
  - `replay` hits the saved record deterministically
  - source state is visible in UI as `real ok` / `replay hit`

---

## Module 03: `Host Input Lab`

### Target effect

1. Local input state is visible without digging through logs.
2. Selection feedback is reflected in UI.
3. `Shift+Enter` and `Enter / IME action` are visually distinguishable.

### Checklist

- `[ ]` Not started

---

## Module 04: `file-upload-lab`

### Target effect

1. File picking works end to end.
2. Uploaded file state is visible in DevTools / host state.
3. Local file flow works without Remote Attach.

### Checklist

- `[ ]` Not started

---

## Module 05: DevTools `AI / Inspector / Storage`

### Target effect

1. Core panels are discoverable without scrolling around blindly.
2. `AI` panel reflects current mode and source clearly.
3. `Inspector / Storage` reflect current host and kit state coherently.

### Checklist

- `[ ]` Not started

---

## Module 06: `Packages / Catalog`

### Target effect

1. Package discoverability is clear.
2. Catalog / ZIP copy actions are visible and usable.
3. Installed vs discover states are visually distinct.

### Checklist

- `[ ]` Not started
