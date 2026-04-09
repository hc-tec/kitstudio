# KitStudio Local-First Gaps

> 编码：UTF-8  
> 创建时间：2026-04-08T23:55:00+08:00  
> 目标：把 KitStudio 收敛成一个开发者每天真会用的本地开发器，而不是继续被 Remote Attach 分散心智。

## 路线声明

- 主路线是 `local-first`：`Workspace` → `Host Input Lab` → `Inspector / Network / Files / Tasks`。
- `Remote Attach` 继续保留，但只作为实验能力，不再占据当前主路线优先级。
- 新能力默认先补本地可验证链路，再考虑远端 transport / pairing / bridge。

## P0：必须补齐

### 1. 本地输入链路更扎实

- 目标：让开发者不用猜“打字有没有真的进宿主”。
- 还缺：
  - `Host Input Lab` 已补 selection / Shift+Enter / IME action 的可视反馈，但连续输入与 composer 活跃场景仍可再补一轮
  - 权限被拦住时的 blocked state 已更直白，但还可以继续补更强的恢复路径提示
  - 仍需要更多“本地输入链路专用”示例或 fixture，避免开发者只在 `ime-hooks` 里验证

### 2. 本地网络链路更完整

- 目标：开发者在本地就能看清请求、失败、重试和 bodyRef。
- 还缺：
  - `Network` 面板的失败原因和 retry 路径还不够直观
  - `Workspace` 首屏只显示 request 数，不够说明当前是通、慢还是失败
  - 需要本地示例 kit 或 fixture 专门演示 `network.fetch` 的成功 / 超时 / 取消

### 3. 本地文件与安装链路更顺手

- 目标：开发者在本地就能把 `files.pick / files.download / kits.install` 看明白。
- 还缺：
  - `Files` / `Packages` 的成功与失败反馈还不够显眼
  - 安装 URL / ZIP / catalog 的路径说明还可以更短、更少歧义
  - 需要本地 visual E2E 明确覆盖“下载中心 / 安装包 / install URL”这一组链路

### 4. 首屏信息层级还要继续减噪

- 目标：第一屏只强调高频开发动作，不让开发者继续被低频能力带偏。
- 还缺：
  - `Workspace` 摘要的文案还可以再更偏结果导向
  - 折叠区仍然偏多，后续可以继续压缩低频说明文字
  - `Remote Attach` 之外，`Packages / Context / Permissions` 也要继续检查是否抢注意力

## P1：随后补

### 1. 本地回放的一键化

- 导入会话 / 工作区后，自动打开 kit、恢复 surface、进入更明确的 replay 状态。

### 2. 本地安装与发布助手

- 让开发者从 KitStudio 直接看到 pack / zip / catalog / starter 的最短路径。

### 3. 更多本地示例 kit

- 至少补一组专门展示 `network/files/install` 的官方示例，避免开发者只看到 `ime-hooks` 一类输入法场景。

## 暂不优先

- Android 真机 Remote Attach 验收
- Windows / WebView2 Remote Attach transport
- Remote Host 深化

这些能力不是删除，而是暂停拓展，直到本地主流程足够稳。

## 验收标准

- 新开发者第一次打开 KitStudio，不需要碰 `Remote Attach` 也能完成一次功能件本地开发与验证。
- 每个高频本地能力都至少有一条 `agent-browser` 视觉 E2E 证据链。
- 左侧首屏默认只强调本地主流程，不再把实验能力放到“看起来也必须学”的位置。
