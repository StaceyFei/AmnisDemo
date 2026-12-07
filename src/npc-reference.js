import { apiURL } from './backend.js';

const references = new WeakMap();
const images = new Map(), composed = new Map();
function remember(cache, key, value, limit) {
  cache.delete(key);
  cache.set(key, value);
  if (cache.size > limit) cache.delete(cache.keys().next().value);
  return value;
}
async function sha256(data) {
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), value => value.toString(16).padStart(2, '0')).join('');
}
// Keep generated scenery readable by canvas without a cross-origin dependency.
export function npcBackgroundSource(source) {
  const url = new URL(source, location.href);
  if (url.origin === 'https://copilot-cn.bytedance.net' && url.pathname === '/api/ide/v1/text_to_image') {
    return apiURL(`/api/scene-image${url.search}`);
  }
  return url.href;
}

function decodeImage(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const timer = setTimeout(() => finish(new Error('角色参考画面加载超时，请重试')), 15000);
    function finish(error) {
      clearTimeout(timer);
      image.onload = image.onerror = null;
      error ? reject(error) : resolve(image);
    }
    image.onload = () => finish();
    image.onerror = () => finish(new Error('角色或地图图片加载失败，请重试'));
    image.src = source;
  });
}

function loadImage(source) {
  // Blob URLs are world snapshots: read their actual bytes each time, so a
  // reopened dialogue can reuse an identical picture even under a new URL.
  const snapshot = source.startsWith('blob:');
  if (!snapshot && images.has(source)) return images.get(source);
  const pending = (async () => {
    const response = await fetch(source, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error('角色或地图图片加载失败，请重试');
    const blob = await response.blob();
    const version = await sha256(await blob.arrayBuffer());
    const url = URL.createObjectURL(blob);
    try {
      const image = await decodeImage(url);
      return { image, version };
    } finally { URL.revokeObjectURL(url); }
  })().catch(error => {
    if (images.get(source) === pending) images.delete(source);
    throw error;
  });
  if (!snapshot) remember(images, source, pending, 12);
  return pending;
}

async function svgSource(element) {
  const svg = element.cloneNode(true);
  svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  const bounds = svg.getAttribute('viewBox').split(/\s+/).map(Number);
  svg.setAttribute('width', bounds[2]);
  svg.setAttribute('height', bounds[3]);
  for (const node of svg.querySelectorAll('image')) {
    const response = await fetch(node.getAttribute('href'));
    if (!response.ok) throw new Error('角色参考画面加载失败');
    node.setAttribute('href', await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result); reader.onerror = reject;
      response.blob().then(blob => reader.readAsDataURL(blob), reject);
    }));
  }
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
}

async function sceneBackground(root, source) {
  const displayed = root.querySelector('.npc-character-background');
  if (!displayed) return loadImage(npcBackgroundSource(source));
  if (!displayed.complete) {
    await new Promise(resolve => {
      const timer = setTimeout(finish, 15000);
      function finish() {
        clearTimeout(timer);
        displayed.removeEventListener('load', finish);
        displayed.removeEventListener('error', finish);
        resolve();
      }
      displayed.addEventListener('load', finish, { once: true });
      displayed.addEventListener('error', finish, { once: true });
    });
  }
  // Image failure switches the visible scene to an inline illustration.
  // Use those same pixels instead of requesting the failed source again.
  const fallback = displayed.parentElement.querySelector('.drawn-world svg');
  if (fallback && displayed.style.display === 'none') return loadImage(await svgSource(fallback));
  if (displayed.naturalWidth > 0 && displayed.style.display !== 'none') return loadImage(displayed.currentSrc || displayed.src);
  throw new Error('地图图片加载失败，请重试');
}

function referenceKey(identity, includesScene, background, character) {
  return JSON.stringify([identity.id, identity.characterId, identity.scene,
    includesScene, character.version, background?.version]);
}

async function composeReference(background, character, includesScene) {
  const canvas = document.createElement('canvas');
  if (includesScene) {
    // A scene portrait is already composed. Preserve its full frame instead
    // of cropping to 4:3 and cropping again in the dialogue's video surface.
    const scale = Math.min(1, 640 / Math.max(character.width, character.height));
    canvas.width = Math.max(1, Math.round(character.width * scale));
    canvas.height = Math.max(1, Math.round(character.height * scale));
  } else {
    canvas.width = 640; canvas.height = 480;
  }
  const context = canvas.getContext('2d');
  if (includesScene) {
    context.drawImage(character, 0, 0, canvas.width, canvas.height);
  } else {
    const backgroundWidth = background.naturalWidth, backgroundHeight = background.naturalHeight;
    const backgroundScale = Math.max(640 / backgroundWidth, 480 / backgroundHeight);
    context.drawImage(background, (640 - backgroundWidth * backgroundScale) / 2,
      (480 - backgroundHeight * backgroundScale) / 2, backgroundWidth * backgroundScale, backgroundHeight * backgroundScale);
    const characterScale = Math.min(640 / character.width, 480 / character.height);
    context.drawImage(character, (640 - character.width * characterScale) / 2,
      480 - character.height * characterScale, character.width * characterScale, character.height * characterScale);
  }
  const image = canvas.toDataURL('image/jpeg', .9);
  return { image, digest: await sha256(new TextEncoder().encode(image)) };
}

function cachedReference(identity, includesScene, background, character) {
  const key = referenceKey(identity, includesScene, background, character);
  if (composed.has(key)) return composed.get(key);
  const pending = composeReference(background?.image, character.image, includesScene).catch(error => {
    if (composed.get(key) === pending) composed.delete(key);
    throw error;
  });
  return remember(composed, key, pending, 16);
}

export async function preloadNpcSceneReference(world) {
  const [character] = await Promise.all([
    world.portraitSource ? loadImage(world.portraitSource) : null,
    world.portraitIncludesScene || !world.backgroundSource ? null : loadImage(npcBackgroundSource(world.backgroundSource)),
  ]);
  // Authored scene portraits can be fully prepared before the dialog exists.
  // Live world snapshots must be composed from the frame actually displayed.
  if (character && world.portraitIncludesScene) await cachedReference(world, true, null, character);
}

export async function createNpcSceneReference(root, backgroundSource, alive, { includesScene = false, identity = {} } = {}) {
  if (references.has(root)) return alive() ? references.get(root) : null;
  const waiting = root.querySelector('.npc-avatar-waiting');
  const portrait = waiting.querySelector('.npc-art');
  if (!portrait) throw new Error('当前角色的半身照尚未准备好');
  const portraitSource = portrait instanceof HTMLImageElement ? portrait.currentSrc || portrait.src : await svgSource(portrait);
  const [background, character] = await Promise.all([
    includesScene ? null : sceneBackground(root, backgroundSource), loadImage(portraitSource),
  ]);
  if (!alive()) return null;
  const reference = await cachedReference(identity, includesScene, background, character);
  if (!alive()) return null;
  const preview = await decodeImage(reference.image);
  if (!alive()) return null;
  preview.className = 'npc-avatar-first-frame';
  preview.alt = '';
  waiting.replaceChildren(preview);
  references.set(root, reference);
  return reference;
}
