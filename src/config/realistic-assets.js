// Artwork sources are recorded in realistic-generation.json and theme generation records.
// Local WebP derivatives keep gameplay independent of generation-service authentication.
const asset = name => new URL(`../assets/realistic-${name}.webp`, import.meta.url).href;

// Resolve only the final selections, without constructing retired artwork URLs.
export const realisticScenes = {
  ...Object.fromEntries(
    ['qing', 'baker', 'palace', 'shanhai', 'fantasy']
      .map(id => [id, [1, 2, 3].map(index => asset(`${id}-map-0${index}`))]),
  ),
  apocalypse: [asset('apocalypse-map-02'), asset('apocalypse-map-01'), asset('apocalypse-subway-map')],
  wild: [asset('wild-map-01'), asset('ice-age-map'), asset('deep-sea-city-map')],
  extreme: [asset('extreme-coastal-motorcycle-map'), asset('extreme-snowboard-descent-map'), asset('extreme-floating-skateboard-map')],
  shanhe: [asset('shanhe-tianshan-map'), asset('shanhe-map-03'), asset('shanhe-zhangjiajie-map')],
  space: [asset('alien-ruins-map'), asset('mars-map'), asset('space-time-rift-map')],
};
export const realisticWorldCovers = {
  wild: asset('lost-era-cover'),
  space: asset('space-journey-cover'),
  shanhe: asset('shanhe-tianshan-cover'),
};

export const realisticNpcs = Object.fromEntries(
  ['yunxiu', 'sherlock-holmes', 'qichuan', 'baize', 'aerien', 'luchen', 'gusen', 'xingyao', 'alan', 'lingfeng', 'guxing']
    .map(characterId => [characterId, {
      mapSource: asset(`npc-${characterId === 'xingyao' ? 'xingyao-mars' : characterId}-map`),
      portraitSource: asset(`npc-${characterId === 'xingyao' ? 'xingyao-mars' : characterId}-portrait`),
    }]),
);

export function realisticPrompt(prompt) {
  return `Photorealistic live action cinema, real materials and natural anatomy, physically realistic light. ${prompt
    .replace(/hand painted|storybook|animated film|animation background|animated fantasy film|animated sports film|animated adventure film|concept art|sophisticated charming illustration|animated|animation|illustrated/gi, '')
    .replace(/\s+/g, ' ').trim()}. No painting, no illustration, no cartoon, no anime.`;
}
