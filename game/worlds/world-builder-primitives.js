import * as THREE from '../vendor/three.module.min.js';
import { createCanalWaterTexture, createCobblestoneQuayTexture } from '../turntable/hand-painted-surface-textures.js';
import * as B from '../turntable/miniature-buildings-kit.js';
import * as P from '../turntable/miniature-street-props-kit.js';
import * as F from '../turntable/miniature-foliage-and-details.js';

export const KIT = {
  tower: B.buildHarborBelltower, cottage: B.buildWaterfrontCottage, crane: P.buildBrassHarborCrane,
  cart: P.buildFlowerMarketCart, lamp: P.buildHarborLampPost, villager: P.buildMiniatureVillager,
  boat: P.buildPaintedFishingBoat, buoy: P.buildStripedHarborBuoy, seagull: F.buildBollardWithSeagull,
  bunting: F.buildBuntingBanner, planter: F.buildFlowerBoxPlanter, tree: F.buildSculptedTree, bridge: F.buildStoneArchBridge,
};

export const K = {
  awn: ['striped', 'recolored'], smk: ['smoke-stopped', 'tilted'], sht: ['shutters-shut', 'recolored'],
  lmp: ['tilted', 'lantern-lit', 'shadow-cast'], tr: ['tilted', 'scaled', 'stretched'],
  crt: ['turned', 'slid', 'sign-inverted'], bnt: ['recolored', 'mirrored'],
  plt: ['recolored', 'count-changed', 'omitted'], crk: ['added', 'count-changed'],
  rf: ['roof-swapped'], bt: ['recolored', 'turned'],
};

export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cyl = (rt, rb, h, s = 12) => new THREE.CylinderGeometry(rt, rb, h, s);
export const sph = (r, s = 10) => new THREE.SphereGeometry(r, s, s);
export const cone = (r, h, s = 12) => new THREE.ConeGeometry(r, h, s);

export function createWorldContext() {
  const root = new THREE.Group();
  const targets = [];
  const occluders = [];

  function registerTarget(id, node, o = {}) {
    root.updateMatrixWorld(true);
    const p = new THREE.Vector3();
    const bb = new THREE.Box3().setFromObject(node);
    if (!bb.isEmpty()) bb.getCenter(p);
    else node.getWorldPosition(p);
    const h = o.hemisphere || 'front';
    targets.push({
      id, node, label: o.label || id, hemisphere: h, allowedKinds: o.allowedKinds || K.bt,
      anchor: o.anchor || [p.x, Math.max(0.32, p.y), p.z],
      facing: o.facing || (h === 'back' ? [0.55, 0.35, -0.8] : [-0.45, 0.35, 0.85]),
      defaultNote: o.defaultNote || `${o.label || id} altered`,
    });
    return node;
  }

  const reg = (id, n, label, kinds = K.bt, bk = false, anchor = null) => registerTarget(id, n, { label, allowedKinds: kinds, hemisphere: bk ? 'back' : 'front', anchor });
  const addProp = (n, x, z, ry = 0, y = 0) => {
    n.position.set(x, y, z);
    n.rotation.y = ry;
    root.add(n);
    return n;
  };
  const slip = (id, n, lbl, x, z, ry = 0, k = K.bt, bk = false, a = null) => reg(id, addProp(n, x, z, ry), lbl, k, bk, a);
  const batch = (rows) => rows.forEach((r) => slip(...r));
  const markOccluder = (n) => occluders.push(n) && n;
  const cot = (x, z, ry, wallHex, roofHex, awningA, withChimney = true, width = 1.85, height = 1.48, depth = 1.55, shutterHex = 0x2a7b8c, roofShade = '#a63e22', y = 0) => {
    const b = B.buildWaterfrontCottage({ wallHex, roofHex, awningA, withChimney, width, height, depth, shutterHex, roofShade });
    addProp(b.house, x, z, ry, y);
    return b;
  };
  return { root, targets, occluders, registerTarget, reg, addProp, slip, batch, cot, markOccluder };
}

export function addSolidMesh(par, geo, hex, x, y, z, o = {}) {
  const cfg = { roughness: o.roughness ?? 0.65, metalness: o.metalness ?? 0.08, transparent: o.opacity !== undefined, opacity: o.opacity ?? 1, emissive: o.emissive ?? 0, emissiveIntensity: o.emissiveIntensity ?? 0 };
  if (o.map) cfg.map = o.map;
  else cfg.color = hex;
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial(cfg));
  m.position.set(x, y, z);
  m.castShadow = o.cast ?? o.shadow !== false;
  m.receiveShadow = o.shadow !== false;
  if (o.tag) m.userData[o.tag] = true;
  par.add(m);
  return m;
}

