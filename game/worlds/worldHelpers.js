import * as THREE from '../vendor/three.module.min.js';
import { buildWalnutPlinth } from '../stage/plinthBuilder.js';
import { addMesh, boxG, buildClockTower, buildCottage, sphG, stdMat } from '../stage/propKitA.js';
import { buildFountain, buildMarketStall, buildPosternArch, buildStreetLamp, buildTree } from '../stage/propKitB.js';
import { buildBannerPole, buildBarrelCluster, buildBench, buildBoat, buildFlowerCart, buildPigeonFlock, buildTownsperson } from '../stage/propKitC.js';

const KS = {
  tower: 'CLOCK_HANDS FLAG_DIR ROOF_PITCH HEIGHT_TIER',
  fountain: 'RECOLORED SCALED EXTRA MIRROR_BENCH',
  stall: 'PATTERN TURNED COUNTED RECOLORED',
  cottage: 'SMOKE_STEAM OPEN_SHUT ROOF_PITCH RECOLORED',
  cart: 'MOVED TURNED RECOLORED MISSING',
  lamp: 'LANTERN_LIT TILTED SHADOW_CAST MISSING',
  tree: 'MISSING SCALED TILTED SHADOW_CAST',
  barrels: 'COUNTED SCALED MISSING EXTRA',
  person: 'RECOLORED TURNED SWAPPED MOVED',
  banner: 'FLAG_DIR RECOLORED TILTED SHADOW_CAST',
  bench: 'MISSING TURNED MOVED RECOLORED',
  boat: 'TURNED RECOLORED MOVED MIRROR_BENCH',
  birds: 'COUNTED MISSING MOVED EXTRA',
  arch: 'BACK_HIDDEN CLOCK_HANDS FLAG_DIR RECOLORED',
  backHouse: 'BACK_HIDDEN SMOKE_STEAM ROOF_PITCH OPEN_SHUT',
  backStall: 'BACK_HIDDEN PATTERN TURNED COUNTED',
  backBarrels: 'BACK_HIDDEN COUNTED SCALED MISSING',
  backLamp: 'BACK_HIDDEN LANTERN_LIT TILTED SHADOW_CAST',
  backTree: 'BACK_HIDDEN MISSING SCALED SWAPPED',
};

const WORDS = ['Morning', 'Market', 'Noon', 'Fair', 'Bell', 'Sunlit', 'Gable', 'Parade', 'Amber', 'Lantern', 'Dusk', 'Master'];

const BUILDERS = {
  tower: (s, t, d) => buildClockTower(t, d, s.argA),
  cottage: (s, t, d) => buildCottage(t, { roofTex: t[s.argA] || t.roofTerracotta, isDusk: d, hasSmoke: s.argB !== false }),
  stall: (s, t) => buildMarketStall(t, t[s.argA] || t.stripesCrimson, s.argB),
  fountain: (_s, t) => buildFountain(t),
  tree: (s) => buildTree(s.argA || 'round', s.argB),
  lamp: (s, _t, d) => buildStreetLamp(d, s.argA),
  cart: (s) => buildFlowerCart(s.argA),
  person: (s) => buildTownsperson(s.argA, s.argB),
  barrels: (s) => buildBarrelCluster(s.argA || 3),
  arch: (_s, t, d) => buildPosternArch(t, d),
  boat: (s) => buildBoat(s.argA, s.argB),
  bench: (s) => buildBench(s.argA),
  banner: (s) => buildBannerPole(s.argA),
  birds: () => buildPigeonFlock(),
};

export function frontRingRows(c) {
  return [
    ['f_stall', c.stall, c.stallType || 'stall', -2.45, 0.95, 1.05, 0.52, 0, c.stallType || 'stall', c.stripes || 'stripesCrimson', c.crate || 0xd8a642],
    ['f_house', c.house, c.houseType || 'cottage', 2.45, 1.4, 1.15, -0.85, 0, c.houseType || 'cottage', c.roof || 'roofSlate', c.houseB ?? true, c.houseAlt],
    ['f_cart', c.cart, c.cartType || 'cart', 1.55, 0.55, 2.65, -0.35, 0, 'cart', c.cartHex || 0xd9483b],
    ['f_lamp', c.lamp, 'lamp', 1.05, 1.45, 1.35, 0, 0, 'lamp', c.lampLit],
    ['f_person', c.person, 'person', -3.45, 0.55, 1.55, 0.35, 0, 'person', c.coat || 0x2d5c8c, c.hat || 0xe8c468],
    ['f_barrels', c.casks, 'barrels', 0.25, 0.55, 3.15, 0.25, 0, 'barrels', 3],
    ['f_banner', c.banner, 'banner', 2.95, 1.55, 2.35, 0.2, 0, 'banner', c.flagHex || 0xc93b2b],
    ['f_tree', c.tree, 'tree', -3.25, 0.95, -0.55, 0, 0, 'tree', c.treeKind || 'round', c.treeHex || 0x5c964a],
    ['f_bench', c.bench, 'bench', -2.55, 0.38, 2.45, 0.55, 0, 'bench', c.benchHex || 0x7c4a26],
  ];
}

