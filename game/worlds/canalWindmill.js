import { addMesh, boxG, coneG, cylG, stdMat } from '../stage/propKitA.js';
import { addAccentBeds, addFlatRing, defineWorld, frontRingRows, mountProp, rearRows } from './worldHelpers.js';

function buildWindmill(THREE, tex) {
  const root = new THREE.Group();
  const body = addMesh(root, cylG(0.76, 1.16, 3.1, 8), stdMat({ map: tex.brick }), [0, 1.55, 0]);
  const roof = addMesh(root, coneG(0.95, 1.05, 8), stdMat({ map: tex.roofSlate }), [0, 3.55, 0]);
  const hub = new THREE.Group();
  hub.position.set(0, 2.85, 0.95);
  const sailMat = stdMat({ color: 0xf7ecd2 });
  const sparMat = stdMat({ color: 0x5c361c });
  for (let i = 0; i < 4; i += 1) {
    const arm = new THREE.Group();
    arm.rotation.z = (i * Math.PI) / 2 + 0.35;
    addMesh(arm, boxG(0.1, 1.85, 0.06), sparMat, [0, 0.92, 0], false);
    addMesh(arm, boxG(0.42, 1.35, 0.03), sailMat, [0.22, 1.05, 0.02]);
    hub.add(arm);
  }
  root.add(hub);
  return { root, occluders: [body, roof], hub, parts: { roof, body, accent: roof, extraY: 4.15 } };
}

export const WINDMILL_WORLD = defineWorld({
  id: 'canal-windmill',
  index: 3,
  name: 'Canal Lock & Windmill',
  shortName: 'Canal Windmill',
  subtitle: 'Turning sails, canal ring & tulip beds',
  nouns: ['Breeze', 'Sluice', 'Mill', 'Sail'],
  deck: 'meadow',
  rows: [
    ['windmill', 'brick windmill', 'custom', 0, 3.1, -0.05, 0.05, 0, ['ROOF_PITCH', 'HEIGHT_TIER', 'RECOLORED', 'FLAG_DIR']],
    ['canal_barge', 'canal grain barge', 'boat', -1.05, 0.55, 2.45, 0.6, 0, 'boat', 0x7c4624, 0xd89b1c],
    ...frontRingRows({
      stall: 'canal market stall', stripes: 'stripesEmerald', house: 'miller house', roof: 'roofTerracotta',
      cart: 'tulip barrow', cartHex: 0xe04f3e, lamp: 'towpath lantern', person: 'head miller', coat: 0x2d5c8c, hat: 0xf2e4c8,
      casks: 'grain sack stack', banner: 'lock pennant', tree: 'canal willow', treeHex: 0x5d9448, bench: 'lockside bench',
    }),
    ...rearRows({
      arch: 'sluice gate arch', house: 'north lock house', roof: 'roofOchre', stall: 'bulb grower stall',
      casks: 'oil barrels', lamp: 'back lock lamp', tree: 'dyke cypress', treeHex: 0x3f7545,
    }),
  ],
  setup(ctx, THREE, tex, _ed, _dusk, specs) {
    addFlatRing(ctx, 1.95, 2.88, { map: tex.water, roughness: 0.25 });
    addAccentBeds(ctx, [[-3.35, 1.15, 0.8], [-1.55, 3.65, 0.25], [2.45, 3.05, -0.5]], 0xe63e38);
    addAccentBeds(ctx, [[-2.95, 1.75, 0.8], [1.95, 3.55, -0.45]], 0xf5c336);
    const mill = buildWindmill(THREE, tex);
    mountProp(ctx, specs[0], mill, 0, -0.05, 0.05);
    ctx.animators.push((t) => {
      mill.hub.rotation.z = -t * 0.65;
    });
  },
});
