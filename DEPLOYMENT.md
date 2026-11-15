# Amnis 生产部署

本地 Amnis 分支沿用 DreamCraft 的部署配置与现有服务地址。以下地址和仓库关联描述的是原有服务，尚未创建独立的 Amnis 云端部署。

使用同一 GitHub 仓库部署 Vercel 前端和 Railway Node 后端。服务密钥只配置在 Railway，Vercel 只持有公开的后端地址。

| 服务 | 地址 |
| --- | --- |
| 前端 | https://dreamcraft-omega.vercel.app |
| 后端来源 | https://dreamcraft-production.up.railway.app |
| 后端健康检查 | https://dreamcraft-production.up.railway.app/healthz |

## Railway

服务关联 `StaceyFei/DreamCraft` 的 `main` 分支，Root Directory 为 `/`。仓库根目录的 `railway.json` 选择 Dockerfile，指定 `npm start` 和 `/healthz` 健康检查。

Dockerfile 使用 Node 22，只安装生产依赖、复制后端处理器及其配置文件，不构建前端静态 SPA。Node 服务监听 `0.0.0.0:$PORT`。不要使用 Vite 开发服务或静态托管启动方式。

Seed World 接入另有 Python 虚拟环境，SDK 安装、世界绑定及发布状态见 [SEED-WORLD.md](./SEED-WORLD.md)。没有官方 SDK 时，该入口保持未就绪，其他功能继续运行。

在 production 服务的 Variables 中保留现有服务凭据，并配置：

```env
ALLOWED_ORIGINS=https://dreamcraft-omega.vercel.app
LIVE_SOCKET_MODE=relay
NPC_SOCKET_MODE=direct
PORT=8080
```

将现有公共域名的 Target Port 设为 `8080`。如采用其他端口，确保它与 `PORT` 相同。

| 服务变量 | 用途 |
| --- | --- |
| `VOLC_ACCESS_KEY_ID` / `VOLC_SECRET_KEY` | 火山 API |
| `RTC_APP_ID` / `RTC_APP_KEY` | RTC |
| `VOLC_SPEECH_APP_ID` / `VOLC_SPEECH_ACCESS_TOKEN` | ASR / TTS |
| `ARK_ENDPOINT_ID` | 方舟模型接入点 |
| `VIDU_API_KEY` | Vidu |
| `VIDU_AVATARS_JSON` | 按 `世界ID:NPC角色ID` 绑定数字人素材 |
| `AUTH_USERNAME` / `AUTH_PASSWORD` | 登录账号及密码，只配置在后端 |
| `AUTH_ADDITIONAL_USERS_JSON` | 可选的额外账号，JSON 格式为 `{"用户名":"密码"}`，不覆盖原账号 |
| `AUTH_SESSION_SECRET` | 登录会话签名密钥，使用独立随机值（建议至少 32 字节） |

`VIDU_AVATARS_JSON` 填完整 JSON，不加外层单引号，例如 `{"baker:sherlock-holmes":{"avatar_id":"对应福尔摩斯素材的ID"}}`。NPC 专属绑定优先；世界级旧绑定只适用于单 NPC 世界。新版对话默认将当前地图与当前 NPC 半身照合成为同一份参考图，加载预览与 Vidu 的 `image_uri` 共用该图。旧版云岫的世界级内置卡通场景绑定会迁移到当前写实参考图；其他专属绑定保留。未携带新版参考图的旧客户端仍使用 `src/config/npcs.js` 的注册资产及 `fallbackNpcAvatar`，可用 `VIDU_AVATAR_ID` / `VIDU_IMAGE_URI` 覆盖兜底。可选音色与形象变量见 `.env.example`。

GitHub 新提交可触发自动部署；手动部署时选择包含本次后端修复的最新提交。网页或 GitHub 自动部署不要求另建项目 Token。

## Vercel

Framework 使用 Vite，Build Command 为 `npm run build:frontend`，Output Directory 为 `dist`。`vercel.json` 已提供这些配置，生产构建不导入后端处理器。

