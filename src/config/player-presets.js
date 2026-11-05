// Player appearance defaults for world configurations without an explicit player field.
export const playerPresets = {
  space: { appearance: ['星舰旅人', '行星勘探员', '深空领航员'], accessory: ['不佩戴', '星航徽章', '通讯模块'] },
  apocalypse: { appearance: ['避难所居民', '废土游侠', '救援先锋'], accessory: ['不佩戴', '幸存者铭牌', '肩挂对讲机'] },
  qing: { appearance: ['宫苑佳人', '清雅公子', '江湖来客'], accessory: ['不佩戴', '玉石璎珞', '海棠胸饰'] },
  baker: { appearance: ['伦敦淑女', '英伦绅士', '街巷旅人'], accessory: ['不佩戴', '怀表链', '复古圆框眼镜'] },
  palace: { appearance: ['摸金探险者', '机关勘察员', '雪山领路人'], accessory: ['不佩戴', '罗盘挂坠', '攀登绳扣'] },
  shanhai: { appearance: ['青莲灵修', '月白剑仙', '山海御灵师'], accessory: ['不佩戴', '灵玉佩', '本命剑穗'] },
};

export function presetsFor(world) {
  return world.player || playerPresets[world.theme] || playerPresets.qing;
}
