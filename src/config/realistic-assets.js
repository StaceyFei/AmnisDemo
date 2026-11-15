// Artwork sources and generation services are recorded in realistic-generation.json.
// Local WebP derivatives keep gameplay independent of generation-service authentication.
const asset = name => new URL(`../assets/${name}.webp`, import.meta.url).href;

export const realisticScenes = Object.fromEntries(
  ['qing', 'baker', 'palace', 'shanhai', 'fantasy', 'apocalypse', 'wild', 'extreme', 'shanhe']
    .map(id => [id, [1, 2, 3].map(index => asset(`realistic-${id}-map-0${index}`))]),
);
realisticScenes.apocalypse[2] = asset('realistic-apocalypse-subway-map');
realisticScenes.wild[1] = asset('realistic-mars-map');
realisticScenes.wild[2] = asset('realistic-deep-sea-city-map');
export const realisticWildCover = asset('realistic-wild-expedition-cover');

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
