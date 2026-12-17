import { addCrateStack, addGroundDisc, addRoundWaterPool, addSolidMesh, createWorldContext, cyl, K, KIT } from './world-builder-primitives.js';

export function buildClocktowerMarketSquare() {
  const c = createWorldContext();
  addGroundDisc(c.root, 6.02, { baseTex: '#e8d7ba', stoneTex: '#d5c19c' });
  const bt = KIT.tower({ wallHex: 0xf4e3c5, trimHex: 0xcfb48b, roofHex: '#286475', roofShade: '#1c4a58' });
  c.markOccluder(c.addProp(bt.tower, 0, -0.45, -0.3));
  c.reg('sq-clock', bt.clockGroup, 'Guildhall clock', ['clock-hands']);
  c.reg('sq-pennant', bt.pennantGroup, 'Belfry flag', ['pennant-wind', 'recolored']);
  const pool = addRoundWaterPool(c.root, 0.2, 2.35, 1.15);
  c.reg('sq-fountain', addSolidMesh(pool, cyl(0.16, 0.28, 1.05), 0x8de9f5, 0, 0.58, 0, { roughness: 0.2 }), 'Fountain jet', ['omitted', 'scaled', 'stretched']);
  const h1 = c.cot(-3.1, 1.45, 0.65, 0xffe5b8, '#c84b31', '#c92e28');
  c.reg('sq-awning-a', h1.awningGroup, 'Baker awning', K.awn);
  c.reg('sq-chimney', h1.chimneyGroup, 'Baker smoke', K.smk);
  const h2 = c.cot(3.25, 1.2, -0.7, 0xdfeef5, '#a64d36', '#1d62bd');
  c.reg('sq-awning-b', h2.awningGroup, 'Tailor awning', K.awn);
  c.reg('sq-roof-b', h2.roof, 'Tailor roof', K.rf);
  c.reg('sq-back-shutters', c.cot(-2.35, -3.15, 2.75, 0xf7d8b5, '#c47228', '#96348c', false).shutterGroup, 'Inn shutters', K.sht, true);
  c.reg('sq-back-awning', c.cot(2.45, -3.05, -2.65, 0xd9edd9, '#357487', '#c93a2b', false).awningGroup, 'Shop awning', K.awn, true);
  c.reg('sq-back-crates', addCrateStack(c.root, -0.45, -4.65), 'Alley crates', K.crk, true);
  c.batch([
    ['sq-cart-a', KIT.cart('#e89a1a'), 'Spice cart', -1.95, 3.25, 0, K.crt],
    ['sq-cart-b', KIT.cart('#228a5c'), 'Herb stall', 2.15, 3.15, -0.5, K.crt],
    ['sq-tree-a', KIT.tree('round', 0x4ba849), 'Linden tree', -4.15, -0.35, 0, K.tr],
    ['sq-planter', KIT.planter(0xe63b6f), 'Tulip box', 0.2, 4.25, 0, K.plt],
    ['sq-lamp-f', KIT.lamp(), 'Square lantern', 3.95, -0.25, 0, K.lmp],
    ['sq-back-banner', KIT.bunting(0x1f6bc7, 0xf7c53b), 'Guild bunting', 0, -3.45, 0, K.bnt, true],
    ['sq-back-lamp', KIT.lamp(), 'Alley lamp', 3.75, -1.65, 0, K.lmp, true],
    ['sq-back-tree', KIT.tree('cypress', 0x3b8f48), 'Alley cypress', -3.75, -1.85, 0, K.tr, true],
  ]);
  c.addProp(KIT.villager(0xd94438, 0x253e66), -1.3, 1.4);
  c.addProp(KIT.villager(0x288c5c, 0xf2c249), 1.6, 1.6);
  return c;
}
