const sceneSources = [
  new URL('./assets/craft-fairytale-clay.webp', import.meta.url).href,
  new URL('./assets/craft-fairytale-felt.webp', import.meta.url).href,
  new URL('./assets/craft-fairytale-paper.webp', import.meta.url).href,
];
const coverSource = new URL('./assets/craft-fairytale-cover.webp', import.meta.url).href;
const sceneNames = ['黏土小镇', '毛毡牧场', '纸雕山河'];

export function fairytaleCover() {
  return fairytaleScene(0, true);
}

export function fairytaleScene(scene = 0, cover = false) {
  const index = Math.min(2, Math.max(0, scene));
  return `<div class="drawn-world world-fairytale illustrated-theme" data-illustrated-scene="${index}" aria-label="${cover ? '指尖童话手作世界封面' : sceneNames[index]}"><img src="${cover ? coverSource : sceneSources[index]}" alt="" style="width:100%;height:100%;object-fit:cover"></div>`;
}
