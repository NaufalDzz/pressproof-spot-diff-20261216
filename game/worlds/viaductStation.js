import { addMesh, boxG, coneG, cylG, sphG, stdMat } from '../stage/propKitA.js';
import { addFlatRing, defineWorld, frontRingRows, mountProp, rearRows } from './worldHelpers.js';

function buildStationHall(THREE, tex, isDusk) {
  const root = new THREE.Group();
  const hall = addMesh(root, boxG(2.35, 1.55, 1.5), stdMat({ map: tex.brick }), [0, 0.775, 0]);
  const vault = addMesh(root, cylG(0.76, 0.76, 2.42, 16), stdMat({ map: tex.roofSlate, color: 0x688296 }), [0, 1.58, 0]);
  vault.rotation.z = Math.PI / 2;
  const clockRim = addMesh(root, cylG(0.42, 0.42, 0.1, 16), stdMat({ color: 0xd4a23e, metalness: 0.5 }), [0, 1.66, 0.76], false);
  clockRim.rotation.x = Math.PI / 2;
  addMesh(root, new THREE.CircleGeometry(0.36, 16), stdMat({ map: tex.clockFace, emissive: isDusk ? 0xffc66b : 0, emissiveIntensity: isDusk ? 0.2 : 0 }), [0, 1.66, 0.82], false);
  const spire = addMesh(root, coneG(0.44, 0.72, 4), stdMat({ color: 0x8f3a2b }), [0, 2.62, 0]);
  spire.rotation.y = Math.PI / 4;
  return { root, occluders: [hall, vault], parts: { body: hall, roof: vault, clockRim, accent: spire, extraY: 3.0 } };
}

function buildLocomotive(THREE) {
  const root = new THREE.Group();
  const boiler = addMesh(root, cylG(0.32, 0.32, 1.25, 12), stdMat({ color: 0x266b4e, metalness: 0.25 }), [0.12, 0.44, 0]);
  boiler.rotation.z = Math.PI / 2;
  const cab = addMesh(root, boxG(0.56, 0.72, 0.66), stdMat({ color: 0x1e4d3a }), [-0.55, 0.58, 0]);
  addMesh(root, cylG(0.11, 0.08, 0.36, 10), stdMat({ color: 0xd4a23e, metalness: 0.6 }), [0.52, 0.84, 0], false);
  const smoke = new THREE.Group();
  smoke.position.set(0.52, 1.15, 0);
  const puffMat = stdMat({ color: 0xf7f3eb, roughness: 0.9 });
  for (let i = 0; i < 3; i += 1) addMesh(smoke, sphG(0.12 + i * 0.05, 8), puffMat, [-i * 0.2, i * 0.18, 0], false);
  root.add(smoke);
  return { root, parts: { accent: boiler, body: cab, smoke, extraY: 1.25 } };
}

export const VIADUCT_WORLD = defineWorld({
  id: 'viaduct-station',
  index: 7,
  name: 'Viaduct Steam Station',
  shortName: 'Viaduct Station',
  subtitle: 'Arched train hall, steam engine & signals',
  nouns: ['Express', 'Boiler', 'Signal', 'Terminus'],
  deckHex: 0xc2bcb2,
  rows: [
    ['station_hall', 'brick station hall', 'custom', 0, 2.2, 0.25, 0.05, 0, 'tower'],
    ['steam_loco', 'steam locomotive', 'custom', -0.95, 0.85, 2.25, 0.35, 0, ['RECOLORED', 'SMOKE_STEAM', 'MOVED', 'MIRROR_BENCH'], 0, 0, 0xc93b2b],
    ...frontRingRows({
      stall: 'newsstand kiosk', stripes: 'stripesCrimson', house: 'brick signal house', roof: 'roofSlate',
      cart: 'luggage trolley', cartHex: 0xb87d14, lamp: 'platform gaslamp', person: 'station master', coat: 0x26466d,
      casks: 'mail parcels', banner: 'rail semaphore', tree: 'viaduct tree', treeHex: 0x679c4c, bench: 'waiting bench',
    }),
    ...rearRows({
      arch: 'viaduct tunnel arch', house: 'north coal depot', roof: 'roofTerracotta', stall: 'tea cart stall', stripes: 'stripesEmerald',
      casks: 'coal bunkers', lamp: 'yard lamp', tree: 'embankment pine', treeKind: 'pine', treeHex: 0x3b6e49,
    }),
  ],
  setup(ctx, THREE, tex, _ed, isDusk, specs) {
    addFlatRing(ctx, 1.82, 2.66, { color: 0x3e444f, roughness: 0.85 });
    addFlatRing(ctx, 2.02, 2.08, { color: 0xd0d8e0, metalness: 0.5 }, 0.03);
    addFlatRing(ctx, 2.42, 2.48, { color: 0xd0d8e0, metalness: 0.5 }, 0.03);
    mountProp(ctx, specs[0], buildStationHall(THREE, tex, isDusk), 0, -0.1, 0.05);
    mountProp(ctx, specs[1], buildLocomotive(THREE), -0.95, 2.25, 0.35);
  },
});
