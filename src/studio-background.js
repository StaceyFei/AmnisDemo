import segmentationModelUrl from './assets/selfie-segmenter.tflite?url';
import wasmLoaderPath from '@mediapipe/tasks-vision/vision_wasm_internal.js?url';
import wasmBinaryPath from '@mediapipe/tasks-vision/vision_wasm_internal.wasm?url';
import { captureScenePhoto } from './scene-photo.js';

let modelAssets;
const backgrounds = new Map();
function loadBackground(source) {
  if (backgrounds.has(source)) return backgrounds.get(source);
  const pending = (async () => {
    const response = await fetch(source, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error('对话背景加载失败，请重试实时形象');
    const blob = await response.blob();
    if (!blob.type.startsWith('image/')) throw new Error('对话背景图片不可用');
    return blob;
  })().catch(error => {
    if (backgrounds.get(source) === pending) backgrounds.delete(source);
    throw error;
  });
  // Snapshots belong to the current dialogue; don't retain revoked blob URLs.
  if (!source.startsWith('blob:')) {
    backgrounds.set(source, pending);
    if (backgrounds.size > 2) backgrounds.delete(backgrounds.keys().next().value);
  }
  return pending;
}

export function preloadStudioBackground(backgroundSource) {
  // Warm downloads and code, without opening the camera or running segmentation.
  modelAssets ||= Promise.all([
    import('@mediapipe/tasks-vision'),
    ...[segmentationModelUrl, wasmLoaderPath, wasmBinaryPath].map(async url => {
      const response = await fetch(url);
      if (!response.ok) throw new Error('人物背景组件加载失败');
      await response.arrayBuffer();
    }),
  ]).catch(error => { modelAssets = null; throw error; });
  return Promise.allSettled([modelAssets, ...(backgroundSource ? [loadBackground(backgroundSource)] : [])]);
}

// Replace only the incoming camera background. Vidu performs the actual
// subject replacement, preserving this world scene behind the generated role.
export async function startStudioBackground(video, stage, alive, onError, { frameRate = 20, segmentationRate = 10, backgroundSource } = {}) {
  // An authored rendering background takes priority over the current map.
  let blob;
  if (backgroundSource) blob = await loadBackground(backgroundSource);
  else blob = await captureScenePhoto(stage, { backgroundOnly: true, pixelRatio: 1 });
  if (!alive()) return null;
  const background = await createImageBitmap(blob);
  let segmenter;
  try {
    const { ImageSegmenter } = await import('@mediapipe/tasks-vision');
    if (!alive()) { background.close(); return null; }
    segmenter = await ImageSegmenter.createFromOptions({ wasmLoaderPath, wasmBinaryPath }, {
      baseOptions: { modelAssetPath: segmentationModelUrl, delegate: 'CPU' },
      runningMode: 'VIDEO', outputCategoryMask: false, outputConfidenceMasks: true,
    });
  } catch (error) { background.close(); throw error; }
  if (!alive()) { background.close(); segmenter.close(); return null; }
  const canvas = document.createElement('canvas');
  canvas.width = 640; canvas.height = 480;
  const context = canvas.getContext('2d');
  const person = document.createElement('canvas');
  person.width = 640; person.height = 480;
  const personContext = person.getContext('2d');
  const maskCanvas = document.createElement('canvas');
  const maskContext = maskCanvas.getContext('2d');
  let frame, animation, lastTick = -Infinity, lastSegmentation = -Infinity, previous = -1, stopped = false, pixels;
  const scale = Math.max(640 / background.width, 480 / background.height);
  function paintBackground() {
    context.drawImage(background, (640 - background.width * scale) / 2, (480 - background.height * scale) / 2,
      background.width * scale, background.height * scale);
  }
  paintBackground();
  const output = canvas.captureStream(frameRate);
  function stop() {
    if (stopped) return;
    stopped = true;
    if (frame !== undefined) video.cancelVideoFrameCallback?.(frame);
    if (animation !== undefined) cancelAnimationFrame(animation);
    output.getTracks().forEach(track => track.stop());
    segmenter.close(); background.close();
    context.clearRect(0, 0, 640, 480);
  }
  function paint(now) {
    if (stopped || !alive()) { stop(); return; }
    if (video.readyState >= 2 && video.currentTime !== previous && now - lastTick >= 1000 / frameRate - 2) {
      previous = video.currentTime;
      // Keep an accumulated schedule: resetting to `now` would turn a
      // 20fps camera capped at 15fps into 10fps by skipping every other frame.
      lastTick = Number.isFinite(lastTick) ? Math.max(lastTick + 1000 / frameRate, now - 1000 / frameRate) : now;
      try {
        personContext.globalCompositeOperation = 'source-over';
        personContext.clearRect(0, 0, 640, 480);
        personContext.drawImage(video, 0, 0, 640, 480);
        // Inference is the expensive part. Reuse the last soft mask between
        // inferences while keeping the incoming colors and motion current.
        if (now - lastSegmentation >= 1000 / segmentationRate - 2) {
          lastSegmentation = Number.isFinite(lastSegmentation)
            ? Math.max(lastSegmentation + 1000 / segmentationRate, now - 1000 / segmentationRate) : now;
          segmenter.segmentForVideo(video, now, result => {
            const mask = result.confidenceMasks?.at(-1);
            if (!mask) throw new Error('人物背景分割未返回结果');
            if (maskCanvas.width !== mask.width || maskCanvas.height !== mask.height) {
              maskCanvas.width = mask.width; maskCanvas.height = mask.height;
              pixels = maskContext.createImageData(mask.width, mask.height);
            }
            pixels ||= maskContext.createImageData(mask.width, mask.height);
            const confidence = mask.getAsFloat32Array();
            for (let i = 0; i < confidence.length; i++) {
              pixels.data[i * 4 + 3] = Math.round(Math.max(0, Math.min(1, (confidence[i] - .2) / .65)) * 255);
            }
            maskContext.putImageData(pixels, 0, 0);
          });
        }
        personContext.globalCompositeOperation = 'destination-in';
        personContext.filter = 'blur(1px)';
        personContext.drawImage(maskCanvas, 0, 0, 640, 480);
        personContext.filter = 'none';
        paintBackground();
        context.drawImage(person, 0, 0);
      } catch (error) { stop(); onError(error); return; }
    }
    schedule();
  }
  function schedule() {
    if (stopped) return;
    if (video.requestVideoFrameCallback) frame = video.requestVideoFrameCallback(paint);
    else animation = requestAnimationFrame(paint);
  }
  schedule();
  return { track: output.getVideoTracks()[0], stop };
}
