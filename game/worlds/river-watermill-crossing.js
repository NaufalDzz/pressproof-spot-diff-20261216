import * as THREE from '../vendor/three.module.min.js';
import * as W from './world-builder-primitives.js';

const { KIT, K, box, addSolidMesh: M } = W;
const H = Math.PI;

function buildWaterwheel() {
  const w = new THREE.Group();
  M(w, new THREE.TorusGeometry(0.95, 0.11, 10, 22), 0x8a5428, 0, 0, 0, { tag: 'paintable' }).rotation.y = H / 2;
  for (let i = 0; i < 8; i++) M(w, box(0.42, 0.14, 0.34), 0x8a5428, 0, Math.sin((i * H) / 4) * 0.95, Math.cos((i * H) / 4) * 0.95).rotation.x = -(i * H) / 4;
  return w;
}

export function buildRiverWatermillCrossing() {
  const c = W.createWorldContext();
  W.addGroundDisc(c.root, 6.02, { cobble: false, colorHex: 0x7ec46b });
  W.addCanalStrip(c.root, { x: 1.25, width: 2.15, rotY: -0.22, topHex: '#35cbd4', deepHex: '#1896ad' });
  const m = c.cot(-1.45, -0.35, -0.22, 0xf4e4c4, '#b85032', '#228258', true, 2.35, 1.85, 1.9, 0x26658c);
  c.markOccluder(m.house);
  c.reg('smk', m.chimneyGroup, 'Mill smoke', K.smk);
  c.reg('awn', m.awningGroup, 'Mill awning', K.awn);
  c.reg('rf', m.roof, 'Mill roof', K.rf);
  c.reg('whl', c.addProp(buildWaterwheel(), -0.08, -0.15, -0.22, 0.92), 'Waterwheel', ['recolored', 'scaled']);
  c.addProp(KIT.bridge(2.7, 1.15), 1.05, 1.65, -0.22);
  const bk = c.cot(-2.25, -3.4, 2.8, 0xffe4b8, '#c9682c', '#c92e28', false);
  c.reg('b-sht', bk.shutterGroup, 'Granary shutters', K.sht, true);
  c.reg('b-rf', bk.roof, 'Granary roof', K.rf, true);
  c.reg('b-crk', W.addCrateStack(c.root, 0.15, -4.15, 0xd4a45e, 0x2675a6), 'Grain sacks', K.crk, true);
  c.batch([
    ['boat', KIT.boat(0xd93a2b), 'River skiff', 1.65, -1.65, 1.35, K.bt],
    ['crt', KIT.cart('#e89b1c'), 'Flour cart', -2.45, 2.75, 0.4, K.crt],
    ['oak', KIT.tree('round', 0x4ca84a), 'Riverbank oak', 3.95, 1.45, 0, K.tr],
    ['plt', KIT.planter(0xf2b522), 'Sunflower box', -0.65, 3.75, 0, K.plt],
    ['buoy', KIT.buoy(), 'River buoy', 1.25, 3.65, 0, ['omitted', 'stretched']],
    ['lmp', KIT.lamp(), 'Mill lamp', -3.95, 0.85, 0, K.lmp],
    ['b-lmp', KIT.lamp(), 'Bridge lamp', 3.55, -2.15, 0, K.lmp, true],
    ['b-tr', KIT.tree('pine', 0x2f854d), 'Upstream pine', -3.95, -1.85, 0, K.tr, true],
    ['b-bnt', KIT.bunting(0x228258, 0xf2b924), 'Weir bunting', 2.45, -3.35, 0, K.bnt, true],
  ]);
  return c;
}
