// The model can signal an introduction with show_branch_options. Recognize
// common equivalent wording too, so a missed tool call cannot hide the cards.
// This is about offering routes, never about deciding a route for the player.
export function introducesDramaRoutes(text, branches) {
  const clauses = String(text || '')
    .replace(/“[^”]*”|「[^」]*」|"[^"]*"/g, '')
    .split(/[。！？!?；;\n]/)
    .filter(clause => !/(?:先|暂时|现在)?(?:不|别|不用|无需|不要|不必).{0,6}(?:介绍|选路|选择|推荐|讨论|说.{0,3}(?:路线|三条路))|没有.{0,6}(?:路|选择|去处|邀约)/.test(clause));
  return clauses.some(clause => {
    // "前面有三条不同的路可以走" and "宫中有三处邀约" are
    // introductions even before any proper destination name is spoken.
    if (/(?:有|分为|分别是|提供|可选|可走).{0,8}(?:三|3|两|2|几|多)(?:条|种|个|处)(?:不同的|可选的|修行的)?(?:路|去处|去路|选择|方向|目的地|邀约|安排)/.test(clause) ||
      /(?:这|眼前的?)(?:三|3)(?:条|个|处)(?:路|选择|去处|邀约)/.test(clause)) return true;
    if (/(?:你|您|道友|旅人|姑娘|少侠).{0,8}(?:想|愿|要|打算).{0,6}(?:先去哪里|去哪[里儿]|去何处|选哪|走哪|从哪|从何|了解哪|哪一?(?:条|处|个))/.test(clause) ||
      /(?:不妨|可以|要不|请).{0,5}(?:先)?(?:选一(?:条|处|个)|选择.{0,3}(?:路线|去处)|看看.{0,3}(?:路线|选项|卡片))/.test(clause)) return true;
    // Route lists may use short names ("仙门、秘境、御剑"). Require
    // two distinct destinations so merely answering about one cannot trigger.
    const mentioned = branches.filter(branch => [branch.title, branch.choiceTitle,
      branch.title?.slice(0, 2)].filter(Boolean).some(name => clause.includes(name)));
    return mentioned.length >= 2;
  });
}
