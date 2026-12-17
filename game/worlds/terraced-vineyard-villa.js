import * as THREE from '../vendor/three.module.min.js';
import * as W from './world-builder-primitives.js';

const { KIT, K, box, cyl, sph, addSolidMesh: M } = W;

function buildGrapeRow(hex = 0x6f2d8c) {
  const row = new THREE.Group();
  for (let i = -1; i <= 1; i++) {
    M(row, cyl(0.05, 0.06, 0.9, 8), 0x7d5029, i * 0.75, 0.45, 0);
    M(row, box(0.72, 0.44, 0.38), 0x2ea342, i * 0.75, 0.74, 0);
    M(row, sph(0.18, 8), hex, i * 0.75, 0.56, 0.22, { roughness: 0.4, tag: 'paintable' }).userData.countable = true;
  }
  return row;
}

export function buildTerracedVineyardVilla() {
  const c = W.createWorldContext();
  W.addGroundDisc(c.root, 6.02, { cobble: false, colorHex: 0x8cc256 });
  W.addGroundDetail(c.root, 'terrace');
  M(c.root, cyl(3.35, 3.65, 0.62, 22), 0xebd9b7, 0, 0.31, -0.55);
  M(c.root, new THREE.TorusGeometry(0.95, 0.18, 8, 18, Math.PI), 0xcc5834, 0, 0.65, 2.05);
  const villa = c.cot(0, -0.65, -0.2, 0xffe4b3, '#cc5432', '#c92e28', true, 2.65, 2.05, 2.05, 0x2a7d58, '#a63e22', 0.62);
  c.markOccluder(villa.house);
  c.reg('awn', villa.awningGroup, 'Villa awning', K.awn);
  c.reg('smk', villa.chimneyGroup, 'Villa smoke', K.smk);
  c.reg('rf', villa.roof, 'Villa roof', K.rf);
  const cel = c.cot(-1.55, -3.55, Math.PI, 0xf7dbb3, '#c45b32', '#227a58', false);
  c.reg('b-sht', cel.shutterGroup, 'Cellar shutters', K.sht, true);
  c.reg('b-rf', cel.roof, 'Cellar roof', K.rf, true);
  c.reg('b-crk', W.addCrateStack(c.root, 1.65, -3.65, 0x8f562b, 0xc93b32), 'Oak casks', K.crk, true);
  [[-3.85, 0.85], [3.95, 0.75], [-3.55, -2.35], [3.65, -2.25]].forEach(([cx, cz], i) => c.slip(`cyp-${i}`, KIT.tree('cypress', 0x2f7d46), 'Tuscan cypress', cx, cz, 0, K.tr, cz < -1));
  c.batch([
    ['row-a', buildGrapeRow(0x732d91), 'West trellis', -2.45, 2.55, 0.25, K.plt],
    ['row-b', buildGrapeRow(0x8835a3), 'East trellis', 2.45, 2.45, -0.25, K.plt],
    ['crt', KIT.cart('#8a2c6b'), 'Harvest wagon', 0.1, 3.55, 0, K.crt],
    ['lmp', KIT.lamp(), 'Terrace lantern', -1.85, 3.85, 0, K.lmp],
    ['bnt', KIT.bunting(0xd4382c, 0xf4c236), 'Harvest bunting', 2.15, 3.85, 0, K.bnt],
    ['b-plt', KIT.planter(0xe8483b), 'Rear planter', 0.15, -4.35, 0, K.plt, true],
    ['b-lmp', KIT.lamp(), 'Villa lamp', 2.95, -3.15, 0, K.lmp, true],
  ]);
  c.addProp(KIT.villager(0xd4562c, 0xf2c95c), -0.9, 2.1);
  return c;
}
