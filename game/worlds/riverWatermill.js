import { addMesh, boxG, buildCottage, stdMat } from '../stage/propKitA.js';
import { defineWorld, frontRingRows, mountProp, rearRows } from './worldHelpers.js';

function buildPaddlewheel(THREE) {
  const root = new THREE.Group();
  const wood = stdMat({ color: 0x7c4824 });
  const wheel = new THREE.Group();
  wheel.position.y = 0.86;
  const rim = addMesh(wheel, new THREE.TorusGeometry(0.86, 0.08, 8, 20), wood, [0, 0, 0]);
  rim.rotation.y = Math.PI / 2;
  for (let i = 0; i < 8; i += 1) {
    addMesh(wheel, boxG(0.28, 1.72, 0.07), wood, [0, 0, 0]).rotation.x = (i * Math.PI) / 4;
  }
  root.add(wheel);
  return { root, wheel, parts: { accent: rim, body: rim, extraY: 1.7 } };
}

export const WATERMILL_WORLD = defineWorld({
  id: 'river-watermill',
  index: 10,
  name: 'Riverbank Watermill & Bakery',
  shortName: 'River Watermill',
  subtitle: 'Turning paddlewheel, millrace & ovens',
  nouns: ['Millrace', 'Hearth', 'Wheel', 'Bakery'],
  deck: 'meadow',
  deckHex: 0xeef5df,
  rows: [
    ['watermill', 'river watermill', 'custom', -0.1, 2.2, -0.05, 0.05, 0, ['ROOF_PITCH', 'SMOKE_STEAM', 'OPEN_SHUT', 'HEIGHT_TIER']],
    ['paddlewheel', 'oak paddlewheel', 'custom', 1.12, 0.95, 0.15, 0, 0, 'fountain'],
    ['river_skiff', 'miller skiff', 'boat', -1.25, 0.55, 2.65, 0.6, 0, 'boat', 0x7c4a26, 0xfaf2df],
    ...frontRingRows({
      stall: 'bakery stall', stripes: 'stripesCrimson', house: 'river granary', roof: 'roofOchre',
      cart: 'bread handcart', cartHex: 0xe2a350, lamp: 'bridge lantern', person: 'master baker', coat: 0xf2eadb, hat: 0xc93b2b,
      casks: 'flour barrels', banner: 'guild flour flag', flagHex: 0xc96b2b, tree: 'riverbank willow', treeHex: 0x5c964a, bench: 'riverside bench',
    }),
    ...rearRows({
      arch: 'millrace arch', house: 'brick bakehouse', roof: 'roofOchre', stall: 'pastry stall', stripes: 'stripesEmerald',
      casks: 'yeast barrels', lamp: 'millpond lamp', tree: 'back alder', treeKind: 'round', treeHex: 0x6ba049,
    }),
  ],
  setup(ctx, THREE, tex, _ed, isDusk, specs) {
    addMesh(ctx.group, boxG(2.15, 0.04, 8.6), stdMat({ map: tex.water, roughness: 0.25 }), [1.45, 0.02, 0], false).rotation.y = 0.3;
    mountProp(ctx, specs[0], buildCottage(tex, { w: 1.95, h: 1.65, d: 1.55, roofTex: tex.roofTerracotta, isDusk, hasSmoke: true }), -0.1, -0.05, 0.05);
    const wheel = buildPaddlewheel(THREE);
    mountProp(ctx, specs[1], wheel, 1.12, 0.15, 0);
    ctx.animators.push((t) => {
      wheel.wheel.rotation.x = t * 0.9;
    });
  },
});
