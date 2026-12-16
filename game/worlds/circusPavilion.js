import { addMesh, boxG, coneG, cylG, stdMat } from '../stage/propKitA.js';
import { defineWorld, frontRingRows, mountProp, rearRows } from './worldHelpers.js';

function buildBigTop(THREE, tex) {
  const root = new THREE.Group();
  const mat = stdMat({ map: tex.stripesCrimson });
  const drum = addMesh(root, cylG(1.62, 1.72, 1.25, 16), mat, [0, 0.625, 0]);
  const roof = addMesh(root, coneG(1.88, 1.85, 16), mat, [0, 2.15, 0]);
  const flag = new THREE.Group();
  flag.position.set(0, 3.25, 0);
  const flagMesh = addMesh(flag, boxG(0.55, 0.24, 0.05), stdMat({ color: 0xe8b22e }), [0.28, 0, 0]);
  root.add(flag);
  return { root, occluders: [drum, roof], parts: { awning: roof, roof, body: drum, flag, flagMesh, extraY: 3.45 } };
}

export const CIRCUS_WORLD = defineWorld({
  id: 'circus-pavilion',
  index: 5,
  name: 'Grand Circus Pavilion',
  shortName: 'Circus Pavilion',
  subtitle: 'Striped big top, caravans & midway',
  nouns: ['Matinee', 'Canopy', 'Calliope', 'Ring'],
  deckHex: 0xf5d48a,
  rows: [
    ['big_top', 'grand circus tent', 'custom', 0, 2.75, -0.05, 0.15, 0, ['PATTERN', 'FLAG_DIR', 'ROOF_PITCH', 'HEIGHT_TIER']],
    ['juggle_tub', 'performer drums', 'barrels', -0.95, 0.55, 2.35, 0.3, 0, 'fountain', 3],
    ...frontRingRows({
      stall: 'ticket booth', stripes: 'stripesCobalt', house: 'painted caravan', roof: 'roofOchre', houseAlt: 0x2b5f8f,
      cart: 'popcorn cart', cartHex: 0xf2c94c, lamp: 'midway lamp', person: 'ringmaster figurine', coat: 0xc93b2b, hat: 0x24201c,
      casks: 'prop drums', banner: 'crimson pennant', tree: 'fairground oak', treeHex: 0x62994a, bench: 'spectator bench', benchHex: 0x9e3b2b,
    }),
    ...rearRows({
      arch: 'backstage arch', house: 'acrobat wagon', roof: 'roofTerracotta', stall: 'candy floss stall', stripes: 'stripesEmerald',
      casks: 'prop trunks', lamp: 'backstage lamp', tree: 'back cypress',
    }),
  ],
  setup(ctx, THREE, tex, _ed, _dusk, specs) {
    mountProp(ctx, specs[0], buildBigTop(THREE, tex), 0, -0.05, 0.15);
  },
});
