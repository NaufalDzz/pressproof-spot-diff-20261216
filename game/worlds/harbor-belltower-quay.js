import { addCanalStrip, addCrateStack, addGroundDisc, addSolidMesh, createWorldContext, cyl, K, KIT } from './world-builder-primitives.js';

const BP = [
  ['belltower-clock', 'clock-hands', 'front', 'Clock 10:10 → 2:50', { hour: 2, minute: 50 }],
  ['bakery-awning', 'striped', 'front', 'Bakery awning → cobalt', { stripeA: '#1d64c4', stripeB: '#fff9ec' }],
  ['flower-cart', 'turned', 'front', 'Flower cart spun 180°', { turnRad: Math.PI }],
  ['pier-seagull', 'omitted', 'front', 'Pier seagull omitted'],
  ['red-dory', 'recolored', 'front', 'Fishing dory → emerald', { tintHex: 0x1e9b64 }],
  ['spire-pennant', 'pennant-wind', 'front', 'Spire flag flipped', { tintHex: 0x1c69c9 }],
  ['harbor-buoy', 'omitted', 'front', 'Harbor buoy missing'],
  ['fishmonger-awning', 'striped', 'front', 'Fish awning → gold', { stripeA: '#eca315', stripeB: '#fffaf0' }],
  ['back-crane', 'recolored', 'back', 'Crane crate → cyan', { tintHex: 0x14b4cc, secondaryTurnRad: 0.25 }],
  ['customs-shutters', 'shutters-shut', 'back', 'Customs shutters shut', { shutterHex: 0xc92c25 }],
  ['back-bunting', 'recolored', 'back', 'Signal bunting → green', { tintHex: 0x209b63 }],
  ['back-lamp', 'tilted', 'back', 'Harbor lamp tilted', { tiltRad: 0.44 }],
];

export const HARBOR_HERO_SLIP_BLUEPRINT = BP.map(([targetId, kind, hemisphere, note, params]) => ({
  targetId, kind, hemisphere, shortNote: note, note, params,
}));

