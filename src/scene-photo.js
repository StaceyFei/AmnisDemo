import { toBlob } from 'html-to-image';
import { apiURL } from './backend.js';

const embeddedImages = new Map();
async function embeddableImage(source) {
  if (embeddedImages.has(source)) return embeddedImages.get(source);
  const url = new URL(source, location.href);
  let resource = source;
  if (url.hostname === 'copilot-cn.bytedance.net' && url.pathname === '/api/ide/v1/text_to_image') {
    resource = apiURL(`/api/scene-image?${url.searchParams}`);
  }
  const response = await fetch(resource, { signal: AbortSignal.timeout(25000) });
  if (!response.ok) throw new Error('场景图片读取失败，请稍后再拍照。');
  const blob = await response.blob();
  if (!blob.type.startsWith('image/')) throw new Error('场景图片读取失败，请稍后再拍照。');
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('场景图片读取失败。'));
    reader.readAsDataURL(blob);
  });
  // Keep only a few recent scenes in memory.
  if (embeddedImages.size >= 6) embeddedImages.delete(embeddedImages.keys().next().value);
  embeddedImages.set(source, dataUrl);
  return dataUrl;
}

// Only scenery and character artwork belong in a travel photo.
export function scenePhotoFilter(stage, { backgroundOnly = false } = {}) {
  return node => {
    if (!(node instanceof Element)) return true;
    if (node.matches('.npc-name, .npc-approach-hint, .art-address, .character-caption')) return false;
    if (node instanceof HTMLImageElement && node.style.display === 'none') return false;
    if (node.parentElement === stage) {
      return node.matches(backgroundOnly ? '.game-scene-view, .game-scene-shade' : '.game-scene-view, .game-scene-shade, .npc-presence, .follow-player');
    }
    return true;
  };
}

export async function captureScenePhoto(stage, { backgroundOnly = false, pixelRatio = Math.min(window.devicePixelRatio || 1, 2) } = {}) {
  if (!stage?.isConnected) throw new Error('请进入世界后再拍照。');
  if (stage.classList.contains('seed-has-frame')) {
    const video = stage.querySelector('.seed-world-view video');
    if (!video || video.readyState < 2 || !video.videoWidth) throw new Error('实时画面尚未准备好，请稍后再拍照。');
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(stage.clientWidth * pixelRatio);
    canvas.height = Math.round(stage.clientHeight * pixelRatio);
    const scale = Math.max(canvas.width / video.videoWidth, canvas.height / video.videoHeight);
    const width = video.videoWidth * scale, height = video.videoHeight * scale;
    try {
      canvas.getContext('2d').drawImage(video, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', .9));
      if (!blob?.size) throw new Error('Empty frame');
      return blob;
    } catch { throw new Error('实时画面暂时无法导出，请稍后重试。'); }
  }
  // Let the existing scene image finish loading or switch to its drawn fallback.
  let timeout;
  try {
    await Promise.race([
      Promise.all([...stage.querySelectorAll('.game-scene-view img')]
        .filter(image => image.style.display !== 'none')
        .map(image => image.decode().catch(() => {}))),
      new Promise((_, reject) => { timeout = setTimeout(() => reject(new Error('场景仍在加载，请稍后再拍照。')), 8000); }),
    ]);
  } finally { clearTimeout(timeout); }
  if (!stage.isConnected) throw new Error('请进入世界后再拍照。');
  const images = [...stage.querySelectorAll('.game-scene-view img')].filter(image => image.style.display !== 'none');
  const prepared = await Promise.all(images.map(async image => ({
    image, source: image.getAttribute('src'), dataUrl: await embeddableImage(image.currentSrc || image.src),
  })));
  if (!stage.isConnected) throw new Error('请进入世界后再拍照。');
  try {
    // Same pixels, embedded locally: no external URL remains in the exported SVG.
    for (const { image, dataUrl } of prepared) image.src = dataUrl;
    await Promise.all(prepared.map(({ image }) => image.decode()));
    const blob = await toBlob(stage, {
    filter: scenePhotoFilter(stage, { backgroundOnly }),
    pixelRatio,
    skipFonts: true,
    onImageErrorHandler: () => { throw new Error('场景图片暂时无法导出，请稍后重试。'); },
    // SVG gradients inherit character colors from CSS custom properties.
    includeStyleProperties: [...new Set([
      ...getComputedStyle(document.documentElement),
      ...getComputedStyle(stage),
      ...getComputedStyle(stage.querySelector('.follow-player') || stage),
    ])],
    style: { cursor: 'default', outline: 'none' },
    });
    if (!blob?.size) throw new Error('场景照片未能生成，请重试。');
    return blob;
  } finally {
    for (const { image, source } of prepared) {
      if (source === null) image.removeAttribute('src');
      else image.setAttribute('src', source);
    }
  }
}
