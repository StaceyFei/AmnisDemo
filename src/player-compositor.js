import { playerCostume, paintPlayerGlasses } from './player-costume.js';
import modelUrl from './assets/face-landmarker.task?url';
import segmentationModelUrl from './assets/selfie-segmenter.tflite?url';
import wasmLoaderPath from '@mediapipe/tasks-vision/vision_wasm_internal.js?url';
import wasmBinaryPath from '@mediapipe/tasks-vision/vision_wasm_internal.wasm?url';

// Keep live facial motion; replace the torso with original wardrobe artwork.
// This remains explicitly labelled as composition until a redraw model is connected.
export async function startPlayerComposite(video, canvas, settings, hint, alive) {
  const { FaceLandmarker, ImageSegmenter } = await import('@mediapipe/tasks-vision');
  if (!alive()) return null;
  const tracker = await FaceLandmarker.createFromOptions({ wasmLoaderPath, wasmBinaryPath }, {
    baseOptions: { modelAssetPath: modelUrl, delegate: 'CPU' },
    runningMode: 'VIDEO', numFaces: 1,
  });
  if (!alive()) { tracker.close(); return null; }
  let segmenter;
  try {
    segmenter = await ImageSegmenter.createFromOptions({ wasmLoaderPath, wasmBinaryPath }, {
      baseOptions: { modelAssetPath: segmentationModelUrl, delegate: 'CPU' },
      runningMode: 'VIDEO', outputCategoryMask: false, outputConfidenceMasks: true,
    });
  } catch (error) { tracker.close(); throw error; }
  if (!alive()) { tracker.close(); segmenter.close(); return null; }
  let frame = 0, previous = -1, lastTick = 0, stopped = false;
  let costume, wardrobeKey, wardrobeVersion = 0;
  const key = () => [settings.theme, settings.outfit, settings.appearance, settings.accessory].join(':');
  async function loadCostume() {
    wardrobeKey = key();
    const version = ++wardrobeVersion;
    const next = new Image();
    const url = URL.createObjectURL(new Blob([playerCostume(settings.theme, settings.outfit, settings.appearance, settings.accessory, false)], { type: 'image/svg+xml' }));
    try {
      next.src = url; await next.decode();
      if (version === wardrobeVersion && !stopped) costume = next;
    } finally { URL.revokeObjectURL(url); }
  }
  try { await loadCostume(); }
  catch (error) { tracker.close(); segmenter.close(); throw error; }
  if (!alive()) { tracker.close(); segmenter.close(); return null; }
  canvas.width = 540; canvas.height = 690;
  const ctx = canvas.getContext('2d');
  const maskCanvas = document.createElement('canvas');
  const maskCtx = maskCanvas.getContext('2d');
  const headCanvas = document.createElement('canvas');
  headCanvas.width = 216; headCanvas.height = 234;
  const headCtx = headCanvas.getContext('2d');
  function stop() {
    if (stopped) return;
    stopped = true; cancelAnimationFrame(frame); tracker.close(); segmenter.close();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (canvas.dataset.face === 'tracked') canvas.dataset.face = 'waiting';
  }
  function paint(now) {
    if (stopped || !alive()) { stop(); return; }
    if (wardrobeKey !== key()) loadCostume().catch(() => { hint.textContent = '装扮暂不可用，请重新选择'; });
    if (video.currentTime !== previous && now - lastTick >= 80 && !document.hidden) {
      previous = video.currentTime; lastTick = now;
      try {
        const points = tracker.detectForVideo(video, now).faceLandmarks[0];
        ctx.clearRect(0, 0, 540, 690);
        if (points) {
          const left = Math.min(...points.map(point => point.x)) * video.videoWidth;
          const right = Math.max(...points.map(point => point.x)) * video.videoWidth;
          const top = points[10].y * video.videoHeight;
          const chin = points[152].y * video.videoHeight;
          const width = right - left, height = Math.max(1, chin - top);
          // Include hair above the forehead while avoiding the original torso.
          const sw = width * 1.65, sh = height * 1.92;
          const sx = points[152].x * video.videoWidth - sw / 2, sy = top - height * .85;
          headCtx.clearRect(0, 0, 216, 234);
          headCtx.globalCompositeOperation = 'source-over';
          headCtx.drawImage(video, sx, sy, sw, sh, 0, 0, 216, 234);
          segmenter.segmentForVideo(video, now, result => {
            const mask = result.confidenceMasks.at(-1);
            maskCanvas.width = mask.width; maskCanvas.height = mask.height;
            const pixels = maskCtx.createImageData(mask.width, mask.height);
            const confidence = mask.getAsFloat32Array();
            for (let index = 0; index < confidence.length; index++) {
              pixels.data[index * 4 + 3] = Math.max(0, Math.min(255, (confidence[index] - .2) * 425));
            }
            maskCtx.putImageData(pixels, 0, 0);
            headCtx.globalCompositeOperation = 'destination-in';
            headCtx.drawImage(maskCanvas, sx / video.videoWidth * mask.width, sy / video.videoHeight * mask.height, sw / video.videoWidth * mask.width, sh / video.videoHeight * mask.height, 0, 0, 216, 234);
          });
          // Taper below the jaw so the source shirt never sits above the new collar.
          headCtx.globalCompositeOperation = 'destination-in';
          headCtx.beginPath(); headCtx.moveTo(0, 0); headCtx.lineTo(216, 0); headCtx.lineTo(216, 155);
          headCtx.bezierCurveTo(210, 202, 147, 234, 108, 234);
          headCtx.bezierCurveTo(69, 234, 6, 202, 0, 155); headCtx.closePath(); headCtx.fill();
          ctx.save();
          ctx.translate(540, 0); ctx.scale(-1, 1);
          ctx.filter = 'brightness(1.02) saturate(.94)';
          ctx.drawImage(headCanvas, 162, 43, 216, 234);
          ctx.restore();
          ctx.drawImage(costume, 0, 0, 540, 690);
          if (settings.theme === 'baker' && settings.accessory === 2) {
            const eye = (outer, inner) => ({
              x: 540 - (162 + (((points[outer].x + points[inner].x) / 2 * video.videoWidth - sx) / sw) * 216),
              y: 43 + (((points[outer].y + points[inner].y) / 2 * video.videoHeight - sy) / sh) * 234,
            });
            paintPlayerGlasses(ctx, eye(33, 133), eye(263, 362));
          }
          canvas.dataset.face = 'tracked';
          hint.textContent = '真人面部 · 实时装扮合成';
        } else {
          canvas.dataset.face = 'waiting';
          hint.textContent = '请面向镜头，让你的形象入镜';
        }
      } catch {
        hint.textContent = '形象合成暂不可用，请返回后重试';
        canvas.dataset.face = 'unavailable'; stop(); return;
      }
    }
    frame = requestAnimationFrame(paint);
  }
  frame = requestAnimationFrame(paint);
  return { stop };
}
