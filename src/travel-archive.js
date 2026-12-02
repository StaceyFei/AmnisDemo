// Keep authored theme/world identities separate from the model's map identity.
// Old records have no theme: their original world name remains their source.
export function memorySource(item) {
  const themeKey = item.themeId ? `theme:${item.themeId}` : item.themeTitle ? `title:${item.themeTitle}` : 'independent';
  const themeTitle = item.themeTitle || (item.themeId ? '未命名主题' : '独立世界');
  const worldTitle = item.worldTitle === item.themeTitle && item.worldLocation
    ? item.worldLocation : item.worldTitle || item.worldLocation || '未命名世界';
  const worldKey = JSON.stringify([themeKey, item.worldId || worldTitle]);
  const sourceLabel = themeKey === 'independent' ? worldTitle : `${themeTitle} · ${worldTitle}`;
  const routeLabel = [item.chapter, item.branchTitle || (item.branchId ? '未命名路线' : '')].filter(Boolean).join(' · ');
  return { themeKey, themeTitle, worldKey, worldTitle, sourceLabel, routeLabel };
}

export function memoryMetadata(world, scene, branch) {
  return {
    worldId: world.id, worldTitle: world.title, worldLocation: world.location,
    scene, spot: world.spots[scene],
    ...(world.themeId ? { themeId: world.themeId, themeTitle: world.themeTitle, chapter: world.chapter } : {}),
    ...(branch ? { branchId: branch.id, branchTitle: branch.title } : {}),
  };
}

export function archiveView(records, filters) {
  const all = records.map(item => ({ ...item, ...memorySource(item) })).sort((a, b) => b.createdAt - a.createdAt);
  const themes = new Map();
  all.forEach(item => {
    if (!themes.has(item.themeKey)) themes.set(item.themeKey, { key: item.themeKey, title: item.themeTitle, count: 0 });
    themes.get(item.themeKey).count++;
  });
  if (filters.theme && !themes.has(filters.theme)) { filters.theme = ''; filters.world = ''; }
  const inTheme = all.filter(item => !filters.theme || item.themeKey === filters.theme);
  const worlds = new Map();
  inTheme.forEach(item => {
    if (!worlds.has(item.worldKey)) worlds.set(item.worldKey, {
      key: item.worldKey, title: filters.theme ? item.worldTitle : item.sourceLabel, count: 0,
    });
    worlds.get(item.worldKey).count++;
  });
  if (filters.world && !worlds.has(filters.world)) filters.world = '';
  const list = inTheme.filter(item => !filters.world || item.worldKey === filters.world);
  const groups = new Map();
  list.forEach(item => {
    const date = new Date(item.createdAt);
    const day = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
    const key = JSON.stringify([day, item.worldKey, item.scene, item.spot, item.chapter, item.branchId, item.branchTitle]);
    if (!groups.has(key)) groups.set(key, { day, date, id: `memory-stop-${item.id}`, items: [] });
    groups.get(key).items.push(item);
  });
  return { all, themes: [...themes.values()], worlds: [...worlds.values()], list, stops: [...groups.values()] };
}
