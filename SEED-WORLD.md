# Seed World 接入

业务后端继续使用 Node；`server/seed-world.py` 通过 Python 方舟 SDK 创建会话。浏览器通过官方 `SeeWorld` SDK 接收画面和发送键鼠、文本指令。Ark 主密钥只放在后端。

当前接入代码已准备，但真实服务尚未验证：2026-11-11 查询公共 npm 源，`@volcengine/seed-world` 返回 404；公开方舟 Python runtime 5.0.57 不包含 `seed_world`。需要服务方发布或提供对应安装包。不能用公开旧版 SDK 代替。

## 安装与配置

获得官方 npm 源或安装包后，在项目根目录执行服务方提供的安装命令，包名为 `@volcengine/seed-world`。Vite 会自动使用安装后的真实包。若服务方提供可直接在浏览器运行的 ESM 文件，也可配置 `VITE_SEED_WORLD_SDK_URL` 为该文件的 HTTPS 地址；其中的相对依赖也必须可访问。此地址是公开代码地址，不要填写密钥或登录凭据。

本地建立 Python 虚拟环境，安装服务方明确支持 `Ark.seed_world` 的版本，再配置：

```env
ARK_API_KEY=在后端配置
SEED_WORLD_PYTHON=/虚拟环境绝对路径/bin/python
SEED_WORLD_BINDINGS_JSON={"palace:0":"w_sbmx7wzmh6grsn"}
```

以上世界 ID 来自提供的控制台截图，需要确认它仍可复用。`palace:0` 对应云顶天宫第一张地图；其他场景分别用 `世界ID:地图序号` 绑定。序号从 0 开始。前端不能指定任意供应商世界 ID。尚未绑定的场景继续使用原有场景展示。

Railway Dockerfile 增加了 Python 虚拟环境。构建时将 `SEED_WORLD_PYTHON_PACKAGE` 设置为服务方确认的版本说明符或可公开下载的 wheel 地址。默认不安装未知版本，接口会明确返回未就绪。不要把私有包下载凭据写进 Dockerfile 或提交到仓库。安装包访问需要认证时，应使用平台支持的构建 secret。仅设置运行时变量不会自动为镜像安装依赖。

Vercel 继续构建前端，通过现有 `/api/*` 转发访问 Railway。此 Python 子进程适配器部署在 Railway，不发布为 Vercel Node 函数。

## 接口与交互

- 登录后 `GET /api/seed-world?worldId=palace&scene=0` 查询绑定与 SDK 配置。此检查不会创建付费会话，也不查询远端世界状态。
- 用户点击「进入实时世界」，客户端先加载 SDK、检查浏览器支持，然后 `POST /api/seed-world`，正文为 `{"action":"start","worldId":"palace","scene":0}`。
- 后端先检查 `worlds.get(...).status` 为 `succeeded`，再调用 `sessions.create(world_id=..., max_duration=60)`，原样返回 `to_client_connection().to_dict()`，响应不缓存。
- 客户端挂载视频、订阅事件，再 `connect()`。首帧到达前保留原场景图片；连接失败展示错误，用户可手动重试。
- 实时模式使用第一人称和 SDK 键鼠输入，支持鼠标视线开关和文本指令。原有四种图片视角及模拟移动控件在实时模式下隐藏。
- 打开地图、形象或对话面板时释放输入绑定，关闭面板后重新绑定。面板重绘保留同一个视频容器和会话。
- 切换地图、离开探索页、退出登录、关闭页面或结束体验时执行输入解绑、事件取消、`close()` 与 `dispose()`。关闭页面时不能保证网络请求成功，服务端的 60 秒会话上限仍适用。
- 实时拍照截取当前视频画面；NPC 是 DreamCraft 对话入口，未嵌入 Seed World 生成场景，也不会出现在这张视频截图里。

不自动执行约 15 分钟的离线 `worlds.create()`，也不保存用户贴出的临时签名首帧 URL。世界失效后，在控制台重新生成并更新后端绑定。7 天世界复用和 15 分钟临时凭据有效期来自提供的示例，仍需服务方确认。

## 验证边界

已通过生产前端构建、现有对话协议和浏览器回归检查。使用临时 Python/浏览器 SDK 模拟完成了真实 Node/Python 桥接、鉴权、来源与参数限制、原样凭据转发，以及视频挂载、文本指令、视线开关、面板重绘、输入暂停、NPC 入口、视频拍照、地图切换、连接失败、远端结束事件、浏览器不支持、创建中退出与退出登录的检查。临时模拟代码已移除。

这些结果验证接入流程。真实推流、远端键鼠运动和服务端关闭结果，需要官方 SDK、有效世界及有权限的 Ark Key 后实测。
