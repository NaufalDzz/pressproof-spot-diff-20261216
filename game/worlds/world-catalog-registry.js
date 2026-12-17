import { buildHarborBelltowerQuay, HARBOR_HERO_SLIP_BLUEPRINT } from './harbor-belltower-quay.js';
import { buildClocktowerMarketSquare } from './clocktower-market-square.js';
import { buildCanalWindmillLock } from './canal-windmill-lock.js';
import { buildAlpineChaletRidge } from './alpine-chalet-ridge.js';
import { buildCircusBigtopPavilion } from './circus-bigtop-pavilion.js';
import { buildGlasshouseBotanicalDome } from './glasshouse-botanical-dome.js';
import { buildHilltopBrassObservatory } from './hilltop-brass-observatory.js';
import { buildLanternNightBazaar } from './lantern-night-bazaar.js';
import { buildPuppetCourtyardTheatre } from './puppet-courtyard-theatre.js';
import { buildRiverWatermillCrossing } from './river-watermill-crossing.js';
import { buildTerracedVineyardVilla } from './terraced-vineyard-villa.js';
import { buildViaductExpressStation } from './viaduct-express-station.js';
import { decodeModelNumber } from '../rules/seed-deterministic-models.js';
import { tierForEditionIndex } from '../rules/escalating-bench-tiers.js';

const ROWS = [
  ['Harbor Belltower Quay', buildHarborBelltowerQuay, 'playing', 3, HARBOR_HERO_SLIP_BLUEPRINT],
  ['Clocktower Market Square', buildClocktowerMarketSquare, 'sealed', 3],
  ['Canal Windmill Lock', buildCanalWindmillLock, 'sealed', 3],
  ['Alpine Chalet Ridge', buildAlpineChaletRidge, 'sealed', 3],
  ['Circus Bigtop Pavilion', buildCircusBigtopPavilion, 'sealed', 3],
  ['Glasshouse Botanical Dome', buildGlasshouseBotanicalDome, 'sealed', 2],
  ['Hilltop Brass Observatory', buildHilltopBrassObservatory, 'ready', 2],
  ['Lantern Night Bazaar', buildLanternNightBazaar, 'ready', 3],
  ['Puppet Courtyard Theatre', buildPuppetCourtyardTheatre, 'ready', 2],
  ['River Watermill Crossing', buildRiverWatermillCrossing, 'sealed', 3],
  ['Terraced Vineyard Villa', buildTerracedVineyardVilla, 'ready', 2],
  ['Viaduct Express Station', buildViaductExpressStation, 'ready', 3],
];

export const WORLD_CATALOG = ROWS.map(([name, buildWorld, defaultStatus, defaultStars, heroBlueprint]) => ({
  id: name.toLowerCase().replace(/ /g, '-'), name, buildWorld, defaultStatus, defaultStars, heroBlueprint,
}));

export const HERO_MODEL_NUMBER = 61;

export function resolveModelDescriptor(num) {
  const d = decodeModelNumber(num);
  const worldDef = WORLD_CATALOG[d.worldIndex] || WORLD_CATALOG[0];
  return {
    ...d, worldDef, tier: tierForEditionIndex(d.editionIndex),
    editionLabel: `Model ${d.modelNumber} of 144`,
    useHeroBlueprint: d.modelNumber === HERO_MODEL_NUMBER && worldDef.id === 'harbor-belltower-quay',
  };
}
