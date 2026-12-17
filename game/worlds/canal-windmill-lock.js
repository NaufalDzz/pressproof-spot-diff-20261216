import * as THREE from '../vendor/three.module.min.js';
import * as W from './world-builder-primitives.js';

const { KIT, K, box, cone, cyl, addSolidMesh: M } = W;

function buildDutchWindmill() {
  const mill = new THREE.Group();
  M(mill, cyl(0.92, 1.38, 3.4), 0xd46a44, 0, 1.7, 0);
  M(mill, cone(1.12, 1.15), 0x3a5d6e, 0, 3.9, 0, { tag: 'isRoof' });
  const sails = new THREE.Group();
  sails.position.set(0, 3.05, 1.05);
  M(sails, cyl(0.18, 0.18, 0.35), 0x5c371c, 0, 0, 0).rotation.x = Math.PI / 2;
  for (let i = 0; i < 4; i++) {
    const arm = new THREE.Group();
    arm.rotation.z = (i * Math.PI) / 2 + 0.35;
    M(arm, box(0.12, 2.25, 0.08), 0x6b3e1e, 0, 1.15, 0);
    M(arm, box(0.46, 1.85, 0.05), 0xfff6e0, 0.26, 1.25, 0, { tag: 'paintable' });
    sails.add(arm);
  }
  mill.add(sails);
  return { mill, sails };
}

export function buildCanalWindmillLock() {
  const c = W.createWorldContext();
  W.addGroundDisc(c.root, 6.02, { cobble: false, colorHex: 0x7bc268 });
  W.addCanalStrip(c.root, { x: 1.5, width: 2.1, rotY: 0.08, topHex: '#2fc2cc', deepHex: '#18889e' });
  const { mill, sails } = buildDutchWindmill();
  c.markOccluder(c.addProp(mill, -1.85, -0.55, -0.32));
  c.reg('sails', sails, 'Windmill sails', K.bt);
  c.addProp(KIT.bridge(2.7, 1.05), 1.5, 0.9, 0.08);
  const lk = c.cot(3.85, 1.35, -0.8, 0xfce7bd, '#c85032', '#228759');
  c.reg('awn', lk.awningGroup, 'Lock awning', K.awn);
  c.reg('smk', lk.chimneyGroup, 'Lock smoke', K.smk);
  const bk = c.cot(-1.75, -3.5, Math.PI, 0xffe1c2, '#2f6e7c', '#d43a2c', false);
  c.reg('b-sht', bk.shutterGroup, 'Miller shutters', K.sht, true);
  c.reg('b-rf', bk.roof, 'Miller roof', K.rf, true);
  c.reg('b-crk', W.addCrateStack(c.root, 0.1, -4.15, 0xd4963a, 0xc93b32), 'Cheese crates', K.crk, true);
  c.batch([
    ['barge', KIT.boat(0x1f6dc4), 'Canal barge', 1.35, 3.15, 1.5, K.bt],
    ['tulip-a', KIT.planter(0xe83b4a), 'Red tulips', -3.35, 2.75, 0, K.plt],
    ['tulip-b', KIT.planter(0x9b36b8), 'Violet tulips', -1.45, 3.65, 0, K.plt],
    ['cart', KIT.cart('#e89a19'), 'Cheese cart', -0.1, 2.45, 0.25, K.crt],
    ['buoy', KIT.buoy(), 'Channel buoy', 2.45, 3.75, 0, ['omitted', 'stretched']],
    ['tree-f', KIT.tree('round', 0x4ca64a), 'Canal willow', -4.25, 0.55, 0, K.tr],
    ['lamp-f', KIT.lamp(), 'Bridge lamp', 3.95, -0.35, 0, K.lmp],
    ['b-boat', KIT.boat(0xe0482b, true), 'Lock skiff', 1.65, -2.95, -1.55, ['recolored', 'omitted'], true],
    ['b-lamp', KIT.lamp(), 'Lock lantern', 3.55, -2.25, 0, K.lmp, true],
    ['b-tree', KIT.tree('cypress', 0x3b8f48), 'Dike cypress', -3.95, -2.25, 0, K.tr, true],
    ['b-bnt', KIT.bunting(0xd43a2c, 0xf4c236), 'Lock bunting', -0.25, -2.55, 0, K.bnt, true],
  ]);
  return c;
}