export const addGroundDisc = (root, r = 6.02, o = {}) => addSolidMesh(root, cyl(r, r, 0.14, 52), o.colorHex ?? 0xe8d9bc, 0, -0.05, 0, {
  map: o.cobble !== false ? createCobblestoneQuayTexture(o.baseTex || '#e8d8b9', o.stoneTex || '#d4c29d') : null, roughness: 0.82, cast: false,
});

export function addCanalStrip(root, o = {}) {
  const w = o.width ?? 2.02;
  const len = o.length ?? 9.8;
  const g = new THREE.Group();
  g.position.set(o.x ?? 1.85, 0, o.z ?? 0);
  g.rotation.y = o.rotY ?? -0.18;
  addSolidMesh(g, box(w, 0.08, len), 0xffffff, 0, 0.015, 0, { map: createCanalWaterTexture(o.topHex || '#35c9d2', o.deepHex || '#1a95ab'), roughness: 0.22, metalness: 0.12, cast: false });
  for (const sx of [-w / 2 - 0.09, w / 2 + 0.09]) {
    addSolidMesh(g, box(0.18, 0.18, len), 0xcab898, sx, 0.08, 0, { roughness: 0.72 });
    for (let z = -3.4; z <= 3.4; z += 2.2) addSolidMesh(g, cyl(0.08, 0.09, 0.34, 8), 0x6e4727, sx * 0.9, 0.16, z);
  }
  root.add(g);
  return g;
}

export function addGroundDetail(root, st) {
  const H = Math.PI;
  if (st === 'parterre') {
    for (let i = 0; i < 4; i++) addSolidMesh(root, box(0.92, 0.06, 9.6), 0xead8b5, 0, 0.03, 0).rotation.y = (i * H) / 4;
    addSolidMesh(root, new THREE.TorusGeometry(3.55, 0.22, 8, 32), 0x3b8e48, 0, 0.16, 0).rotation.x = H / 2;
  } else if (st === 'plaza') {
    addSolidMesh(root, new THREE.TorusGeometry(3.45, 0.09, 8, 36), 0xd8a848, 0, 0.06, 0, { metalness: 0.7 }).rotation.x = H / 2;
    for (let i = 0; i < 8; i++) addSolidMesh(root, box(0.16, 0.05, 8.8), 0xc8b288, 0, 0.04, 0).rotation.y = (i * H) / 4;
  } else if (st === 'courtyard') {
    for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) addSolidMesh(root, box(0.88, 0.05, 0.88), (r + c) % 2 ? 0xf2dfc0 : 0xc87452, c * 0.9, 0.04, 1.55 + r * 0.86);
  } else {
    addSolidMesh(root, cyl(4.35, 4.65, 0.34, 24), 0xdac49c, 0, 0.16, -0.45);
    for (let i = -2; i <= 2; i++) addSolidMesh(root, box(0.45, 0.18, 1.6), 0x459246, i * 1.45, 0.14, 1.45);
  }
}

export function addRoundWaterPool(root, x, z, r = 1.5, rim = 0xd9c8a9) {
  const p = new THREE.Group();
  p.position.set(x, 0, z);
  addSolidMesh(p, new THREE.TorusGeometry(r, 0.14, 10, 26), rim, 0, 0.12, 0).rotation.x = Math.PI / 2;
  addSolidMesh(p, cyl(r - 0.06, r - 0.06, 0.1, 22), 0xffffff, 0, 0.06, 0, { map: createCanalWaterTexture('#3bd1da', '#1d9eb5'), roughness: 0.2, metalness: 0.12, cast: false });
  root.add(p);
  return p;
}

export function addCrateStack(root, x, z, a = 0xc97b38, b = 0x2c7ea6) {
  const s = new THREE.Group();
  s.position.set(x, 0, z);
  for (const q of [[0.46, 0.42, a, -0.18, 0.21, 0, 'paintable'], [0.4, 0.38, b, 0.24, 0.19, 0.12, 'countable'], [0.34, 0.32, 0xe6b64c, -0.04, 0.56, 0.05]]) addSolidMesh(s, box(q[0], q[1], q[0]), q[2], q[3], q[4], q[5], { roughness: 0.62, tag: q[6] });
  root.add(s);
  return s;
}
