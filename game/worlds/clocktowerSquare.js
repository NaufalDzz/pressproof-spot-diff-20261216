import { buildClockTower } from '../stage/propKitA.js';
import { buildTownsperson } from '../stage/propKitC.js';
import { addAccentBeds, defineWorld, mountProp, rearRows } from './worldHelpers.js';

export const CLOCKTOWER_WORLD = defineWorld({
  id: 'clocktower-square',
  index: 0,
  name: 'Bellflower Clock Square',
  shortName: 'Clocktower Square',
  subtitle: 'Belfry, market stalls & back courtyard',
  nouns: ['Belfry', 'Cobbles', 'Chime', 'Square'],
  rows: [
    ['belfry', 'belfry clock', 'custom', 0, 3.25, 0.72, 0.04, 0, 'tower'],
    ['fountain', 'plaza fountain', 'fountain', -0.75, 0.95, 2.05, 0, 0, 'fountain'],
    ['stall_crimson', 'crimson market stall', 'stall', -2.25, 0.95, 1.35, 0.42, 0, 'stall', 'stripesCrimson', 0xc98a38],
    ['stall_cobalt', 'cobalt awning stall', 'stall', 0.65, 0.95, 2.75, -0.32, 0, 'stall', 'stripesCobalt', 0x3b8c66],
    ['cottage_sw', 'baker cottage', 'cottage', -2.75, 1.45, -0.55, 1.15, 0, 'cottage', 'roofSlate', true],
    ['cottage_se', 'clockmaker cottage', 'cottage', 2.45, 1.45, 1.35, -0.82, 0, 'cottage', 'roofTerracotta', true, 0x267a7e],
    ['flower_cart', 'flower cart', 'cart', -2.25, 0.58, 2.75, 0.35, 0, 'cart', 0xd9483b],
    ['front_lamp', 'plaza streetlamp', 'lamp', 1.15, 1.45, 1.65, 0, 0, 'lamp'],
    ['cypress_se', 'plaza cypress', 'tree', 3.45, 1.05, 0.35, 0, 0, 'tree', 'cypress', 0x3d7344],
    ['linden_sw', 'square linden tree', 'tree', -3.35, 0.95, 0.95, 0, 0, 'tree', 'round', 0x6ba049],
    ['pigeons', 'plaza pigeons', 'birds', 0.05, 0.22, 3.65, 0.2, 0, 'birds'],
    ['townsfolk_a', 'market shopper', 'person', -1.15, 0.55, 0.65, 0.5, 0, 'person', 0x2d5c8c, 0xd8a13c],
    ['front_bench', 'carved oak bench', 'bench', 2.05, 0.38, 2.75, -0.65, 0, 'bench', 0x8a4b25],
    ['guild_banner', 'guild banner pole', 'banner', -3.25, 1.55, 2.15, 0.25, 0, 'banner', 0xc93b2b],
    ...rearRows({
      arch: 'rear postern arch', house: 'north weaver cottage', roof: 'roofTerracotta', houseAlt: 0x2a6c94,
      stall: 'back spice stall', stripes: 'stripesEmerald', crate: 0xc94a38,
      casks: 'cellar barrels', lamp: 'alley streetlamp', tree: 'back garden cypress',
    }),
  ],
  setup(ctx, _T, tex, ed, isDusk, specs) {
    const tower = buildClockTower(tex, isDusk, ed % 2 === 0 ? 0x4c9180 : 0x5d7c98);
    mountProp(ctx, specs[0], tower, 0, 0, 0.04);
    addAccentBeds(ctx, [[-1.35, 3.45, 0.4], [1.45, 3.45, -0.4], [-3.45, -1.75, 1.1]], 0xe05248);
    const guest = buildTownsperson(0xb84836, 0xf2d179).root;
    guest.position.set(0.35, 0, 1.65);
    ctx.group.add(guest);
    ctx.animators.push((t) => {
      tower.parts.flag.rotation.z = Math.sin(t * 2.2) * 0.1;
    });
  },
});
