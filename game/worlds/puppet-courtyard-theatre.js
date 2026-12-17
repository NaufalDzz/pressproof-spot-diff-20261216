import * as THREE from '../vendor/three.module.min.js';
import * as W from './world-builder-primitives.js';

const { KIT, K, box, addSolidMesh: M } = W;

function buildPuppetStageProscenium() {
  const st = new THREE.Group();
  M(st, box(3.2, 0.52, 2), 0xa86b3a, 0, 0.26, 0);
  for (const sx of [-1.35, 1.35]) {
    M(st, box(0.42, 2.45, 0.48), 0xf7e4ba, sx, 1.72, 0.68);
    M(st, box(0.48, 2.15, 0.22), 0xc9242b, sx * 0.76, 1.62, 0.86, { tag: 'paintable' });
  }
  M(st, box(3.35, 0.56, 0.68), 0xeab946, 0, 3.15, 0.68, { metalness: 0.7, roughness: 0.28 });
  M(st, box(2.65, 2.35, 0.16), 0x265b9c, 0, 1.7, -0.75);
  const p = KIT.villager(0xf2b924, 0xd42c28);
  p.scale.setScalar(1.35);
  p.position.set(0, 0.52, 0.2);
  st.add(p);
  return { st, p };
}

export function buildPuppetCourtyardTheatre() {
  const c = W.createWorldContext();
  W.addGroundDisc(c.root, 6.02, { baseTex: '#f0dfbe', stoneTex: '#dcc79f' });
  W.addGroundDetail(c.root, 'courtyard');
  const { st, p } = buildPuppetStageProscenium();
  c.markOccluder(c.addProp(st, 0, -0.55, -0.22));
  c.reg('hero', p, 'Lead marionette', ['recolored', 'turned', 'lifted']);
  const hL = c.cot(-3.35, 1.35, 0.72, 0xffe0c4, '#c94c32', '#c9262e');
  c.reg('awn-l', hL.awningGroup, 'Left awning', K.awn);
  c.reg('smk-l', hL.chimneyGroup, 'Greenroom smoke', K.smk);
  const hR = c.cot(3.4, 1.25, -0.72, 0xfae6b8, '#b85a2c', '#1d64bd', false);
  c.reg('awn-r', hR.awningGroup, 'Right awning', K.awn);
  c.reg('rf-r', hR.roof, 'Box-office roof', K.rf);
  c.reg('b-crk', W.addCrateStack(c.root, 2.35, -3.05, 0xb84c2c, 0xf0b524), 'Costume trunks', K.crk, true);
  c.batch([
    ['crt', KIT.cart('#d9364a'), 'Mask cart', -1.65, 3.35, 0.3, K.crt],
    ['plt', KIT.planter(0xe83b44), 'Rose trough', 1.85, 3.45, 0, K.plt],
    ['lmp', KIT.lamp(), 'Plaza lamp', 0.15, 3.95, 0, K.lmp],
    ['tr', KIT.tree('round', 0x4aa84c), 'Courtyard elm', -4.05, -0.45, 0, K.tr],
    ['b-bnt', KIT.bunting(0xd42c28, 0xf4c53b), 'Back banner', 0, -3.75, 0, K.bnt, true],
    ['b-crt', KIT.cart('#22789c'), 'Prop cart', -2.25, -3.15, 2.6, K.crt, true],
    ['b-tr', KIT.tree('cypress', 0x358748), 'Stage cypress', 3.75, -1.65, 0, K.tr, true],
    ['b-lmp', KIT.lamp(), 'Stage-door lamp', -3.65, -2.05, 0, K.lmp, true],
    ['b-plt', KIT.planter(0x9b36b8), 'Backstage blooms', 0.55, -4.55, 0, K.plt, true],
  ]);
  c.addProp(KIT.villager(0x2867bd, 0xf2c549), -0.7, 2.2);
  c.addProp(KIT.villager(0x228c5c, 0xd43228), 0.95, 2.3);
  return c;
}
