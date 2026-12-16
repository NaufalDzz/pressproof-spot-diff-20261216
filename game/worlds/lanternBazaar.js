import { addMesh, boxG, coneG, sphG, stdMat } from '../stage/propKitA.js';
import { defineWorld, frontRingRows, mountProp, rearRows } from './worldHelpers.js';

function buildPagoda(THREE, isDusk) {
  const root = new THREE.Group();
  const wallMat = stdMat({ color: 0xf4e4c8 });
  const roofMat = stdMat({ color: 0xb83529, roughness: 0.5 });
  const occluders = [];
  for (let i = 0; i < 3; i += 1) {
    const s = 1.45 - i * 0.34;
    const y = i * 1.15;
    const box = addMesh(root, boxG(s, 0.85, s), wallMat, [0, y + 0.425, 0]);
    const eave = addMesh(root, coneG(s * 0.98, 0.55, 4), roofMat, [0, y + 1.02, 0]);
    eave.rotation.y = Math.PI / 4;
    occluders.push(box, eave);
  }
  const lampGlow = addMesh(root, sphG(0.24, 10), stdMat({ color: 0xffd275, emissive: 0xff8c1a, emissiveIntensity: isDusk ? 1.8 : 0.8 }), [0, 3.82, 0], false);
  return { root, occluders, initiallyLit: true, parts: { roof: occluders[5], accent: occluders[1], lampGlow, body: occluders[0], extraY: 4.1 } };
}

export const BAZAAR_WORLD = defineWorld({
  id: 'lantern-bazaar',
  index: 9,
  name: 'Lantern Night Bazaar',
  shortName: 'Lantern Bazaar',
  subtitle: 'Tiered tea pagoda, silk stalls & lanterns',
  nouns: ['Pagoda', 'Lantern', 'Silk', 'Bazaar'],
  deckHex: 0xe8d4bd,
  rows: [
    ['pagoda', 'tiered tea pagoda', 'custom', 0, 3.0, -0.05, 0.08, 0, ['ROOF_PITCH', 'HEIGHT_TIER', 'LANTERN_LIT', 'RECOLORED']],
    ['carp_pond', 'lantern carp basin', 'fountain', -0.95, 0.95, 2.15, 0, 0, 'fountain'],
    ...frontRingRows({
      stall: 'saffron spice stall', stripes: 'stripesCrimson', house: 'silk weaver pavilion', roof: 'roofTerracotta',
      cart: 'porcelain tea cart', cartHex: 0xd96b27, lamp: 'vermilion lantern', lampLit: true, person: 'lantern merchant', coat: 0xb83529, hat: 0xf2c94c,
      casks: 'lacquered tea chests', banner: 'dragon banner', tree: 'plum blossom tree', treeHex: 0xe07b94, bench: 'lacquer bench', benchHex: 0x8c2d23,
    }),
    ...rearRows({
      arch: 'moon gate arch', house: 'north incense hall', roof: 'roofOchre', stall: 'paper lantern stall', stripes: 'stripesCobalt',
      casks: 'ginger jars', lamp: 'shrine lantern', lampLit: true, tree: 'courtyard maple', treeKind: 'round', treeHex: 0xc95a38,
    }),
  ],
  setup(ctx, THREE, _tex, _ed, isDusk, specs) {
    mountProp(ctx, specs[0], buildPagoda(THREE, isDusk), 0, -0.05, 0.08);
  },
});
