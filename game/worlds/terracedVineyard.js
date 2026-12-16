import { addMesh, boxG, coneG, cylG, stdMat } from '../stage/propKitA.js';
import { addAccentBeds, defineWorld, frontRingRows, mountProp, rearRows } from './worldHelpers.js';

function buildTuscanVilla(THREE, tex) {
  const root = new THREE.Group();
  const ochre = stdMat({ color: 0xe6bf7c, roughness: 0.74 });
  const mainWing = addMesh(root, boxG(2.3, 1.45, 1.45), ochre, [-0.15, 0.725, 0]);
  const mainRoof = addMesh(root, coneG(1.85, 0.85, 4), stdMat({ map: tex.roofTerracotta }), [-0.15, 1.86, 0]);
  mainRoof.rotation.y = Math.PI / 4;
  const campanile = addMesh(root, boxG(0.86, 2.65, 0.86), ochre, [0.95, 1.325, -0.2]);
  const bellCap = addMesh(root, coneG(0.74, 0.65, 4), stdMat({ map: tex.roofOchre }), [0.95, 2.95, -0.2]);
  bellCap.rotation.y = Math.PI / 4;
  for (const x of [-0.7, 0, 0.7]) addMesh(root, cylG(0.08, 0.08, 0.9, 8), stdMat({ color: 0xf4e4c4 }), [x, 0.45, 0.92]);
  const pergola = addMesh(root, boxG(1.8, 0.14, 0.56), stdMat({ color: 0x5c7d3b }), [0, 0.96, 0.92]);
  return { root, occluders: [mainWing, campanile], parts: { body: mainWing, roof: mainRoof, accent: pergola, extraY: 3.3 } };
}

export const VINEYARD_WORLD = defineWorld({
  id: 'terraced-vineyard',
  index: 8,
  name: 'Mediterranean Vineyard Villa',
  shortName: 'Vineyard Villa',
  subtitle: 'Ochre Tuscan villa, pergola & wine casks',
  nouns: ['Vintage', 'Terrace', 'Pergola', 'Harvest'],
  deck: 'meadow',
  deckHex: 0xf0d27a,
  rows: [
    ['bell_villa', 'tuscan bell villa', 'custom', 0, 2.4, 0.3, 0.06, 0, 'tower'],
    ['stone_well', 'courtyard fountain', 'fountain', -0.95, 0.95, 2.15, 0, 0, 'fountain'],
    ['olive_e', 'courtyard olive', 'tree', 3.65, 0.95, 0.55, 0, 0, 'tree', 'round', 0x7b9952],
    ...frontRingRows({
      stall: 'vintage tasting stall', stripes: 'stripesEmerald', house: 'cellar house', roof: 'roofOchre',
      cart: 'grape harvest cart', cartHex: 0x7a3e8c, lamp: 'terrace lantern', person: 'master vintner', coat: 0x8c3b46,
      casks: 'oak wine casks', banner: 'harvest banner', flagHex: 0xb87d14, tree: 'tuscan cypress', treeKind: 'cypress', treeHex: 0x3b6e3f, bench: 'terracotta bench', benchHex: 0x9c5531,
    }),
    ...rearRows({
      arch: 'vineyard archway', house: 'north cooper house', roof: 'roofTerracotta', stall: 'olive oil stall',
      casks: 'reserve barrels', lamp: 'pergola lamp', tree: 'back cypress', treeHex: 0x3b6e3f,
    }),
  ],
  setup(ctx, THREE, tex, _ed, _dusk, specs) {
    mountProp(ctx, specs[0], buildTuscanVilla(THREE, tex), 0, -0.05, 0.06);
    addAccentBeds(ctx, [[-1.65, 3.25, 0.35], [1.95, 3.35, -0.4], [-3.25, -1.85, 1.1]], 0x7a3e8c);
  },
});
