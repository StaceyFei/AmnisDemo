import segmentationModelUrl from './assets/selfie-segmenter.tflite?url';
import wasmLoaderPath from '@mediapipe/tasks-vision/vision_wasm_internal.js?url';
import wasmBinaryPath from '@mediapipe/tasks-vision/vision_wasm_internal.wasm?url';
import { captureScenePhoto } from './scene-photo.js';

// Replace only the incoming camera background. Vidu performs the actual
// subject replacement, preserving this world scene behind the generated role.
export async function startStudioBackground(video, stage, alive, onError) {
  const blob = await captureScenePhoto(stage, { backgroundOnly: true, pixelRatio: 1 });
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
  let frame, lastTick = 0, previous = -1, stopped = false;
  const scale = Math.max(640 / background.width, 480 / background.height);
  function paintBackground() {
    context.drawImage(background, (640 - background.width * scale) / 2, (480 - background.height * scale) / 2,
      background.width * scale, background.height * scale);
  }
  paintBackground();
  const output = canvas.captureStream(20);
  function stop() {
    if (stopped) return;
    stopped = true; cancelAnimationFrame(frame);
    output.getTracks().forEach(track => track.stop());
    segmenter.close(); background.close();
    context.clearRect(0, 0, 640, 480);
  }
  function paint(now) {
    if (stopped || !alive()) { stop(); return; }
    if (video.readyState >= 2 && video.currentTime !== previous && now - lastTick >= 50) {
      previous = video.currentTime; lastTick = now;
      try {
        personContext.globalCompositeOperation = 'source-over';
        personContext.clearRect(0, 0, 640, 480);
        personContext.drawImage(video, 0, 0, 640, 480);
        segmenter.segmentForVideo(video, now, result => {
          const mask = result.confidenceMasks?.at(-1);
          if (!mask) throw new Error('人物背景分割未返回结果');
          if (maskCanvas.width !== mask.width || maskCanvas.height !== mask.height) {
            maskCanvas.width = mask.width; maskCanvas.height = mask.height;
          }
          const pixels = maskContext.createImageData(mask.width, mask.height);
          const confidence = mask.getAsFloat32Array();
          for (let i = 0; i < confidence.length; i++) {
            pixels.data[i * 4 + 3] = Math.round(Math.max(0, Math.min(1, (confidence[i] - .2) / .65)) * 255);
          }
          maskContext.putImageData(pixels, 0, 0);
          personContext.globalCompositeOperation = 'destination-in';
          personContext.filter = 'blur(1px)';
          personContext.drawImage(maskCanvas, 0, 0, 640, 480);
          personContext.filter = 'none';
        });
        paintBackground();
        context.drawImage(person, 0, 0);
      } catch (error) { stop(); onError(error); return; }
    }
    frame = requestAnimationFrame(paint);
  }
  frame = requestAnimationFrame(paint);
  return { track: output.getVideoTracks()[0], stop };
}
