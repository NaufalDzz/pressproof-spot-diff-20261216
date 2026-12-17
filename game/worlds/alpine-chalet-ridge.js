import * as THREE from '../vendor/three.module.min.js';
import * as W from './world-builder-primitives.js';

const { KIT, K, box, cyl, addSolidMesh: M } = W;

function buildCableCarRig() {
  const rig = new THREE.Group();
  M(rig, cyl(0.18, 0.34, 4.35, 8), 0x455866, 0, 2.18, 0, { metalness: 0.5 });
  M(rig, box(2.1, 0.16, 0.24), 0x455866, 0, 4.18, 0, { metalness: 0.5 });
  const g = new THREE.Group();
  g.position.set(1.15, 2.75, 0.45);
  M(g, box(1.12, 0.84, 0.78), 0xd92e28, 0, 0, 0, { roughness: 0.38, tag: 'paintable' });
  M(g, box(0.92, 0.34, 0.82), 0xfff1a8, 0, 0.12, 0, { emissive: 0xffb338, emissiveIntensity: 0.35, tag: 'isLanternWindow' });
  M(g, cyl(0.04, 0.04, 1.15, 8), 0x455866, 0, 0.92, 0);
  rig.add(g);
  return { rig, g };
}

export function buildAlpineChaletRidge() {
  const c = W.createWorldContext();
  W.addGroundDisc(c.root, 6.02, { cobble: false, colorHex: 0xf4f8fc });
  M(c.root, cyl(3.2, 4.3, 0.72, 22), 0xe6f0fa, -0.6, 0.32, -0.5, { roughness: 0.85 });
  const { rig, g } = buildCableCarRig();
  c.markOccluder(c.addProp(rig, -0.35, -0.45, 0, 0.65));
  c.reg('gondola', g, 'Cable gondola', ['recolored', 'lifted']);
  const cA = c.cot(-2.9, 1.55, 0.45, 0xd9a874, '#f5f8fc', '#c92e28', true, 2.1, 1.55, 1.65, 0x226e4d, '#dce6f2', 0.25);
  c.markOccluder(cA.house);
  c.reg('awning-a', cA.awningGroup, 'Chalet awning', K.awn);
  c.reg('smoke-a', cA.chimneyGroup, 'Chalet smoke', K.smk);
  const cB = c.cot(2.95, 1.45, -0.55, 0xe8c496, '#eef4fa', '#1d66bd', true, 1.85, 1.48, 1.5, 0xb8352d, '#d5e2f0', 0.1);
  c.reg('awning-b', cB.awningGroup, 'Lodge awning', K.awn);
  c.reg('roof-b', cB.roof, 'Lodge roof', K.rf);
  c.reg('b-shut', c.cot(-1.45, -3.45, Math.PI, 0xd9a874, '#eef4fa', '#e69819', false, 1.8, 1.46, 1.4, 0x2a7b8c, '#d2dfed', 0.2).shutterGroup, 'Cabin shutters', K.sht, true);
  c.reg('b-wood', W.addCrateStack(c.root, 0.25, -4.35, 0x8f582c, 0xc9342a), 'Firewood stack', K.crk, true);
  [[-4.2, 0.35], [-1.45, 3.65], [2.05, 3.45], [4.2, -0.25], [-3.85, -2.35], [3.55, -2.35]].forEach(([px, pz], i) => c.slip(`pine-${i}`, KIT.tree('pine', i % 2 ? 0x328258 : 0x276e4a), 'Ridge pine', px, pz, 0, K.tr, pz < -1));
  c.batch([
    ['flags', KIT.bunting(0xd92e28, 0xffffff), 'Race flags', 0.15, 3.75, 0, K.bnt],
    ['sled', KIT.cart('#1d64c4'), 'Cocoa sled', -2.75, 3.35, 0.35, K.crt],
    ['lamp-f', KIT.lamp(), 'Summit lamp', 3.45, 2.85, 0, K.lmp],
    ['b-lamp', KIT.lamp(), 'Trail lantern', 1.75, -3.45, 0, K.lmp, true],
    ['b-sled', KIT.cart('#c9342a'), 'Supply sled', -2.55, -3.75, 2.7, K.crt, true],
  ]);
  c.addProp(KIT.villager(0x1f6cc4, 0xd9342a), -0.5, 2.2);
  c.addProp(KIT.villager(0xf0b222, 0x226e4a), 1.1, 2.4);
  return c;
}
