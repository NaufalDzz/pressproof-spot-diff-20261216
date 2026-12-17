import * as THREE from '../vendor/three.module.min.js';
import * as W from './world-builder-primitives.js';

const { KIT, K, cyl, addSolidMesh: M } = W;
const H = Math.PI;

function buildBrassObservatoryTower() {
  const obs = new THREE.Group();
  M(obs, cyl(1.75, 1.92, 2.25, 22), 0xf4e6ca, 0, 1.12, 0);
  const dome = M(obs, new THREE.SphereGeometry(1.75, 20, 14, 0, H * 2, 0, H / 2), 0x249c88, 0, 2.24, 0, { roughness: 0.32, metalness: 0.45, tag: 'isRoof' });
  M(obs, new THREE.TorusGeometry(1.77, 0.1, 8, 28), 0xf4c442, 0, 2.26, 0, { roughness: 0.24, metalness: 0.84 }).rotation.x = H / 2;
  const tg = new THREE.Group();
  tg.position.set(0, 3.12, 0.92);
  M(tg, cyl(0.32, 0.42, 2.45, 14), 0xf4c442, 0, 0.56, 0.72, { roughness: 0.22, metalness: 0.85, tag: 'paintable' }).rotation.x = H / 3;
  obs.add(tg);
  return { obs, tg, dome };
}

function buildArmillary() {
  const a = new THREE.Group();
  M(a, cyl(0.42, 0.56, 0.62), 0xdcc9a6, 0, 0.31, 0);
  M(a, new THREE.TorusGeometry(0.56, 0.055, 10, 22), 0xe5b84b, 0, 1.18, 0, { metalness: 0.78, tag: 'paintable' });
  M(a, new THREE.TorusGeometry(0.45, 0.045, 10, 18), 0xe5b84b, 0, 1.18, 0, { metalness: 0.78 }).rotation.y = H / 2;
  return a;
}

export function buildHilltopBrassObservatory() {
  const c = W.createWorldContext();
  W.addGroundDisc(c.root, 6.02, { baseTex: '#ede0c4', stoneTex: '#d8c7a3' });
  W.addGroundDetail(c.root, 'plaza');
  const { obs, tg, dome } = buildBrassObservatoryTower();
  c.markOccluder(c.addProp(obs, -0.25, -0.45, -0.35));
  c.reg('scope', tg, 'Brass refractor', K.bt);
  c.reg('dome', dome, 'Copper dome', K.rf);
  const st = c.cot(-3.15, 1.55, 0.58, 0xf7e7c8, '#357a7d', '#1c5db5', true, 1.75, 1.45, 1.45, 0xc97b22);
  c.reg('awn', st.awningGroup, 'Study awning', K.awn);
  c.reg('smk', st.chimneyGroup, 'Study chimney', K.smk);
  const bk = c.cot(-2.15, -3.35, 2.75, 0xf2dfc0, '#c45b35', '#c92e28', false);
  c.reg('b-sht', bk.shutterGroup, 'Chart shutters', K.sht, true);
  c.reg('b-rf', bk.roof, 'Chart roof', K.rf, true);
  c.reg('b-crk', W.addCrateStack(c.root, 0.35, -4.25, 0x7d5836, 0x2675a6), 'Lens crates', K.crk, true);
  const bArm = buildArmillary();
  bArm.scale.setScalar(0.85);
  c.batch([
    ['arm', buildArmillary(), 'Armillary sphere', 2.25, 2.35, 0, ['recolored', 'shadow-cast']],
    ['bnt', KIT.bunting(0x1f62bd, 0xf2c144), 'Equinox flags', -0.6, 3.75, 0, K.bnt],
    ['cyp', KIT.tree('cypress', 0x35824b), 'Hilltop cypress', 3.95, 0.85, 0, K.tr],
    ['lmp', KIT.lamp(), 'Terrace lamp', -2.05, 3.35, 0, K.lmp],
    ['crt', KIT.cart('#c9345c'), 'Star-chart cart', 1.15, 3.95, -0.3, K.crt],
    ['plt', KIT.planter(0x2885d9), 'Terrace box', 3.55, 2.55, 0, K.plt],
    ['b-arm', bArm, 'North sundial', 2.25, -3.15, 0, ['omitted', 'turned', 'shadow-cast'], true],
    ['b-lmp', KIT.lamp(), 'North lantern', 3.75, -1.75, 0, K.lmp, true],
    ['b-pin', KIT.tree('pine', 0x2d7d4b), 'North pine', -3.85, -1.95, 0, K.tr, true],
  ]);
  c.addProp(KIT.villager(0x284e87, 0xf2c144), 0.6, 2.4);
  return c;
}
