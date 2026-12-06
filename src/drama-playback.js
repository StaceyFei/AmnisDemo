// Safari grants sound playback to a media element, not every newly created
// element. Retain the one activated by entering the conversation for both the
// selection response and its following film.
let player, unlocked = false, unlocking;
export function dramaPlayback() {
  if (!player) {
    player = document.createElement('video');
    player.playsInline = true;
    player.preload = 'auto';
  }
  return player;
}

export function unlockDramaPlayback(source) {
  if (!source || unlocked || unlocking) return;
  const video = dramaPlayback();
  if (video.isConnected || video.currentTime > 0 && !video.paused) return;
  video.src = source;
  video.muted = false;
  video.volume = 0;
  unlocking = video.play().then(() => {
    unlocked = true;
    video.pause();
    video.currentTime = 0;
  }).catch(() => {}).finally(() => { unlocking = null; });
}

export async function readyDramaPlayback() {
  await unlocking;
  const video = dramaPlayback();
  video.volume = 1;
  return video;
}
