import * as THREE from '../vendor/three.module.min.js';
import * as TX from './hand-painted-surface-textures.js';

const M = (color, roughness = 0.68, metalness = 0.05) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const T = (map, roughness = 0.62) => new THREE.MeshStandardMaterial({ map, roughness });
const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const C = (rt, rb, h, s = 12) => new THREE.CylinderGeometry(rt, rb, h, s);
const hex = (n) => '#' + n.toString(16).padStart(6, '0');
const H = Math.PI;

function p(g, geo, mat, x, y, z, sh = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = sh;
  g.add(m);
  return m;
}

function addWin(g, x, y, z, ry, win, fm, w = 0.52, h = 0.5) {
  const t = new THREE.Group();
  t.position.set(x, y, z);
  t.rotation.y = ry;
  const mul = M(0xfff5dc, 0.55);
  p(t, B(w + 0.12, h + 0.12, 0.05), fm, 0, 0, 0, false);
  p(t, B(w, h, 0.07), win, 0, 0, 0.01, false).userData.isLanternWindow = true;
  p(t, B(w, 0.045, 0.09), mul, 0, 0, 0.02, false);
  p(t, B(0.045, h, 0.09), mul, 0, 0, 0.02, false);
  p(t, B(w + 0.18, 0.08, 0.15), M(0xe2cca6, 0.68), 0, -h / 2 - 0.04, 0.04, false);
  g.add(t);
}

export function buildHarborBelltower(o = {}) {
  const tower = new THREE.Group();
  const wall = T(TX.createMasonryWallTexture(hex(o.wallHex ?? 0xf8ebd2), '#e4d1ad'), 0.74);
  const trim = M(o.trimHex ?? 0xd7be94, 0.64);
  const dark = M(0x52321b, 0.68);
  const brass = M(0xe8bc4b, 0.25, 0.78);
  const win = new THREE.MeshStandardMaterial({ color: 0xffe89c, emissive: 0xffb838, emissiveIntensity: 0.3 });

  for (const [w, h, d, m, y] of [[2.26, 0.48, 2.26, trim, 0.24], [1.82, 2.34, 1.82, wall, 1.65], [2.14, 0.24, 2.14, trim, 2.9]]) p(tower, B(w, h, d), m, 0, y, 0);
  for (const sx of [-0.9, 0.9]) for (const sz of [-0.9, 0.9]) p(tower, B(0.16, 2.34, 0.16), trim, sx, 1.65, sz);
  for (const [sx, ry] of [[-0.92, -H / 2], [0.92, H / 2]]) addWin(tower, sx, 1.72, 0, ry, win, dark, 0.46, 0.56);

  addWin(tower, 0, 1.98, -0.92, H, win, dark, 0.56, 0.68);
  p(tower, C(0.28, 0.28, 0.09, 18), brass, 0, 2.48, -0.92, false).rotation.x = H / 2;
  p(tower, C(0.2, 0.2, 0.11, 16), win, 0, 2.48, -0.93, false).rotation.x = H / 2;
  p(tower, B(1.22, 0.14, 0.36), trim, 0, 1.48, -1.02);
  p(tower, B(1.22, 0.26, 0.08), dark, 0, 1.68, -1.16, false);

  const bf = new THREE.Group();
  bf.position.y = 3;
  for (const sx of [-0.68, 0.68]) for (const sz of [-0.68, 0.68]) p(bf, B(0.24, 0.88, 0.24), trim, sx, 0.44, sz);
  p(bf, C(0.2, 0.38, 0.52, 14), brass, 0, 0.45, 0);
  tower.add(bf);

  const spire = p(tower, new THREE.ConeGeometry(1.48, 1.42, 4), T(TX.createRoofTileTexture(o.roofHex ?? '#c85032', o.roofShade ?? '#a33a20')), 0, 4.56, 0);
  spire.rotation.y = H / 4;
  spire.userData.isRoof = true;
  p(tower, C(0.18, 0.28, 0.22, 12), brass, 0, 5.2, 0);

  const clockGroup = new THREE.Group();
  const fc = p(clockGroup, C(0.62, 0.62, 0.1, 24), T(TX.createClockFaceTexture(o.clockHour ?? 10, o.clockMinute ?? 10), 0.35), 0, 2.15, 0.92, false);
  fc.rotation.x = H / 2;
  fc.userData.isClockFace = true;
  tower.add(clockGroup);

  const pennantGroup = new THREE.Group();
  pennantGroup.position.set(0, 5.26, 0);
  p(pennantGroup, C(0.04, 0.05, 0.92, 10), brass, 0, 0.36, 0);
  p(pennantGroup, B(0.98, 0.44, 0.07), M(o.flagHex ?? 0xd62d26, 0.42), 0.5, 0.62, 0).userData.paintable = true;
  tower.add(pennantGroup);

  for (const q of [[0.84, 0.96, 0.15, trim, 0.88, 0.91, false], [0.56, 0.78, 0.18, dark, 0.82, 0.92, false], [1.04, 0.16, 0.38, trim, 0.12, 1.15, true]]) p(tower, B(q[0], q[1], q[2]), q[3], 0, q[4], q[5], q[6]);
  p(tower, new THREE.TorusGeometry(0.38, 0.09, 8, 16, H), trim, 0, 1.18, 0.93, false);
  for (const sx of [-0.56, 0.56]) {
    p(tower, C(0.09, 0.09, 0.16, 8), brass, sx, 1.1, 0.98, false);
    p(tower, new THREE.SphereGeometry(0.11, 8, 8), win, sx, 1.1, 1.02, false).userData.isLanternWindow = true;
  }
  return { tower, clockGroup, pennantGroup, spire };
}

