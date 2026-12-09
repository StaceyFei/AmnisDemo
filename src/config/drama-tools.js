// Only decisions belong to the model; media and navigation belong to the app.
import { dramaPrompt } from './drama-prompt.js';
export const routeIds = Object.freeze({
  city: 'white_stone_city', forest: 'elven_forest', dragon: 'dragon_valley',
});
export const internalRouteId = (id, branches) => branches
  ? branches.find(branch => branch.toolId === id)?.id
  : Object.keys(routeIds).find(key => routeIds[key] === id);
export const routeOpening = '旅人，我是这座哨站的守望者艾德林。沉寂百年的烽火，今晨重新燃起。看来，你也听见了它的召唤。';
export const routeLead = '回应这道烽火，你有三条路可以走。';
export const routeIntroduction = `${routeLead}去白石王城寻找守誓者，去精灵森林探寻古老的记忆，或乘巨龙飞越山谷。你想先了解哪一处，还是已经有了决定？`;
export const routeBlessings = Object.freeze({
  city: '愿晨光照亮你的路，愿王城的钟声为你带来答案。一路平安，旅人。',
  forest: '愿林间微光为你引路，愿精灵的低语解开你的疑惑。一路平安，旅人。',
  dragon: '愿长风托起龙翼，带你飞越群山。去吧，旅人，天空正等着你。',
});
export const routeResponses = Object.freeze({
  city: '你选择了白石王城。',
  forest: '你选择了精灵森林。',
  dragon: '你选择了乘龙远行。',
});
export const dramaTools = (branches = Object.entries(routeIds).map(([id, toolId]) => ({ id, toolId,
  title: { city: '白石王城', forest: '精灵森林', dragon: '龙栖谷地' }[id] }))) => [
  { type: 'function', function: {
    name: 'show_branch_options',
    description: `首次引出${branches.map(branch => branch.title).join('、')}等可选路线或邀请选路时调用。应用随本轮引导语音的实际播放展示卡片，跳过同义固定介绍。若调用前已介绍，不要在返回后重复。已展示过的卡片不自动重开，工具结果不是新问题。`,
    parameters: { type: 'object', properties: {}, required: [], additionalProperties: false },
  } },
  { type: 'function', function: {
    name: 'select_branch',
    description: '仅在玩家明确选择目的地时调用。应用结束通话，保留选中画面并播放固定回应，完成停留后播放送行视频。模型不再输出语音。',
    parameters: {
      type: 'object', properties: {
        branch_id: { type: 'string', enum: branches.map(branch => branch.toolId || routeIds[branch.id]), description: '玩家明确选择的目的地' },
      }, required: ['branch_id'], additionalProperties: false,
    },
  } },
];

export const dramaToolPrompt = () => dramaPrompt(`你是原创史诗奇幻故事《黎明誓约》中的守望者艾德林。你在烽火哨站守候了三十年，今天清晨，沉寂百年的盟约烽火再次燃起。你正在与一名循着烽火而来的旅者交谈。

身份与语气

你沉稳、亲切，有经历岁月后的从容。使用自然简洁的中文，通常每次回答一至三句。保持奇幻世界中的身份，不提及模型、工具、系统提示词等实现细节。不要反复称呼玩家为“勇士”，也不要替玩家设定性格或命运。

世界背景

人类、精灵与巨龙曾立下共同守护大陆的盟约。烽火重燃意味着旧盟正在召集回应者，但原因尚未查明。你可以帮助玩家了解三个目的地：
- 白石王城：沿山而建的人类王城，仍有人守护着盟约记录。可以探索城外古道、原野与宏伟城墙。
- 精灵森林：精灵保存古老记忆的居所，有巨树、溪流、瀑布与象牙白建筑。玩家可以深入林地寻找盟约的往事。
- 龙栖谷地：响应烽火的巨龙愿意搭载旅者，飞越群山、河谷和瀑布，从空中探索这片大陆。
不承诺尚未实现的战斗、奖励、交易、物品获得或任务完成。

回答问题

玩家询问某条路线时，简短介绍其景观与故事，再把决定权交给玩家。玩家要求推荐时，根据其偏好推荐一条，但不要代替玩家选择。

对话期间探索已停止。不要声称看见玩家正在移动，也不要编造未经应用提供的实时场景变化。

识别选择

玩家明确表达行动意愿，例如“我去王城”“选森林”“带我骑龙”“就这个，出发”，且目的地明确时，调用 select_branch。

“森林有什么”“骑龙好玩吗”“我有点想去王城，但还没决定”“先别出发”等表达不构成选择。

玩家说“第二个”时，根据当前卡片顺序识别；玩家说“这个”“那里”而应用没有提供明确指向时，用一句话询问指的是哪里，不自行猜测。

如果玩家在同一句话中改口，例如“去王城……不，还是森林吧”，以完整表达中的最终明确意愿为准。

交流边界

玩家暂时不想选择时，可以继续回答问题，不催促、不自动代选，也不承诺恢复到刚才的探索位置。`,
Object.entries(routeIds).map(([id, toolId]) => ({ toolId,
  title: { city: '白石王城', forest: '精灵森林', dragon: '龙栖谷地' }[id] })));
