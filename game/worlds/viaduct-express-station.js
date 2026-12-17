import * as THREE from '../vendor/three.module.min.js';
import * as W from './world-builder-primitives.js';

const { KIT, K, box, cyl, addSolidMesh: M } = W;

function buildBrickViaductAndTrain() {
  const g = new THREE.Group();
  M(g, box(9.6, 0.34, 1.48), 0xc25a3c, 0, 1.65, 0);
  for (let i = -2; i <= 2; i++) M(g, box(0.68, 1.56, 1.38), 0xc25a3c, i * 1.95, 0.78, 0);
  for (const sz of [-0.36, 0.36]) M(g, box(9.5, 0.08, 0.09), 0x454f57, 0, 1.86, sz, { metalness: 0.55 });
  const loco = new THREE.Group();
  loco.position.set(-0.35, 1.9, 0);
  M(loco, cyl(0.42, 0.42, 1.75, 14), 0x1e8050, 0.35, 0.52, 0, { roughness: 0.35, tag: 'paintable' }).rotation.z = Math.PI / 2;
  M(loco, box(0.95, 1.15, 0.96), 0x1e8050, -0.85, 0.72, 0, { roughness: 0.35, tag: 'paintable' });
  M(loco, cyl(0.14, 0.11, 0.52), 0xe8bc48, 0.92, 1.05, 0, { metalness: 0.75 });
  M(loco, box(1.85, 0.92, 0.9), 0xc9342b, -2.55, 0.62, 0, { roughness: 0.42 });
  g.add(loco);
  return { g, loco };
}

export function buildViaductExpressStation() {
  const c = W.createWorldContext();
  W.addGroundDisc(c.root, 6.02, { baseTex: '#e8d8bd', stoneTex: '#d4c19e' });
  const { g, loco } = buildBrickViaductAndTrain();
  c.markOccluder(c.addProp(g, 0, -0.35, -0.18));
  c.reg('loco', loco, 'Steam locomotive', ['recolored', 'slid', 'lifted']);
  const st = c.cot(-2.25, 2.55, 0.25, 0xffe7bd, '#2f6b7d', '#c92e28', true, 2.25, 1.62, 1.55, 0x227858);
  c.reg('awn', st.awningGroup, 'Ticket awning', K.awn);
  c.reg('smk', st.chimneyGroup, 'Station smoke', K.smk);
  c.reg('rf', st.roof, 'Station roof', K.rf);
  const dep = c.cot(-1.95, -3.35, 2.9, 0xdcebf2, '#b84c32', '#e89b19', false);
  c.reg('b-sht', dep.shutterGroup, 'Signal shutters', K.sht, true);
  c.reg('b-rf', dep.roof, 'Depot roof', K.rf, true);
  c.reg('b-crk', W.addCrateStack(c.root, 3.05, -2.55, 0x9c6232, 0xc93b2e), 'Mail crates', K.crk, true);
  c.batch([
    ['crt', KIT.cart('#1d68c4'), 'Luggage trolley', 1.65, 2.85, -0.35, K.crt],
    ['lmp', KIT.lamp(), 'Signal lamp', 3.75, 1.35, 0, K.lmp],
    ['oak', KIT.tree('round', 0x4ca64a), 'Station oak', -4.25, 1.15, 0, K.tr],
    ['plt', KIT.planter(0xe8483b), 'Platform blooms', -0.25, 3.85, 0, K.plt],
    ['bnt', KIT.bunting(0x1f6bc7, 0xf2bc29), 'Express flags', 3.15, 2.95, 0, K.bnt],
    ['b-bnt', KIT.bunting(0x1f6bc7, 0xd9322c), 'Rail bunting', 1.15, -3.75, 0, K.bnt, true],
    ['b-lmp', KIT.lamp(), 'Yard lamp', -3.65, -2.15, 0, K.lmp, true],
    ['b-tr', KIT.tree('cypress', 0x35824b), 'Signal cypress', 4.15, -1.05, 0, K.tr, true],
  ]);
  c.addProp(KIT.villager(0x1d4278, 0xd9322c), 0.1, 2.5);
  return c;
}