export function buildWaterfrontCottage(o = {}) {
  const w = o.width ?? 1.85;
  const h = o.height ?? 1.48;
  const d = o.depth ?? 1.55;
  const house = new THREE.Group();
  const dark = M(0x633c20, 0.62);
  const st = M(0xdcc6a0, 0.7);
  const win = new THREE.MeshStandardMaterial({ color: 0xffeba8, emissive: 0xffb838, emissiveIntensity: 0.32 });

  p(house, B(w, h, d), T(TX.createTimberWallTexture(hex(o.wallHex ?? 0xffe4a8), '#8d5b34'), 0.72), 0, h / 2, 0);
  p(house, B(w + 0.12, 0.22, d + 0.12), M(0xc8b490, 0.74), 0, 0.11, 0);
  const roof = p(house, new THREE.ConeGeometry(Math.max(w, d) * 0.8, 1, 4), T(TX.createRoofTileTexture(o.roofHex ?? '#cb5434', o.roofShade ?? '#a63e22')), 0, h + 0.48, 0);
  roof.rotation.y = H / 4;
  roof.userData.isRoof = true;
  for (const q of [[0.56, 0.72, 0.1, st, 0.46, 0.02], [0.44, 0.62, 0.12, dark, 0.43, 0.04], [0.64, 0.12, 0.24, st, 0.08, 0.14]]) p(house, B(q[0], q[1], q[2]), q[3], -w * 0.24, q[4], d / 2 + q[5], false);

  const awningGroup = new THREE.Group();
  const awn = p(awningGroup, B(w * 0.84, 0.13, 0.72), T(TX.createStripedAwningTexture(o.awningA ?? '#d62f29', o.awningB ?? '#fff9ed'), 0.54), 0, h * 0.56, d / 2 + 0.32);
  awn.rotation.x = 0.26;
  Object.assign(awn.userData, { isAwning: true, paintable: true, awningHex: o.awningA ?? '#d62f29' });
  house.add(awningGroup);

  const shutterGroup = new THREE.Group();
  addWin(shutterGroup, 0, h * 0.72, d / 2 + 0.02, 0, win, dark, 0.52, 0.48);
  for (const s of [-1, 1]) Object.assign(p(shutterGroup, B(0.3, 0.56, 0.1), M(o.shutterHex ?? 0x1d8a8a, 0.5), s * 0.46, h * 0.72, d / 2 + 0.06, false).userData, { shutterSide: s, paintable: true });
  house.add(shutterGroup);

  for (const [sx, ry] of [[-w / 2 - 0.02, -H / 2], [w / 2 + 0.02, H / 2]]) addWin(house, sx, h * 0.64, 0, ry, win.clone(), dark);
  addWin(house, 0, h * 0.64, -d / 2 - 0.02, H, win.clone(), dark, 0.52, 0.48);

  const chimneyGroup = new THREE.Group();
  if (o.withChimney !== false) {
    p(chimneyGroup, B(0.34, 0.82, 0.34), M(0xb65239, 0.75), w * 0.28, h + 0.64, -d * 0.18);
    p(chimneyGroup, B(0.42, 0.1, 0.42), M(0x7c3a26, 0.7), w * 0.28, h + 1.06, -d * 0.18);
    for (let i = 0; i < 3; i++) p(chimneyGroup, new THREE.SphereGeometry(0.15 + i * 0.05, 8, 8), M(0xffffff, 0.9), w * 0.28 + i * 0.08, h + 1.2 + i * 0.24, -d * 0.18, false).userData.isSmokePuff = true;
  }
  house.add(chimneyGroup);
  return { house, awningGroup, shutterGroup, chimneyGroup, roof };
}
