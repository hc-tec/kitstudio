# Android 真机 Remote Attach 验收（KitStudio）

> 编码：UTF-8  
> 目标：证明 **fcitx5-android 真机**能把 UI↔Host envelopes 实时推送到 KitStudio，并在 KitStudio 里可见、可连接、可截图留证（`origin=fcitx5-android`）。

## 前置条件

- KitStudio 已启动（Web 或 Electron 均可）
  - Web：`powershell -ExecutionPolicy Bypass -File .\scripts\dev.ps1`
  - Electron：`npm run electron`
- 手机能访问到 KitStudio 的 `http://<host>:39001/`
  - USB 推荐用 ADB reverse（见下）
  - 或同网段/LAN/Tailscale 直连

## 网络连通（两种方式择一）

### A) USB / ADB reverse（推荐）

```powershell
adb devices
adb -s <deviceSerial> reverse tcp:39001 tcp:39001
```

Android 侧 Base URL 填：`http://127.0.0.1:39001`

### B) 同网段 / Tailscale

Android 侧 Base URL 填：`http://<你的电脑IP>:39001`

## 鉴权（推荐：Pair Code 一次性配对码）

如果 KitStudio 配置了 `attach.token`（admin token），不需要把这个长 token 手抄到手机。

1) 在 KitStudio：`Remote Attach` → `高级 / Channels` → `一次性配对码` 点击「生成」得到 `KS-XXXXXXXX`（会自动复制）
2) 在 Android：把 `KS-XXXXXXXX` 粘贴到 `KitStudio attach token`
   - fcitx5-android 会自动调用 `POST /api/attach/pair/claim` 兑换为 bearer token（write scope），并写回 prefs

> 说明：若你不配置 `attach.token`，KitStudio attach endpoints 不需要 token，可跳过本节。

## Android 侧操作（fcitx5-android）

1) 打开设置：Settings → Function Kit  
2) 打开：`Enable KitStudio Remote Attach`  
3) 填写：
   - `KitStudio base URL`：按上面网络方式填写
   - `KitStudio attach token`：可留空；或粘贴 Pair Code；或填 admin token（如果你就是要用它）
4) 打开任意 kit 并触发几个动作（确保产生 envelopes）

## KitStudio 侧验收（可视化）

1) 打开 KitStudio 页面
2) 左侧 `Remote Attach`：
   - 直接点「连接」（**channel 留空也可以**：会自动选择最近活跃 channel）
   - 或展开「高级 / Channels」→ 刷新列表 → 点击对应 channel 一键连接
3) 成功标准：
   - Inspector 里出现来自真机的记录：`origin=fcitx5-android`
   - `Remote Attach` 状态显示已连接，并持续收到事件

## 截图留证（agent-browser，视觉化）

```powershell
cd TODO/ime-research/repos/kit-studio
npx --yes agent-browser@0.23.0 --session kitstudio-android open http://127.0.0.1:39001/
# 手动在页面里完成连接/触发事件后截图：
npx --yes agent-browser@0.23.0 --session kitstudio-android screenshot .\\e2e\\screenshots\\android-remote-attach.png --annotate
```

建议截图内容包含：

- 左侧 `Remote Attach` 卡片（已连接状态）
- 右侧 Inspector 时间线（出现 `origin=fcitx5-android` 的事件）
- （可选）Android 设置页的 Remote Attach 配置：`TODO/ime-research/repos/kit-studio/e2e/screenshots/android-remote-attach-settings.png`

## 排障（常见）

- **连接不上**：先确认手机能打开 `http://<host>:39001/`（浏览器直接访问验证）
- **401 Unauthorized**：说明 KitStudio 配置了 `attach.token`，请填 admin token 或使用 Pair Code
- **找不到 channel**：
  - 不需要抄 logcat 的 channelId；channel 留空点「连接」或看 Channels 列表
  - 确认 Android 端已触发过 envelopes（打开 kit 并点几下触发动作）
