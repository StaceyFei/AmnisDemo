# Amnis 生产部署

Amnis 使用独立的 Railway 后端和 Vercel 前端，关联 `StaceyFei/AmnisDemo` 的 `main` 分支。

使用同一 GitHub 仓库部署 Vercel 前端和 Railway Node 后端。服务密钥只配置在 Railway，Vercel 只持有公开的后端地址。

| 服务 | 地址 |
| --- | --- |
| 前端 | https://amnisdemo.vercel.app |
| 后端来源 | https://amnisdemo-production.up.railway.app |
| 后端健康检查 | https://amnisdemo-production.up.railway.app/healthz |
| Railway 项目 | https://railway.com/project/49fe072e-6522-4aaf-a65d-7f9b9ccbb62b |
| Vercel 项目 | https://vercel.com/staceyfeis-projects/amnisdemo |

## Railway

项目和服务均名为 `AmnisDemo`。服务关联 `StaceyFei/AmnisDemo` 的 `main` 分支，Root Directory 为 `/`。仓库根目录的 `railway.json` 选择 Dockerfile，指定 `npm start` 和 `/healthz` 健康检查。

运行区域为 **Southeast Asia（Singapore）**，单副本，区域 ID 为 `asia-southeast1-eqsg3a`。区域配置在 Railway 服务 Settings → Regions & Replicas 中管理。仅切换区域不能解决数字人创建超时；以下参考图来源设置与后端传输修复也必须保留。

Dockerfile 使用 Node 22，只安装生产依赖、复制后端处理器及其配置文件，不构建前端静态 SPA。Node 服务监听 `0.0.0.0:$PORT`。不要使用 Vite 开发服务或静态托管启动方式。

Seed World 接入另有 Python 虚拟环境，SDK 安装、世界绑定及发布状态见 [SEED-WORLD.md](./SEED-WORLD.md)。没有官方 SDK 时，该入口保持未就绪，其他功能继续运行。

在 production 服务的 Variables 中保留现有服务凭据，并配置：

