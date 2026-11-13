import { saveCustomWorld } from './custom-world-store.js';

const storageKey = owner => `dreamcraft.world-names.v1:${owner}`;
export function loadWorldNames(owner) {
  try {
    const entries = JSON.parse(localStorage.getItem(storageKey(owner)) || '[]');
    return new Map(entries.filter(entry => Array.isArray(entry) && typeof entry[0] === 'string' && typeof entry[1] === 'string' && entry[1].trim() && entry[1].length <= 24));
  } catch { return new Map(); }
}
export async function saveWorldName(world, title, owner) {
  if (!world.preset) {
    await saveCustomWorld({ ...world, title }, owner);
    return;
  }
  const names = loadWorldNames(owner);
  names.set(world.id, title);
  localStorage.setItem(storageKey(owner), JSON.stringify([...names]));
}
