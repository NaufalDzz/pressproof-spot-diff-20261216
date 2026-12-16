import { addMesh, cylG, sphG, stdMat } from '../stage/propKitA.js';
import { addFlatRing, defineWorld, frontRingRows, mountProp, rearRows } from './worldHelpers.js';

function buildObservatory(THREE, tex) {
  const root = new THREE.Group();
  const drum = addMesh(root, cylG(1.48, 1.56, 1.75, 16), stdMat({ color: 0xe6dac4 }), [0, 0.875, 0]);
  const dome = addMesh(root, new THREE.SphereGeometry(1.5, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.52), stdMat({ map: tex.roofCopper, color: 0x6fd4b8, emissive: 0x164a3e, emissiveIntensity: 0.32, metalness: 0.28, roughness: 0.44 }), [0, 1.72, 0]);
  addMesh(root, new THREE.TorusGeometry(1.51, 0.07, 8, 24), stdMat({ color: 0xe3b145, metalness: 0.6 }), [0, 1.74, 0], false).rotation.x = Math.PI / 2;
  const scope = addMesh(root, cylG(0.18, 0.24, 1.55, 12), stdMat({ color: 0xd4a23e, metalness: 0.65 }), [0, 2.55, 1.05]);
  scope.rotation.x = 0.95;
  return { root, occluders: [drum, dome], parts: { roof: dome, accent: dome, body: drum, extraY: 3.3 } };
}

function buildOrrery(THREE) {
  const root = new THREE.Group();
  const brass = stdMat({ color: 0xd8a642, metalness: 0.65 });
  const ped = addMesh(root, cylG(0.32, 0.42, 0.62, 12), stdMat({ color: 0xbfb29c }), [0, 0.31, 0]);
  const spinGroup = new THREE.Group();
  spinGroup.position.y = 1.05;
  const ringA = addMesh(spinGroup, new THREE.TorusGeometry(0.45, 0.045, 8, 20), brass, [0, 0, 0], false);
  const ringB = addMesh(spinGroup, new THREE.TorusGeometry(0.45, 0.045, 8, 20), brass, [0, 0, 0], false);
  ringB.rotation.y = Math.PI / 2;
  addMesh(spinGroup, sphG(0.16, 10), stdMat({ color: 0xf4c44e, emissive: 0xd48b1c, emissiveIntensity: 0.45 }), [0, 0, 0], false);
  root.add(spinGroup);
  return { root, spinGroup, parts: { accent: ringA, body: ped, extraY: 1.55 } };
}

export const OBSERVATORY_WORLD = defineWorld({
  id: 'hilltop-observatory',
  index: 6,
  name: 'Hilltop Observatory & Orrery',
  shortName: 'Hilltop Observatory',
  subtitle: 'Copper dome, telescope & brass orrery',
  nouns: ['Dome', 'Meridian', 'Orrery', 'Transit'],
  deckHex: 0x8ea0c4,
  rows: [
    ['obs_dome', 'copper observatory dome', 'custom', 0, 2.7, -0.05, 0.1, 0, ['RECOLORED', 'TURNED', 'HEIGHT_TIER', 'ROOF_PITCH']],
    ['orrery', 'brass armillary sphere', 'custom', -0.95, 1.1, 2.25, 0, 0, 'fountain'],
    ...frontRingRows({
      stall: 'star chart stall', stripes: 'stripesCobalt', house: 'astronomer cottage', roof: 'roofSlate',
      cart: 'lens crate cart', cartHex: 0x3b6c94, lamp: 'parapet lamp', person: 'chief astronomer', coat: 0x4a3b78,
      casks: 'chart tubes', banner: 'meridian pennant', flagHex: 0x3b5791, tree: 'hilltop cypress', treeKind: 'cypress', treeHex: 0x366647, bench: 'viewing bench',
    }),
    ...rearRows({
      arch: 'zodiac arch', house: 'north lens study', roof: 'roofCopper', stall: 'sundial maker stall',
      casks: 'brass counterweight', lamp: 'terrace lamp', tree: 'back cedar', treeKind: 'pine', treeHex: 0x356145,
    }),
  ],
  setup(ctx, THREE, tex, _ed, _dusk, specs) {
    addFlatRing(ctx, 1.98, 2.2, { color: 0xe3b145, metalness: 0.55 });
    mountProp(ctx, specs[0], buildObservatory(THREE, tex), 0, -0.05, 0.1);
    const orrery = buildOrrery(THREE);
    mountProp(ctx, specs[1], orrery, -0.95, 2.25, 0);
    ctx.animators.push((t) => {
      orrery.spinGroup.rotation.y = t * 0.7;
    });
  },
});