export function buildHarborBelltowerQuay() {
  const c = createWorldContext();
  addGroundDisc(c.root, 6.02, { cobble: true, baseTex: '#e8d7b8', stoneTex: '#d2be96' });
  for (const [gx, gz, rx, rz] of [[-4.15, 0.25, 1.48, 1.85], [-2.95, -2.55, 1.65, 1.45], [4.15, -0.75, 1.05, 1.35]]) {
    addSolidMesh(c.root, cyl(1.08, 1.12, 0.08, 20), 0xd8c49e, gx, 0.03, gz, { roughness: 0.78, cast: false }).scale.set(rx, 1, rz);
    addSolidMesh(c.root, cyl(0.96, 0.98, 0.09, 20), 0x5eb857, gx, 0.04, gz, { roughness: 0.85, cast: false }).scale.set(rx, 1, rz);
  }
  addCanalStrip(c.root, { x: 1.78, z: 0.05, width: 2.02, length: 9.8, rotY: -0.14 });

  const bt = KIT.tower({ wallHex: 0xfbf0da, trimHex: 0xdcc39b, roofHex: '#cc5232', roofShade: '#a43b20', flagHex: 0xd92d25 });
  c.markOccluder(c.addProp(bt.tower, -0.25, -0.35, -0.38));
  c.reg('belltower-clock', bt.clockGroup, 'Belltower clock', ['clock-hands'], false, [-0.58, 2.15, 0.49]);
  c.reg('spire-pennant', bt.pennantGroup, 'Spire pennant', ['pennant-wind', 'recolored'], false, [-0.25, 5.75, -0.35]);

  const bak = c.cot(-3.05, 1.55, 0.52, 0xffe49e, '#ce5334', '#d92f29', true, 1.9, 1.52, 1.52, 0x26758c);
  c.markOccluder(bak.house);
  c.reg('bakery-awning', bak.awningGroup, 'Bakery awning', K.awn, false, [-2.52, 0.85, 2.48]);
  c.reg('bakery-chimney', bak.chimneyGroup, 'Bakery smoke', K.smk, false, [-2.75, 2.5, 1.2]);

  const fish = c.cot(3.85, 1.15, -0.68, 0xd9edf7, '#2f6d7d', '#1d64c4', true, 1.72, 1.44, 1.46, 0xc95232, '#205160');
  c.markOccluder(fish.house);
  c.reg('fishmonger-awning', fish.awningGroup, 'Fishmonger awning', K.awn, false, [3.2, 0.82, 1.96]);

  c.addProp(KIT.bridge(2.68, 1.12), 1.78, 1.1, -0.14);
  c.markOccluder(c.cot(-2.95, -2.75, 2.62, 0xffd5b5, '#a85a32', '#d43c2c', false, 1.82, 1.5, 1.48, 0x2a7a5c).house);
  const cust = c.cot(-0.35, -3.55, Math.PI - 0.36, 0xd4ebd9, '#c87e28', '#287a5e', false, 1.75, 1.56, 1.44, 0x1a8f96, '#a16117');
  c.markOccluder(cust.house);
  c.reg('customs-shutters', cust.shutterGroup, 'Customs shutters', K.sht, true, [-0.58, 1.12, -4.32]);
  c.reg('back-crates', addCrateStack(c.root, -3.65, -1.1, 0xc77733, 0x267aa3), 'Customs crates', K.crk, true, [-3.65, 0.45, -1.1]);

  c.batch([
    ['red-dory', KIT.boat(0xd92e28), 'Fishing dory', 1.52, 3.05, 1.18, K.bt, false, [1.58, 0.35, 3.05]],
    ['yellow-skiff', KIT.boat(0xf2b522, true), 'Canal skiff', 2.1, -0.78, -1.42, ['recolored', 'omitted'], false, [2.1, 0.72, -0.78]],
    ['harbor-buoy', KIT.buoy(), 'Harbor buoy', 2.48, 3.68, 0, ['omitted', 'recolored'], false, [2.48, 0.6, 3.68]],
    ['flower-cart', KIT.cart('#d9342d', '#fff9ec'), 'Flower cart', -1.55, 3.35, 0.25, K.crt, false, [-1.55, 0.82, 3.35]],
    ['pier-seagull', KIT.seagull(true), 'Pier seagull', -0.38, 3.82, 0, ['omitted', 'turned'], false, [-0.38, 0.72, 3.82]],
    ['olive-tree', KIT.tree('round', 0x4eab4c), 'Olive tree', -4.35, 0.15, 0, K.tr, false, [-4.35, 1.1, 0.15]],
    ['flower-planter', KIT.planter(0xf03d4c), 'Flower planter', -2.95, 3.2, 0.45, K.plt, false, [-2.95, 0.42, 3.2]],
    ['back-crane', KIT.crane(0xd9342b), 'Cargo crane', 0.92, -3.35, 0.35, K.bt, true, [1.95, 1.12, -3.72]],
    ['back-bunting', KIT.bunting(0xd9322c, 0xf6c33b), 'Signal bunting', -2.1, -4.15, -0.35, K.bnt, true, [-2.1, 1.05, -4.15]],
    ['back-lamp', KIT.lamp(), 'Back lamp post', 3.55, -2.05, 0, K.lmp, true, [3.55, 1.45, -2.05]],
    ['back-cypress', KIT.tree('cypress', 0x3b8f48), 'Quay cypress', 4.15, -0.75, 0, K.tr, true, [4.15, 1.35, -0.75]],
  ]);
  c.addProp(KIT.villager(0xf0b526, 0x264878), 0.32, 1.95);
  c.addProp(KIT.villager(0xd94238, 0xfff4d4), -1.15, 1.72);
  return c;
}
