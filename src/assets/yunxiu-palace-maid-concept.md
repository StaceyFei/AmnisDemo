# 云岫 · 清宫宫女形象草案

历史用途：确认旧版角色形象，作为地图人物与对话数字人的统一参考。2026-12-08 已清理不再读取的原始 JPG、合成参考 JPG 与绿幕 PNG，保留透明立绘、背景、首帧与远端资产记录；以下为当时的设计与绑定说明，当前素材以主题配置为准。

透明版本：`yunxiu-palace-maid-concept.png`，1536 × 2752，RGBA。由生成的 JPG 抠图并处理边缘，背景为真实透明通道。

地图版本：`yunxiu-map.png`，491 × 1536，RGBA。裁去透明留白后缩小尺寸，供清宫探索人物使用；按人物脚底对齐场景落点。对话界面等待实际数字人首帧，不显示另一张静态立绘。

Vidu 数字人：当前使用 `yunxiu-imperial-garden-reference.jpg`，2560 × 1440，云岫原有透明立绘与御花园背景合成，原角色的脸、服装与头饰保持不变。Vidu 资产 `1016202871508574208`，处理状态 `success`，清宫世界 `qing` 绑定 `render_mode: "scene"`，直接展示带背景的视频。

合成构图：人物居中，人物高度为画面高度的 80%，顶部留白约 6%，头饰和鞋履完整入镜，脚底增加轻微接触阴影，下方留出字幕空间。背景由 `yunxiu-imperial-garden-background.jpg` 提供，生成参数保存在 `yunxiu-imperial-garden-generation.json`。资产信息保存在 `yunxiu-vidu-garden-avatar.json`。人物与背景一并上传，不启用绿幕抠色。

历史方案：透明 PNG 资产 `1016183452971577344` 与绿幕资产 `1016192774283730944` 保留记录，均不再绑定到当前清宫对话。

形象方向：成年年轻宫女，温柔自然；淡青旗装、象牙白领口、少量海棠刺绣；简洁两把头、小海棠花簪与玉簪。正面全身，双脚完整入镜，暖白纯底，方便后续抠图。

生成服务：方舟 Seedream 5.0 Pro，节点 `ep-20260708213403-gzt6b`。

生成参数：`size=1536x2752`，`watermark=false`，单张竖版全身图。

生成提示词：

```text
A single original young adult Chinese Qing dynasty palace maid Yunxiu, full body front facing character reference, head and both feet completely in frame, gentle oval face, warm brown eyes looking at viewer, subtle friendly smile, natural facial proportions. Neat black hair in a modest authentic Manchu liangbatou hairstyle with one small dusty pink silk crabapple flower and a simple jade hairpin, tiny pearl drop earrings. Pale celadon green ankle length Qing dynasty Manchu banner robe, straight modest silhouette, long sleeves, ivory standing collar, traditional right side overlapping closure and delicate cloth knot buttons, restrained ivory and blush crabapple embroidery along cuffs and hem, flat embroidered cloth shoes. Hands loosely folded at waist, graceful relaxed posture. A modest palace attendant, no imperial crown, no dragon robe, no extravagant jewelry, no fantasy hanfu, no flowing loose hair. High quality cinematic semi realistic hand painted animated film character, detailed expressive face, realistic silk fabric texture, smooth clean contours, soft warm studio light, cohesive celadon ivory dusty rose colors, centered full length portrait on a plain warm ivory background, faint soft contact shadow under feet, one person only, no props, no palace scenery, no lettering, no watermark, no logo.
```
