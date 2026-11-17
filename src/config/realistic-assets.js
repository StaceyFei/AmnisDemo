// Artwork sources are recorded in realistic-generation.json and theme generation records.
// Local WebP derivatives keep gameplay independent of generation-service authentication.
const asset = name => new URL(`../assets/${name}.webp`, import.meta.url).href;

export const realisticScenes = Object.fromEntries(
  ['qing', 'baker', 'palace', 'shanhai', 'fantasy', 'apocalypse', 'wild', 'extreme', 'shanhe']
    .map(id => [id, [1, 2, 3].map(index => asset(`realistic-${id}-map-0${index}`))]),
);
realisticScenes.apocalypse = [asset('realistic-apocalypse-map-02'), asset('realistic-apocalypse-map-01'), asset('realistic-apocalypse-subway-map')];
realisticScenes.extreme[0] = asset('realistic-extreme-coastal-motorcycle-map');
realisticScenes.extreme[1] = asset('realistic-extreme-snowboard-descent-map');
realisticScenes.extreme[2] = asset('realistic-extreme-floating-skateboard-map');
realisticScenes.wild[1] = asset('realistic-ice-age-map');
realisticScenes.wild[2] = asset('realistic-deep-sea-city-map');
realisticScenes.space = [asset('realistic-alien-ruins-map'), asset('realistic-mars-map'), asset('realistic-space-time-rift-map')];
realisticScenes.shanhe = [asset('realistic-shanhe-tianshan-map'), asset('realistic-shanhe-map-03'), asset('realistic-shanhe-zhangjiajie-map')];
export const realisticWorldCovers = {
  wild: asset('realistic-lost-era-cover'),
  space: asset('realistic-space-journey-cover'),
  shanhe: asset('realistic-shanhe-tianshan-cover'),
};

export const realisticNpcs = Object.fromEntries(
  ['yunxiu', 'sherlock-holmes', 'qichuan', 'baize', 'aerien', 'luchen', 'gusen', 'xingyao', 'alan', 'lingfeng', 'guxing']
    .map(characterId => [characterId, {
      mapSource: asset(`realistic-npc-${characterId}-map`),
      portraitSource: asset(`realistic-npc-${characterId}-portrait`),
    }]),
);
realisticNpcs.xingyao = {
  mapSource: asset('realistic-npc-xingyao-mars-map'),
  portraitSource: asset('realistic-npc-xingyao-mars-portrait'),
};

export function realisticPrompt(prompt) {
  return `Photorealistic live action cinema, real materials and natural anatomy, physically realistic light. ${prompt
    .replace(/hand painted|storybook|animated film|animation background|animated fantasy film|animated sports film|animated adventure film|concept art|sophisticated charming illustration|animated|animation|illustrated/gi, '')
    .replace(/\s+/g, ' ').trim()}. No painting, no illustration, no cartoon, no anime.`;
}
