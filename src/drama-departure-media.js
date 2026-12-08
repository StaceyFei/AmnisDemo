import { prepareDramaPlayback } from './drama-playback.js';

const loaded = new Map();
// Prepare independently while selection feedback and its response play.
export function prepareDramaDeparture(branch, { signal } = {}) {
  if (!branch?.source || !(branch?.responseSource || branch?.blessingSource) || !branch?.poster) return Promise.reject(new Error('路线素材尚未准备好'));
  const buffering = branch.sourceKind === 'audio-sendoff' ? Promise.resolve() : prepareDramaPlayback(branch.source, signal);
  const key = branch.source;
  if (loaded.has(key)) return Promise.all([buffering, loaded.get(key)]);
  // The shared player loads films with byte ranges. Fetching a second full
  // copy here competes with playback and cannot populate its range buffer.
  const assets = [...branch.sourceKind === 'audio-sendoff' ? [[branch.source, 'audio/']] : [], [branch.poster, 'image/'],
    ...branch.departurePoster ? [[branch.departurePoster, 'image/']] : [],
  ];
  const preparation = Promise.all(assets.map(async ([url, type]) => {
    const response = await fetch(url, { cache: 'force-cache', signal: AbortSignal.timeout(30000) });
    if (!response.ok) throw new Error('路线素材加载失败，请重新选择');
    const blob = await response.blob();
    if (!blob.size || !blob.type.startsWith(type)) throw new Error('路线素材无效，请重新选择');
  })).catch(error => { loaded.delete(key); throw error; });
  loaded.set(key, preparation);
  return Promise.all([buffering, preparation]);
}
