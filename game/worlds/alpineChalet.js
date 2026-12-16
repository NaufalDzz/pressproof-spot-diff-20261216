import { addMesh, boxG, buildCottage, cylG, stdMat } from '../stage/propKitA.js';
import { defineWorld, frontRingRows, mountProp, rearRows } from './worldHelpers.js';

export const ALPINE_WORLD = defineWorld({
  id: 'alpine-chalet',
  index: 2,
  name: 'Alpine Cable-Car Chalet',
  shortName: 'Alpine Chalet',
  subtitle: 'Snow-capped lodge, gondola & pines',
  nouns: ['Pass', 'Lodge', 'Gondola', 'Summit'],
  deck: 'snow',
  rows: [
    ['grand_chalet', 'grand alpine chalet', 'custom', 0, 2.4, -0.05, 0.08, 0, ['ROOF_PITCH', 'SMOKE_STEAM', 'OPEN_SHUT', 'HEIGHT_TIER']],
    ['gondola_car', 'cable car cabin', 'custom', 1.55, 2.15, 0.25, -0.3, 0, ['RECOLORED', 'MOVED', 'TILTED', 'SWAPPED'], 0, 0, 0x2d6d8c],
    ['sleigh', 'painted sleigh', 'cart', -0.95, 0.55, 2.65, 0.2, 0, 'boat', 0xb83c30],
    ...frontRingRows({
      stall: 'spruce grove', stallType: 'tree', stripes: 'pine', crate: 0x265c3e,
      house: 'ridge fir', houseType: 'tree', roof: 'pine', houseB: 0x2d6b47,
      cart: 'ski sled', cartHex: 0x2d5c8c, lamp: 'chalet lantern', person: 'alpine guide', coat: 0xc93b2b, hat: 0x2b5f8f,
      casks: 'firewood stack', banner: 'summit pennant', flagHex: 0x2d5c8c, tree: 'snowy spruce', treeKind: 'pine', treeHex: 0x1f4f36, bench: 'cedar ski bench',
    }),
    ...rearRows({
      arch: 'clockwork gate', house: 'north timber lodge', roof: 'roofSlate', stall: 'cheese stall', stripes: 'stripesCobalt',
      casks: 'cider barrels', lamp: 'trail lantern', tree: 'back ridge pine', treeKind: 'pine', treeHex: 0x2d6142,
    }),
  ],
  setup(ctx, THREE, tex, _ed, isDusk, specs) {
    const grand = buildCottage(tex, { w: 2.15, h: 1.78, d: 1.75, roofTex: tex.roofSlate, roofColor: 0xe6eff8, isDusk, hasSmoke: true });
    mountProp(ctx, specs[0], grand, 0, -0.05, 0.08);
    const pylon = new THREE.Group();
    addMesh(pylon, cylG(0.12, 0.18, 2.6, 8), stdMat({ color: 0x4b5866, metalness: 0.45 }), [0, 1.3, 0]);
    const cabin = addMesh(pylon, boxG(0.76, 0.62, 0.54), stdMat({ color: 0xc93b2b }), [0, 1.95, 0]);
    mountProp(ctx, specs[1], { root: pylon, parts: { accent: cabin, body: cabin, extraY: 2.35 } }, 1.55, 0.25, -0.3);
  },
});
