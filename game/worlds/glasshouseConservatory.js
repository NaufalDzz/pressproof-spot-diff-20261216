import { addMesh, coneG, cylG, stdMat } from '../stage/propKitA.js';
import { addAccentBeds, defineWorld, frontRingRows, mountProp, rearRows } from './worldHelpers.js';

function buildGlassDome(THREE, isDusk) {
  const root = new THREE.Group();
  const base = addMesh(root, cylG(1.55, 1.65, 1.15, 12), stdMat({ color: 0xe6dbc4 }), [0, 0.575, 0]);
  const dome = addMesh(root, new THREE.SphereGeometry(1.52, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.54), stdMat({ color: 0xa2dfd4, emissive: isDusk ? 0xffbe5c : 0x1e4d45, emissiveIntensity: isDusk ? 0.55 : 0.14, roughness: 0.22, metalness: 0.18 }), [0, 1.12, 0]);
  const roof = addMesh(root, coneG(0.46, 0.78, 10), stdMat({ color: 0x3b7a6c, metalness: 0.35 }), [0, 2.95, 0]);
  return { root, occluders: [base, dome], initiallyLit: isDusk, parts: { accent: dome, roof, body: base, lampGlow: dome, extraY: 3.4 } };
}

export const GLASSHOUSE_WORLD = defineWorld({
  id: 'glasshouse-conservatory',
  index: 4,
  name: 'Botanical Glasshouse Dome',
  shortName: 'Glasshouse Dome',
  subtitle: 'Jade glass conservatory & orchid walks',
  nouns: ['Orchid', 'Glass', 'Fernery', 'Conservatory'],
  deck: 'meadow',
  deckHex: 0xe8f5d8,
  rows: [
    ['glass_dome', 'glasshouse dome', 'custom', 0, 2.6, -0.05, 0, 0, ['RECOLORED', 'HEIGHT_TIER', 'ROOF_PITCH', 'LANTERN_LIT']],
    ['koi_fountain', 'koi lotus fountain', 'fountain', -0.95, 0.95, 2.25, 0, 0, 'fountain'],
    ...frontRingRows({
      stall: 'orchid seed stall', stripes: 'stripesEmerald', house: 'botany pavilion', roof: 'roofCopper',
      cart: 'potting barrow', cartHex: 0xd9487a, lamp: 'botanical lamp', person: 'head botanist', coat: 0x3b7a57,
      casks: 'terracotta pots', banner: 'flora banner', flagHex: 0x2d7a5b, tree: 'cypress hedge', treeKind: 'cypress', treeHex: 0x2f6b47, bench: 'garden bench', benchHex: 0x3b6352,
    }),
    ...rearRows({
      arch: 'conservatory gate', house: 'orchid potting shed', roof: 'roofCopper', stall: 'herb press stall',
      casks: 'compost casks', lamp: 'arbor lamp', tree: 'back palm topiary', treeKind: 'round', treeHex: 0x4ca165,
    }),
  ],
  setup(ctx, THREE, _tex, _ed, isDusk, specs) {
    addAccentBeds(ctx, [[-1.65, 3.35, 0.4], [1.95, 3.35, -0.4], [-3.45, 0.95, 1.2]], 0xd9488b);
    mountProp(ctx, specs[0], buildGlassDome(THREE, isDusk), 0, -0.05, 0);
  },
});
