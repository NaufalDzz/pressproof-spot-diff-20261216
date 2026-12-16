import { addMesh, coneG, cylG, stdMat } from '../stage/propKitA.js';
import { defineWorld, frontRingRows, mountProp, rearRows } from './worldHelpers.js';

function buildLighthouse(THREE, isDusk) {
  const root = new THREE.Group();
  const white = stdMat({ color: 0xf7f0e2 });
  const red = stdMat({ color: 0xc93b2b });
  const occluders = [];
  for (let i = 0; i < 4; i += 1) {
    occluders.push(addMesh(root, cylG(0.68 - i * 0.08, 0.78 - i * 0.08, 0.92, 16), i % 2 === 0 ? white : red, [0, 0.46 + i * 0.9, 0]));
  }
  const lampGlow = addMesh(root, cylG(0.42, 0.42, 0.58, 12), stdMat({ color: 0xfff0b5, emissive: 0xffb32c, emissiveIntensity: isDusk ? 1.8 : 0.7 }), [0, 3.92, 0], false);
  const roof = addMesh(root, coneG(0.56, 0.66, 12), stdMat({ color: 0x3b6e68 }), [0, 4.52, 0]);
  return { root, occluders, initiallyLit: true, parts: { lampGlow, roof, body: occluders[0], extraY: 4.9 } };
}

export const HARBOR_WORLD = defineWorld({
  id: 'harbor-lighthouse',
  index: 1,
  name: 'Harbor Lighthouse Quay',
  shortName: 'Harbor Lighthouse',
  subtitle: 'Banded beacon, boats & cedar dock',
  nouns: ['Beacon', 'Quay', 'Tide', 'Anchor'],
  deck: 'water',
  rows: [
    ['lighthouse', 'harbor lighthouse', 'custom', 0, 3.4, -0.1, 0, 0, ['LANTERN_LIT', 'ROOF_PITCH', 'HEIGHT_TIER', 'FLAG_DIR']],
    ['boat_a', 'sloop sailboat', 'boat', -1.25, 0.65, 3.45, 0.55, 0, 'boat', 0x8c4728, 0xfcf4e4],
    ['boat_b', 'fishing dinghy', 'boat', 2.65, 0.65, 3.35, -0.55, 0, 'boat', 0x2d5c8c, 0xf2c94c],
    ['gulls', 'quay seagulls', 'birds', -0.45, 0.2, 2.25, 0.1, 0, 'birds'],
    ...frontRingRows({
      stall: 'fishmonger stall', stripes: 'stripesCobalt', house: 'stone boathouse', roof: 'roofSlate', houseAlt: 0xc25a24,
      cart: 'nets cart', cartHex: 0x3c7d63, lamp: 'pier lantern', person: 'harbor captain', coat: 0x1f5c78,
      casks: 'lobster traps', banner: 'storm pennant', tree: 'sea pine', treeKind: 'pine', treeHex: 0x3b6e49, bench: 'harbor bench',
    }),
    ...rearRows({
      arch: 'sea gate arch', house: 'keeper cottage', roof: 'roofTerracotta', stall: 'rope maker stall',
      casks: 'salted casks', lamp: 'cliff lamp', tree: 'cliff pine', treeKind: 'pine', treeHex: 0x457d4d,
    }),
  ],
  setup(ctx, THREE, tex, _ed, isDusk, specs) {
    addMesh(ctx.group, new THREE.CylinderGeometry(4.48, 4.48, 0.24, 32, 1, false, Math.PI * 0.68, Math.PI * 1.24), stdMat({ map: tex.cobble, color: 0xdec8a4 }), [0, 0.04, 0], false);
    mountProp(ctx, specs[0], buildLighthouse(THREE, isDusk), 0, -0.1, 0);
  },
});