export function rearRows(c) {
  return [
    ['rear_arch', c.arch, 'arch', 1.35, 1.45, -1.95, -0.55, 1, 'arch'],
    ['rear_house', c.house, 'cottage', 0.15, 1.45, -3.1, 2.9, 1, 'backHouse', c.roof || 'roofTerracotta', true, c.houseAlt],
    ['rear_stall', c.stall, 'stall', 1.75, 0.95, -3.25, 2.95, 1, 'backStall', c.stripes || 'stripesCrimson', c.crate || 0xd89b1c],
    ['rear_barrels', c.casks, 'barrels', 2.95, 0.55, -1.95, 0.35, 1, 'backBarrels', 3],
    ['rear_lamp', c.lamp, 'lamp', 2.75, 1.45, -0.65, 0, 1, 'backLamp', c.lampLit],
    ['rear_tree', c.tree, 'tree', -1.15, 1.05, -3.35, 0, 1, 'backTree', c.treeKind || 'cypress', c.treeHex || 0x3d7344],
  ];
}

export function mountProp(ctx, spec, built, x, z, rotY = 0, y = 0) {
  built.root.position.set(x, y, z);
  built.root.rotation.y = rotY;
  built.root.traverse((c) => {
    if (c.isMesh) c.userData.propKey = spec.key;
  });
  ctx.group.add(built.root);
  if (built.occluders) ctx.occluders.push(...built.occluders);
  ctx.propMap.set(spec.key, { root: built.root, parts: built.parts || {}, initiallyLit: Boolean(built.initiallyLit), colorAlt: spec.colorAlt });
}

export function addFlatRing(ctx, innerR, outerR, matOpts, y = 0.02) {
  const m = new THREE.Mesh(new THREE.RingGeometry(innerR, outerR, 48), new THREE.MeshStandardMaterial(matOpts));
  m.rotation.x = -Math.PI / 2;
  m.position.y = y;
  ctx.group.add(m);
}

export function addAccentBeds(ctx, coords, bloomHex = 0xd9483b) {
  const hedge = stdMat({ color: 0x487a3d });
  const bloom = stdMat({ color: bloomHex });
  for (const [x, z, rot = 0] of coords) {
    const bed = new THREE.Group();
    bed.position.set(x, 0, z);
    bed.rotation.y = rot;
    addMesh(bed, boxG(0.95, 0.14, 0.34), hedge, [0, 0.07, 0], false);
    for (const ox of [-0.28, 0, 0.28]) addMesh(bed, sphG(0.11, 6), bloom, [ox, 0.18, 0], false);
    ctx.group.add(bed);
  }
}

export function defineWorld(cfg) {
  const propSpecs = cfg.rows.map((r) => ({
    key: r[0], label: r[1], type: r[2], anchor: [r[3], r[4], r[5]], rot: r[6] || 0, backSide: Boolean(r[7]),
    kinds: Array.isArray(r[8]) ? r[8] : KS[r[8] || r[2]].split(' '), argA: r[9], argB: r[10], colorAlt: r[11],
  }));
  return {
    id: cfg.id, index: cfg.index, name: cfg.name, shortName: cfg.shortName, subtitle: cfg.subtitle,
    editions: WORDS.map((w, i) => `${w} ${cfg.nouns[i % cfg.nouns.length]}`),
    propSpecs,
    build(THREEMod, tex, editionIndex, isDusk) {
      const group = new THREEMod.Group();
      group.add(buildWalnutPlinth(tex, tex[cfg.deck || 'cobble'], cfg.deckHex ?? 0xffffff));
      const ctx = { group, propMap: new Map(), occluders: [], animators: [] };
      if (cfg.setup) cfg.setup(ctx, THREEMod, tex, editionIndex, isDusk, propSpecs);
      for (const s of propSpecs) {
        if (!ctx.propMap.has(s.key) && BUILDERS[s.type]) {
          mountProp(ctx, s, BUILDERS[s.type](s, tex, isDusk), s.anchor[0], s.anchor[2], s.rot);
        }
      }
      return ctx;
    },
  };
}
