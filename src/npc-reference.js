import { apiURL } from './backend.js';

const references = new WeakMap();
// Keep generated scenery readable by canvas without a cross-origin dependency.
export function npcBackgroundSource(source) {
  const url = new URL(source, location.href);
  if (url.origin === 'https://copilot-cn.bytedance.net' && url.pathname === '/api/ide/v1/text_to_image') {
    return apiURL(`/api/scene-image${url.search}`);
  }
  return url.href;
}

function loadImage(source) {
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

export async function createNpcSceneReference(root, backgroundSource, alive) {
  if (references.has(root)) return alive() ? references.get(root) : null;
  const waiting = root.querySelector('.npc-avatar-waiting');
  const portrait = waiting.querySelector('.npc-art');
  if (!portrait) throw new Error('当前角色的半身照尚未准备好');
  let portraitSource;
  if (portrait instanceof HTMLImageElement) portraitSource = portrait.src;
  else {
    const svg = portrait.cloneNode(true);
    svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    const bounds = svg.getAttribute('viewBox').split(/\s+/).map(Number);
    svg.setAttribute('width', bounds[2]);
    svg.setAttribute('height', bounds[3]);
    // SVG images must be embedded before drawing a self-contained reference.
    for (const node of svg.querySelectorAll('image')) {
      const response = await fetch(node.getAttribute('href'));
      if (!response.ok) throw new Error('角色半身照加载失败');
      const blob = await response.blob();
      node.setAttribute('href', await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result); reader.onerror = reject;
        reader.readAsDataURL(blob);
      }));
    }
    portraitSource = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
  }
  const [background, character] = await Promise.all([
    loadImage(npcBackgroundSource(backgroundSource)), loadImage(portraitSource),
  ]);
  if (!alive()) return null;
  const canvas = document.createElement('canvas');
  canvas.width = 640; canvas.height = 480;
  const context = canvas.getContext('2d');
  const backgroundScale = Math.max(640 / background.width, 480 / background.height);
  context.drawImage(background, (640 - background.width * backgroundScale) / 2,
    (480 - background.height * backgroundScale) / 2, background.width * backgroundScale, background.height * backgroundScale);
  const characterScale = Math.min(640 / character.width, 480 / character.height);
  context.drawImage(character, (640 - character.width * characterScale) / 2,
    480 - character.height * characterScale, character.width * characterScale, character.height * characterScale);
  const image = canvas.toDataURL('image/jpeg', .9);
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(image));
  if (!alive()) return null;
  const preview = await loadImage(image);
  if (!alive()) return null;
  preview.className = 'npc-avatar-first-frame';
  preview.alt = '';
  waiting.replaceChildren(preview);
  const reference = { image, digest: Array.from(new Uint8Array(digest), value => value.toString(16).padStart(2, '0')).join('') };
  references.set(root, reference);
  return reference;
}
