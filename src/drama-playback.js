// Retain both elements activated by the user's gesture. The response can play
// while the film buffers, including on Safari's per-element autoplay policy.
let player, responsePlayer;
const permissions = new WeakMap();
function createPlayer() {
  const video = document.createElement('video');
  video.playsInline = true;
  video.preload = 'auto';
  permissions.set(video, { unlocked: false, unlocking: null });
  return video;
}
export function dramaPlayback() {
  if (!player) player = createPlayer();
  return player;
}

function dramaResponse() {
  if (!responsePlayer) responsePlayer = createPlayer();
  return responsePlayer;
}

export function unlockDramaPlayback(source) {
  if (!source) return;
  for (const video of [dramaPlayback(), dramaResponse()]) {
    const permission = permissions.get(video);
    if (permission.unlocked || permission.unlocking || video.isConnected || !video.paused) continue;
    if (video.src !== source) video.src = source;
    video.muted = false;
    video.volume = 0;
    permission.unlocking = video.play().then(() => {
      permission.unlocked = true;
      video.pause();
      video.currentTime = 0;
    }).catch(() => {}).finally(() => { permission.unlocking = null; });
  }
}

export async function readyDramaResponse() {
  const video = dramaResponse();
  await permissions.get(video).unlocking;
  video.volume = 1;
  return video;
}

export async function prepareDramaPlayback(source, signal) {
  const video = dramaPlayback();
  await permissions.get(video).unlocking;
  if (signal?.aborted || video.isConnected) return;
  video.volume = 1;
  if (video.src !== source) {
    video.src = source;
    video.load();
  }
  signal?.addEventListener('abort', () => {
    // Once mounted, the story player owns playback and cleanup.
    if (video.isConnected || video.src !== source) return;
    video.pause();
    video.removeAttribute('src');
    video.load();
  }, { once: true });
}