Production 环境变量：

```env
VITE_API_BASE_URL=https://dreamcraft-production.up.railway.app
```

修改环境变量后重新部署前端。填写来源域名，不带 `/api` 或其他路径。签名 WebSocket 使用这个地址；HTTP API、设计图和拍照取图使用前端同源 `/api/*`，由 `vercel.json` 转发到 Railway。更换后端域名时同步修改该转发地址。

`api/` 不作为 Vercel 函数发布。登录 Cookie 不指定 Domain，由浏览器保存在前端域名，使用 HttpOnly、Secure、SameSite=Lax；无需第三方 Cookie 或跨站 Cookie 授权。

世界语音指令的 HTTP `/api/world-voice` 同样经前端转发，流式识别 WebSocket `/__world-voice` 直接连接 `VITE_API_BASE_URL` 指定的 Railway 后端。复用现有 `VOLC_SPEECH_APP_ID` / `VOLC_SPEECH_ACCESS_TOKEN`，ASR 资源默认 `volc.seedasr.sauc.duration`（可用 `VOLC_ASR_RESOURCE_ID` 覆盖）。浏览器仅拿到 30 秒内可用、只能使用一次的连接凭据。ASR 可独立识别；语音文字要驱动实时画面，场景还需要有效的 Seed World 绑定、官方 SDK 与已连接的世界会话。

## 连接保护

后端校验精确来源、JSON 类型和请求频率。额外前端域名必须明确加入 `ALLOWED_ORIGINS`，多个来源用逗号分隔。

NPC 优先使用 Vidu WebSocket 直连，避免回复音频经海外后端中转；直连握手失败或 8 秒内未打开时，自动使用 Railway 签名中转。`NPC_SOCKET_MODE=relay` 可直接使用中转。`LIVE_SOCKET_MODE` 只控制“我的形象”Editing 流。中转只支持固定 Vidu 路径，签名绑定直播 ID、临时会话凭据和到期时间，每 5 秒发送浏览器侧心跳，不转发浏览器 Cookie 或任意目标 URL。浏览器仅获得短时 RTC Token 与单场直播凭据，服务主密钥不进入前端资源。

登录通过 `/api/auth` 校验服务端环境变量，7 天会话用于保护 NPC 对话与角色预览。原账号继续通过 `AUTH_USERNAME`、`AUTH_PASSWORD` 配置，可在 `AUTH_ADDITIONAL_USERS_JSON` 中添加更多账号。生产环境必须配置账号和 `AUTH_SESSION_SECRET`，否则登录返回 503。额外账号 JSON 无效或与原账号重名时，登录服务拒绝启动登录。每个会话校验自己的账号和密码版本；添加账号不影响已有会话，修改或删除某个账号只使该账号的旧会话失效，修改会话密钥使全部会话失效。退出登录清除浏览器 Cookie。已有签名直播停止请求仍允许执行以释放资源。

当前登录支持多个配置账号，不包含注册、账户管理界面或费用额度。账号显示各自用户名；浏览器本地的照片和角色选择仍按当前浏览器保存，没有按登录账号隔离。

## 上线验证

`/healthz` 必须返回 JSON `{"status":"ok"}`，不能返回 HTML。它只能证明后端运行，第三方连接还需要单独验证：

- 从前端来源进行 OPTIONS 预检，应返回 204 和正确 CORS 来源。
- 未登录访问 `/api/editing?theme=qing&gender=female` 应返回 401。
- 从前端登录后刷新仍保持会话，设计图返回角色 JPEG，退出后重新显示登录页。
- 验证 NPC 会话创建、语音启动、Vidu 直连初始化与 RTC 视频首帧，并持续多轮对话确认没有自动断连。
- 验证摄像头角色替换、桌面和手机布局，以及关闭预览后的会话与设备释放。

Node 启动或接口返回缺少配置时，检查 Railway Variables。接口返回 HTML 或 OPTIONS 405 时，检查服务是否仍在静态托管模式，以及部署是否使用了正确的新提交。
