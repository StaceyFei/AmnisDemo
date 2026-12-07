import { apiURL } from './backend.js';

const loaded = new Map();
// Prepare independently while selection feedback and its response play.
export function prepareDramaDeparture(branch) {
  if (!branch?.source || !branch?.blessingSource || !branch?.poster) return Promise.reject(new Error('路线素材尚未准备好'));
  const key = branch.source;
  if (loaded.has(key)) return loaded.get(key);
  const assets = [[branch.source, 'video/'], [branch.poster, 'image/'],
    ...branch.responseSource ? [[branch.responseSource, 'audio/']] : []];
  const preparation = Promise.all(assets.map(async ([url, type]) => {
    const response = await fetch(url, { cache: 'force-cache', signal: AbortSignal.timeout(30000) });
    if (!response.ok) throw new Error('路线素材加载失败，请重新选择');
    const blob = await response.blob();
    if (!blob.size || !blob.type.startsWith(type)) throw new Error('路线素材无效，请重新选择');
  })).catch(error => { loaded.delete(key); throw error; });
  // Destination warmup is independent of the already-authored departure film.
  // Exploration performs its own availability check when the film finishes.
  void (async () => {
    const [worldId, scene] = branch.worldKey.split(':');
    const query = new URLSearchParams({ worldId, scene });
    const response = await fetch(apiURL(`/api/seed-world?${query}`), { signal: AbortSignal.timeout(30000) });
    const world = await response.json();
    if (!response.ok || world.bound && !world.available) throw new Error(world.error || '目的地世界尚未准备好，请稍后重试');
    // An unbound scene uses the existing local preview. Never invent a World ID.
    if (world.available) await import('@volcengine/seed-world');
  })().catch(() => {});
  loaded.set(key, preparation);
  return preparation;
}
