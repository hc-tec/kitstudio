# Contributing

感谢你愿意为 KitStudio 贡献！

## 本地开发

### 1) 启动 Server（最小）

```powershell
npm install
powershell -ExecutionPolicy Bypass -File .\scripts\dev.ps1
```

默认打开：

- `http://127.0.0.1:39001/`

### 2) Tailwind（改 UI 必用）

```powershell
npm run css:watch
```

## 配置（挂载 function-kits / runtime sdk）

KitStudio 会读取 `kitstudio.config.json`，也支持用环境变量覆盖：

- `KITSTUDIO_FUNCTION_KITS_ROOT`
- `KITSTUDIO_RUNTIME_SDK_ROOT`

## 提交前检查

```powershell
npm run css:build
node --check .\src\server.mjs
```

## 提交规范

- 不提交 `.env`、token、密钥、个人隐私或内部地址（需要示例请用占位符）。
- 变更请尽量小步可回滚；重要行为变更请补充到 `README.md` 或 `docs/`。

