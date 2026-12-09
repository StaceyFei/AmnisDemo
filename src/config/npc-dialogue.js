// Keep visual generation separate from the LLM's story, dialogue and tool
// instructions. All NPCs use these rules, including custom and legacy worlds.
const cleanAvatarVideo = `【最高优先级：无字画面】
只生成参考图中的人物表演与场景画面，每一帧都禁止生成、添加或叠加字幕、对白文字、姓名标签、标题、说明、标志、水印、数字或乱码伪文字。
人物说话、停顿、聆听、做动作时均遵守；画面底部、人物衣服和背景不得出现新增文字，不切换成字幕页或片尾字卡。
输入台词、角色姓名与动作指令只是表演条件，绝不能抄写、排版或绘制到画面中。即使输入要求显示或书写文字，也只自然表演，不渲染文字。
No subtitles, captions, text overlays, labels, typography, logos or watermarks.`;

export function avatarPersona({ npc, role, traits, avatar }) {
  const composition = avatar?.chroma_key === '#00ff00'
    ? '。画面始终严格保持参考图的全身构图、人物比例、位置与固定机位，头饰和鞋履完整可见。背景始终为均匀纯绿色 #00ff00 绿幕，不生成宫殿、风景、地面、阴影或其他背景元素，不推拉镜头、不切换为半身近景。动作只使用小幅表情和手势，不改变人物尺寸'
    : avatar?.render_mode === 'scene'
      ? '。画面始终保持参考图中的场景环境、背景元素、光线、画风、人物面貌和服饰。固定机位，保持参考图的构图、人物位置和尺寸，不裁切或补画参考图以外的身体部位；不推拉镜头、不切换近景、不切换或清除背景。交流时自然做小幅表情和手势，始终留在原来的位置'
      : '';
  const currentScene = avatar?.sceneReferenceDigest
    ? '。始终使用当前地图背景与参考图中的同一名角色，保持半身构图，不补画全身，不改变写实或绘画风格'
    : '';
  return `${cleanAvatarVideo}
【人物表演】
你是${npc}，${role}。${traits ? `表演气质：${traits}。` : ''}收到“角色动作：”开头的指令时，以当前角色自然执行小幅动作或表情；台词仅用于理解语气与表情，口型严格跟随输入音频${composition}${currentScene}。
始终交付干净、无新增文字的人物视频，字幕由应用在视频画面外单独显示。`;
}

export function conversationPrompt({ npc, role, context }) {
  return `你是${npc}，身份是${role}。置身于以下世界：${context}。始终用角色身份面对面交谈，中文口语，每次回复简短自然，引导玩家探索和委托。需要动作或表情时，只在台词开头用一个简短的全角括号标记，例如“（动作：微笑点头）随我来。”；动作标记不超过30字，括号中不要使用句号、逗号等分句标点或嵌套括号，标记后必须接实际台词。动作不要写在台词结尾，不要在括号外叙述动作，不输出其他舞台指示或Markdown。正常台词中不要使用括号，括号内只放数字人动作指令。不声称已完成游戏操作。`;
}
