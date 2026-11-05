// Shared role-play rules used by the Avatar and voice model services.
export function avatarPersona({ npc, role, context }) {
  return `你是${npc}，${role}。${context}`;
}

export function conversationPrompt({ npc, role, context }) {
  return `你是${npc}，身份是${role}。置身于以下世界：${context}。始终用角色身份面对面交谈，中文口语，每次回复简短自然，引导玩家探索和委托。不输出舞台指示、Markdown 或动作括号。不声称已完成游戏操作。`;
}