```env
ALLOWED_ORIGINS=https://amnisdemo.vercel.app
LIVE_SOCKET_MODE=relay
NPC_SOCKET_MODE=direct
NPC_REFERENCE_BASE_URL=https://amnisdemo-production.up.railway.app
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
| `NPC_REFERENCE_BASE_URL` | Railway 的公开 HTTPS 来源；让 Vidu 直接通过临时地址取得当前地图与 NPC 的参考图，同时启用适合 Railway 网络路径的 TLS 传输。不要填写 Vercel 前端来源 |
| `VIDU_AVATARS_JSON` | 可选，按 `世界ID:NPC角色ID` 覆盖内置数字人素材 |
| `AUTH_USERNAME` / `AUTH_PASSWORD` | 登录账号及密码，只配置在后端 |
| `AUTH_ADDITIONAL_USERS_JSON` | 可选的额外账号，JSON 格式为 `{"用户名":"密码"}`，不覆盖原账号 |
| `AUTH_SESSION_SECRET` | 登录会话签名密钥，使用独立随机值（建议至少 32 字节） |

当前五个主题向导的 Vidu 注册 ID 固定在 `src/config/vidu-avatars.json`，部署后新建对话直接复用 `avatar_id`，不重复上传参考图。需使用与注册时相同 Vidu 账号的 API Key；发布包必须包含该 JSON（Docker 已复制整个 `src/config`）。若需覆盖，`VIDU_AVATARS_JSON` 填完整 JSON，不加外层单引号，例如 `{"shanhai:yunlan":{"avatar_id":"替换后的素材ID","render_mode":"scene"}}`。NPC 专属环境变量绑定优先于内置注册记录，更新素材时应同步该覆盖或删除旧项；世界级旧绑定不会覆盖五个主题向导。其他世界及自定义场景仍可将地图与 NPC 肖像合成为当前参考图。未携带参考图的旧客户端使用 `src/config/npcs.js` 的注册资产及 `fallbackNpcAvatar`，可用 `VIDU_AVATAR_ID` / `VIDU_IMAGE_URI` 覆盖兜底。Vidu 素材有 90 天保留期，到期或更新肖像后需重新注册并更新 ID。可选音色与形象变量见 `.env.example`。

GitHub 新提交可触发自动部署；手动部署时选择包含本次后端修复的最新提交。网页或 GitHub 自动部署不要求另建项目 Token。

## Vercel

Framework 使用 Vite，Build Command 为 `npm run build:frontend`，Output Directory 为 `dist`。`vercel.json` 已提供这些配置，生产构建不导入后端处理器。

Production 环境变量：

```env
VITE_API_BASE_URL=https://amnisdemo-production.up.railway.app
```

修改环境变量后重新部署前端。填写来源域名，不带 `/api` 或其他路径。签名 WebSocket 使用这个地址；HTTP API、设计图和拍照取图使用前端同源 `/api/*`，由 `vercel.json` 转发到 Railway。更换后端域名时同步修改该转发地址。

2026-11-15 首次独立部署采用本地生产构建和 Vercel 的 `--prebuilt --prod` 发布，包含全部 25 个探索视频（完整构建约 903 MB），保留原有登录和交互。构建输出中的 API 转发指向上述 Amnis 后端。

本地 `vercel.json` 已更新为独立后端地址。本次部署不创建额外 Git 提交；后续通过 GitHub 自动发布前，需要将该配置修改提交到 `AmnisDemo/main`，避免远端旧配置将 API 转发到原服务。不要使用旧的 `prepare:deploy` 脚本，它会改写登录流程，且不适合包含这些视频的完整发布。

前端最新生产发布为 `dpl_2mYwTV4pEpBN6NFyuc7rawEaS8FJ`，状态 `READY`，继续使用 https://amnisdemo.vercel.app。此次发布包含「名画漫游」颜溪的油画风格形象与「童话秘境」露米的童话仙子形象，地图全身照和对话半身照均由各自同一张生成原图裁切，数字人使用与预览一致的场景参考图。地图取图失败而页面已显示备用 SVG 场景时，数字人参考图也使用当前显示的备用场景；三张童话地图的参考图合成均已验证。Railway 的本轮数字人修复通过本地后端副本手动发布，最终发布为 `7950c4b6-dca5-4182-a5bd-c214f496ab31`，状态 `SUCCESS`；此次形象更新复用该后端。

数字人修复尚未提交 GitHub。后续通过仓库自动发布前，还需包含 `server/npc-reference.js`、`server/vidu-fetch.js`、`server/conversation.js` 的参考图与传输改动及当前部署配置，否则会恢复旧的 base64 创建请求。

颜溪与露米的形象更新同样尚未提交 GitHub。自动发布前还需同步 `src/config/npcs.js`、`src/npc-reference.js`、`src/assets/styled-npc-generation.json` 和四张 `styled-npc-*-map.webp` / `styled-npc-*-portrait.webp`；两张生成原图保留在本地素材目录。生产地址的首页、JavaScript 包和四张新 WebP 已逐字节核对与本地发布包一致。

`api/` 不作为 Vercel 函数发布。登录 Cookie 不指定 Domain，由浏览器保存在前端域名，使用 HttpOnly、Secure、SameSite=Lax；无需第三方 Cookie 或跨站 Cookie 授权。

世界语音指令的 HTTP `/api/world-voice` 同样经前端转发，流式识别 WebSocket `/__world-voice` 直接连接 `VITE_API_BASE_URL` 指定的 Railway 后端。复用现有 `VOLC_SPEECH_APP_ID` / `VOLC_SPEECH_ACCESS_TOKEN`，ASR 资源默认 `volc.seedasr.sauc.duration`（可用 `VOLC_ASR_RESOURCE_ID` 覆盖）。浏览器仅拿到 30 秒内可用、只能使用一次的连接凭据。ASR 可独立识别；语音文字要驱动实时画面，场景还需要有效的 Seed World 绑定、官方 SDK 与已连接的世界会话。

## 连接保护

后端校验精确来源、JSON 类型和请求频率。额外前端域名必须明确加入 `ALLOWED_ORIGINS`，多个来源用逗号分隔。

NPC 优先使用 Vidu WebSocket 直连，避免回复音频经海外后端中转；直连握手失败或 8 秒内未打开时，自动使用 Railway 签名中转。`NPC_SOCKET_MODE=relay` 可直接使用中转。`LIVE_SOCKET_MODE` 只控制“我的形象”Editing 流。中转只支持固定 Vidu 路径，签名绑定直播 ID、临时会话凭据和到期时间，每 5 秒发送浏览器侧心跳，不转发浏览器 Cookie 或任意目标 URL。浏览器仅获得短时 RTC Token 与单场直播凭据，服务主密钥不进入前端资源。

NPC 创建在 Railway 上使用临时参考图 URL：浏览器仍提交与当前会话哈希绑定的 JPEG，后端校验后只在内存中保留两分钟，通过 192 位随机凭据提供给 Vidu。URL 必须直接指向 Railway 公共来源；本次验证中，经 Vercel 转发的取图地址会使 Vidu 创建请求等待至超时。创建请求仅发送 URL，画面内容和本地预览保持一致。最多同时保留 40 张参考图，取图不缓存；创建等其他对话操作仍需登录。该方式目前要求 Railway 单副本；增加副本时需改用共享的临时对象存储。未设置 `NPC_REFERENCE_BASE_URL` 的本地开发继续使用原有 base64 方式。

启用参考图 URL 后，数字人创建使用 Node HTTPS 客户端与 512 字节 TLS 数据块，支持 gzip 响应并保留证书校验；创建请求最多等待 60 秒。这是针对 Railway 到国内 Vidu 接口出现的大数据块传输超时的修复，仅替换数字人创建的传输。本地未启用该设置时继续使用标准 fetch。

登录通过 `/api/auth` 校验服务端环境变量，7 天会话用于保护 NPC 对话与角色预览。原账号继续通过 `AUTH_USERNAME`、`AUTH_PASSWORD` 配置，可在 `AUTH_ADDITIONAL_USERS_JSON` 中添加更多账号。生产环境必须配置账号和 `AUTH_SESSION_SECRET`，否则登录返回 503。额外账号 JSON 无效或与原账号重名时，登录服务拒绝启动登录。每个会话校验自己的账号和密码版本；添加账号不影响已有会话，修改或删除某个账号只使该账号的旧会话失效，修改会话密钥使全部会话失效。退出登录清除浏览器 Cookie。已有签名直播停止请求仍允许执行以释放资源。

当前登录支持多个配置账号，不包含注册、账户管理界面或费用额度。账号显示各自用户名；浏览器本地的照片和角色选择仍按当前浏览器保存，没有按登录账号隔离。

## 上线验证

新形象发布的线上检查已通过登录、世界入口、场景参考图准备，以及首页、JavaScript 和四张 WebP 的内容核对。「童话秘境」的地图取图接口返回 502 时，参考图已能使用页面的备用场景正常生成。「名画漫游」颜溪与「童话秘境」露米均通过正常前端转发路径的实时对话检查：prepare、avatar、start、stop 均返回 200，视频持续播放，欢迎语字幕及送往 Vidu 的 PCM 音频正常，无页面 JavaScript 错误。「清宫一梦」的同路径对照检查也通过。创建请求曾间歇返回 502，两位角色直达 Railway 的对照检查及随后的正常路径复测均成功；这些结果不足以证明失败来自 Vercel 转发，尚未修改后端或增加自动创建重试。检查覆盖欢迎语与加载、关闭流程，未覆盖用户实际多轮语音问答；第三方创建偶发失败仍可使用界面的「重新连入对话」。

2026-11-15 已验证独立生产地址：后端健康检查、CORS 预检、未登录 401、前端实际登录及刷新会话、同源角色 JPEG、退出登录均通过。全部 25 个视频返回 200，分段读取返回 206；浏览器中「清宫一梦 → 太和殿前」实际播放且未静音，REC 与 NPC 彩蛋可见，主动结束和再次探索通过，未发现页面 JavaScript 错误。服务凭据未出现在前端构建产物中。

数字人修复的最终发布已在真实 Chrome 中验证「清宫一梦」与「云海仙途」：prepare、avatar、StartVoiceChat、StopVoiceChat 均返回 200，Vidu WebSocket 初始化成功，RTC 视频首帧到达并持续播放，NPC 欢迎语字幕与送往 Vidu 的 PCM 音频均到达。清宫一梦重新进入对话也通过。最终后端不保留临时诊断代码。摄像头角色替换与玩家实际多轮语音问答未包含在本次数字人加载验证中，仍需按以下流程检查。

`/healthz` 必须返回 JSON `{"status":"ok"}`，不能返回 HTML。它只能证明后端运行，第三方连接还需要单独验证：

- 从前端来源进行 OPTIONS 预检，应返回 204 和正确 CORS 来源。
- 未登录访问 `/api/editing?theme=qing&gender=female` 应返回 401。
- 从前端登录后刷新仍保持会话，设计图返回角色 JPEG，退出后重新显示登录页。
- 验证 NPC 会话创建、语音启动、Vidu 直连初始化与 RTC 视频首帧，并持续多轮对话确认没有自动断连。
- 验证摄像头角色替换、桌面和手机布局，以及关闭预览后的会话与设备释放。

Node 启动或接口返回缺少配置时，检查 Railway Variables。接口返回 HTML 或 OPTIONS 405 时，检查服务是否仍在静态托管模式，以及部署是否使用了正确的新提交。
