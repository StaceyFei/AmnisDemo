// Freeze synchronously, before the provider disposes its video or movement
// resets a jump/stride. Keep the existing scene DOM and camera projection.
export function freezeExplorationFrame(stage) {
  if (!stage?.isConnected || stage.dataset.explorationPhase === 'expired') return;
  const video = stage.querySelector('.seed-world-view video');
  if (video?.readyState >= 2 && video.videoWidth > 0) {
    const canvas = document.createElement('canvas');
    const bounds = stage.getBoundingClientRect(), view = video.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(bounds.width * ratio);
    canvas.height = Math.round(bounds.height * ratio);
    canvas.className = 'exploration-last-frame';
    canvas.setAttribute('aria-hidden', 'true');
    const scale = Math.max(view.width / video.videoWidth, view.height / video.videoHeight);
    const width = video.videoWidth * scale, height = video.videoHeight * scale;
    const context = canvas.getContext('2d');
    context.scale(ratio, ratio);
    context.drawImage(video, view.left - bounds.left + (view.width - width) / 2,
      view.top - bounds.top + (view.height - height) / 2, width, height);
    stage.append(canvas);
    video.pause();
  }
  stage.dataset.explorationPhase = 'expired';
}
