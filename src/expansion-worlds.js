import { createWorlds } from './config/index.js';

// Keep this compatibility export aligned with the active world registry.
const expansionIds = new Set(['wild', 'space', 'fantasy', 'fairytale', 'art', 'extreme']);
export const expansionWorlds = createWorlds().filter(world => expansionIds.has(world.id));
