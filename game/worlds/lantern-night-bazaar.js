import * as THREE from '../vendor/three.module.min.js';
import * as W from './world-builder-primitives.js';

const { KIT, K, box, cyl, sph, addSolidMesh: M } = W;

function buildLanternArchPavilion() {
  const pav = new THREE.Group();
  for (const sx of [-1.2, 1.2]) for (const sz of [-1.2, 1.2]) M(pav, cyl(0.18, 0.22, 2.2), 0xf7d8a8, sx, 1.1, sz);
  M(pav, box(2.95, 0.34, 2.95), 0xf7d8a8, 0, 2.32, 0);
  const dome = M(pav, new THREE.SphereGeometry(1.18, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), 0xd94832, 0, 2.48, 0, { roughness: 0.45, tag: 'isRoof' });
  const orb = M(pav, sph(0.42, 12), 0xffdf7a, 0, 1.65, 0, { emissive: 0xff9824, emissiveIntensity: 0.95, tag: 'isLanternWindow' });
  orb.userData.paintable = true;
  return { pav, orb, dome };
}

export function buildLanternNightBazaar() {
  const c = W.createWorldContext();
  W.addGroundDisc(c.root, 6.02, { baseTex: '#e6c28e', stoneTex: '#d4aa72' });
  const { pav, orb, dome } = buildLanternArchPavilion();
  c.markOccluder(c.addProp(pav, 0, -0.35));
  c.reg('orb', orb, 'Silk lantern', ['lantern-lit', 'recolored', 'lifted']);
  c.reg('dome', dome, 'Pavilion dome', K.rf);
  W.addRoundWaterPool(c.root, 0.1, 2.45, 1.05, 0x248296);
  c.reg('awn', c.cot(-3.55, -0.15, 1.25, 0xf7cfa0, '#c94c2c', '#8f2c8c', false).awningGroup, 'Silk awning', K.awn);
  const bk = c.cot(-2.05, -3.45, 2.85, 0xf5d6a6, '#257d8a', '#d94c24', false);
  c.reg('b-sht', bk.shutterGroup, 'Vault shutters', K.sht, true);
  c.reg('b-rf', bk.roof, 'Vault roof', K.rf, true);
  c.reg('b-crk', W.addCrateStack(c.root, 0.1, -4.25, 0xd97d24, 0xb82e5c), 'Incense chests', K.crk, true);
  c.batch([
    ['crt-a', KIT.cart('#d9305c', '#ffeeb8'), 'Saffron stall', -2.55, 2.45, 0.55, K.crt],
    ['crt-b', KIT.cart('#eb9617'), 'Carpet stall', 2.65, 2.35, -0.55, K.crt],
    ['bnt', KIT.bunting(0xf2a51a, 0xd42c5c), 'Lantern garland', 0.1, 3.95, 0, K.bnt],
    ['lmp', KIT.lamp(), 'Brass torch', 3.95, 0.45, 0, K.lmp],
    ['plt', KIT.planter(0xd9322c), 'Courtyard urns', -1.85, 3.95, 0, K.plt],
    ['palm', KIT.tree('cypress', 0x328a4b), 'Plaza palm', 3.65, -0.85, 0, K.tr],
    ['b-crt', KIT.cart('#218c6e', '#ffeeb8'), 'Back cart', 1.95, -3.35, -2.6, K.crt, true],
    ['b-tr', KIT.tree('cypress', 0x3b8a4b), 'Date tree', 3.75, -2.15, 0, K.tr, true],
    ['b-lmp', KIT.lamp(), 'Back brazier', -3.65, -2.15, 0, K.lmp, true],
  ]);
  c.addProp(KIT.villager(0xc9305c, 0xf5c84c), -1.1, 1.9);
  c.addProp(KIT.villager(0x1f7d8a, 0xfff5d6), 1.3, 2);
  return c;
}
