import * as THREE from '../vendor/three.module.min.js';
import { createStripedAwningTexture } from '../turntable/hand-painted-surface-textures.js';
import * as W from './world-builder-primitives.js';

const { KIT, K, box, cone, cyl, sph, addSolidMesh: M } = W;

function buildBigtopTent() {
  const t = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ map: createStripedAwningTexture('#d92c28', '#fff8e8'), roughness: 0.56 });
  const w = new THREE.Mesh(cyl(2.35, 2.55, 1.55, 22), mat);
  w.position.y = 0.78;
  w.castShadow = true;
  const cap = new THREE.Mesh(cone(2.65, 2.35, 22), mat);
  cap.position.y = 2.72;
  cap.castShadow = cap.userData.isRoof = true;
  const spire = new THREE.Group();
  spire.position.y = 3.9;
  M(spire, cyl(0.05, 0.06, 1, 10), 0xf0be42, 0, 0.45, 0, { metalness: 0.7 });
  M(spire, box(0.92, 0.38, 0.06), 0x1d68c4, 0.46, 0.74, 0, { tag: 'paintable' });
  t.add(w, cap, spire);
  return { tent: t, spire, cap };
}

export function buildCircusBigtopPavilion() {
  const c = W.createWorldContext();
  W.addGroundDisc(c.root, 6.02, { cobble: false, colorHex: 0xedd5a4 });
  const { tent, spire, cap } = buildBigtopTent();
  c.markOccluder(c.addProp(tent, 0, -0.25));
  c.reg('flag', spire, 'Bigtop flag', ['pennant-wind', 'recolored']);
  c.reg('cap', cap, 'Bigtop canopy', K.rf);
  const bln = new THREE.Group();
  [0xe83b44, 0xf7c225, 0x2682d6, 0x25a366].forEach((hex, i) => {
    M(bln, sph(0.28), hex, (i - 1.5) * 0.26, 1.45 + (i % 2) * 0.28, (i % 2 - 0.5) * 0.24, { roughness: 0.3, tag: 'paintable' }).userData.countable = true;
  });
  c.reg('b-crk', W.addCrateStack(c.root, 2.85, -2.85, 0xd9342b, 0xf2b522), 'Juggler trunks', K.crk, true);
  c.batch([
    ['tix', KIT.cart('#1d66c4'), 'Ticket wagon', -2.75, 2.55, 0.45, K.crt],
    ['pop', KIT.cart('#e89a19'), 'Popcorn cart', 2.85, 2.55, -0.45, K.crt],
    ['bln', bln, 'Carnival balloons', -1.05, 3.75, 0, ['count-changed', 'lifted', 'omitted']],
    ['bnt', KIT.bunting(0xd9322c, 0x228c64), 'Entry bunting', 1.15, 3.85, 0, K.bnt],
    ['lmp', KIT.lamp(), 'Midway lantern', -4.05, 0.75, 0, K.lmp],
    ['oak', KIT.tree('round', 0x4ca84a), 'Fairground oak', 4.15, 0.75, 0, K.tr],
    ['plt', KIT.planter(0xf03d4c), 'Ringmaster blooms', -3.75, -0.85, 0, K.plt],
    ['b-wag', KIT.cart('#9b3498'), 'Acrobat wagon', -2.05, -3.45, 2.8, K.crt, true],
    ['b-bnt', KIT.bunting(0xf0b222, 0x1d68c4), 'Back bunting', 0.85, -3.95, 0, K.bnt, true],
    ['b-lmp', KIT.lamp(), 'Back lamp', -3.55, -2.25, 0, K.lmp, true],
    ['b-tr', KIT.tree('cypress', 0x2f854d), 'Midway cypress', 3.95, -1.35, 0, K.tr, true],
    ['b-plt', KIT.planter(0x2885d9), 'Back flowers', -0.55, -4.35, 0, K.plt, true],
  ]);
  c.addProp(KIT.villager(0xd93228, 0x222222), -0.1, 2.65);
  c.addProp(KIT.villager(0x1f6dc4, 0xf2bc29), 1.3, 2.4);
  return c;
}
