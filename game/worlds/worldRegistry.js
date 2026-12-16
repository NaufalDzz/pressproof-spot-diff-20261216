import { ALPINE_WORLD } from './alpineChalet.js';
import { WINDMILL_WORLD } from './canalWindmill.js';
import { CIRCUS_WORLD } from './circusPavilion.js';
import { CLOCKTOWER_WORLD } from './clocktowerSquare.js';
import { GLASSHOUSE_WORLD } from './glasshouseConservatory.js';
import { HARBOR_WORLD } from './harborLighthouse.js';
import { OBSERVATORY_WORLD } from './hilltopObservatory.js';
import { BAZAAR_WORLD } from './lanternBazaar.js';
import { PUPPET_WORLD } from './puppetCourtyard.js';
import { WATERMILL_WORLD } from './riverWatermill.js';
import { VINEYARD_WORLD } from './terracedVineyard.js';
import { VIADUCT_WORLD } from './viaductStation.js';

export const WORLD_ARCHETYPES = [
  CLOCKTOWER_WORLD,
  HARBOR_WORLD,
  ALPINE_WORLD,
  WINDMILL_WORLD,
  GLASSHOUSE_WORLD,
  CIRCUS_WORLD,
  OBSERVATORY_WORLD,
  VIADUCT_WORLD,
  VINEYARD_WORLD,
  BAZAAR_WORLD,
  WATERMILL_WORLD,
  PUPPET_WORLD,
];

export function getWorldById(id) {
  return WORLD_ARCHETYPES.find((w) => w.id === id) || WORLD_ARCHETYPES[0];
}
