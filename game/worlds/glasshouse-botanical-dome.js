import * as THREE from '../vendor/three.module.min.js';
import * as W from './world-builder-primitives.js';

const { KIT, K, cone, cyl, sph, addSolidMesh: M } = W;
const H = Math.PI;

function buildVictorianGlassDome() {
  const d = new THREE.Group();
  M(d, cyl(2.25, 2.38, 0.55, 22), 0xe8dcc2, 0, 0.28, 0);
  M(d, cyl(2.12, 2.12, 1.35, 16), 0x8be2e6, 0, 1.2, 0, { roughness: 0.16, opacity: 0.72, shadow: false });
  M(d, new THREE.SphereGeometry(2.12, 18, 12, 0, H * 2, 0, H / 2), 0x8be2e6, 0, 1.85, 0, { roughness: 0.16, opacity: 0.72 });
  for (let i = 0; i < 8; i++) M(d, cyl(0.045, 0.045, 1.45, 6), 0xf7f9fa, Math.cos((i * H) / 4) * 2.13, 1.2, Math.sin((i * H) / 4) * 2.13, { shadow: false });
  const palm = KIT.tree('round', 0x2c9c56);
  palm.scale.set(1.3, 1.5, 1.3);
  palm.position.y = 0.55;
  d.add(palm);
  return { dome: d, finial: M(d, cone(0.32, 0.92, 8), 0xdca43b, 0, 4.25, 0, { metalness: 0.75, tag: 'paintable' }) };
}

export function buildGlasshouseBotanicalDome() {
  const c = W.createWorldContext();
  W.addGroundDisc(c.root, 6.02, { cobble: false, colorHex: 0x76c260 });
  W.addGroundDetail(c.root, 'parterre');
  for (let i = 0; i < 8; i++) {
    const a = (i * H) / 4 + 0.39;
    M(c.root, sph(0.32, 8), [0xe83878, 0xf5b822, 0x2a7de0, 0xf05c2e][i % 4], Math.cos(a) * 3.15, 0.24, Math.sin(a) * 3.15, { roughness: 0.48 });
  }
  const { dome, finial } = buildVictorianGlassDome();
  c.markOccluder(c.addProp(dome, 0, -0.35));
  c.reg('finial', finial, 'Glass spire', ['recolored', 'scaled', 'stretched']);
  const koi = W.addRoundWaterPool(c.root, 1.95, 2.95, 1.25, 0xe8d9be);
  c.reg('lotus', M(koi, sph(0.32), 0xf05688, 0, 0.28, 0, { tag: 'paintable' }), 'Koi lotus', ['recolored', 'omitted']);
  c.reg('b-pots', W.addCrateStack(c.root, 2.85, -2.85, 0xc76934, 0x359656), 'Clay pots', K.crk, true);
  c.batch([
    ['cart', KIT.cart('#228a5c'), 'Potting cart', -2.45, 2.85, 0.4, K.crt],
    ['box-a', KIT.planter(0xf2b522), 'Marigold box', -0.45, 3.85, 0, K.plt],
    ['cyp', KIT.tree('cypress', 0x2d8a4b), 'Garden cypress', -4.05, 0.85, 0, K.tr],
    ['lmp', KIT.lamp(), 'Garden lantern', 3.95, 0.95, 0, K.lmp],
    ['bnt', KIT.bunting(0xe8486e, 0xf2c544), 'Botanical flags', -3.35, -0.55, 1.1, K.bnt],
    ['oak', KIT.tree('round', 0x52ad4c), 'Magnolia tree', 3.55, 2.55, 0, K.tr],
    ['rose', KIT.planter(0xd9364a), 'Rose planter', -1.85, 4.15, 0, K.plt],
    ['b-crt', KIT.cart('#c9345c'), 'Seed bench', -1.95, -3.55, 2.85, K.crt, true],
    ['b-box', KIT.planter(0x2e85d9), 'Hydrangea box', 0.65, -3.95, 0, K.plt, true],
    ['b-lmp', KIT.lamp(), 'Hedge lamp', -3.65, -2.25, 0, K.lmp, true],
    ['b-pin', KIT.tree('pine', 0x287848), 'Conservatory pine', 4.05, -1.25, 0, K.tr, true],
    ['b-bnt', KIT.bunting(0x228c64, 0xf2b924), 'Greenhouse flags', -0.45, -4.45, 0, K.bnt, true],
  ]);
  c.addProp(KIT.villager(0x288557, 0xf2c95c), -0.9, 2.2);
  return c;
}
