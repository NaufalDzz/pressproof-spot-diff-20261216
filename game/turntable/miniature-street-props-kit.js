import * as THREE from '../vendor/three.module.min.js';
import { createStripedAwningTexture } from './hand-painted-surface-textures.js';

const M = (color, roughness = 0.55, metalness = 0.05) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const C = (rt, rb, h, s = 10) => new THREE.CylinderGeometry(rt, rb, h, s);
const S = (r, s = 9) => new THREE.SphereGeometry(r, s, s);
const K = (r, h, s = 10) => new THREE.ConeGeometry(r, h, s);
const H = Math.PI;

function add(p, geo, mat, x, y, z, paint = false) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  if (paint) m.userData.paintable = true;
  p.add(m);
  return m;
}

export function buildPaintedFishingBoat(hullHex = 0xd6342a, sail = false, sailHex = 0xfff8e6) {
  const g = new THREE.Group();
  const h = M(hullHex, 0.42);
  const wd = M(0x9e6432, 0.68);
  add(g, B(1.44, 0.36, 0.68), h, 0, 0.16, 0, true);
  add(g, K(0.42, 0.58, 4), h, 0.94, 0.18, 0, true).rotation.set(H / 4, 0, -H / 2);
  add(g, B(1.14, 0.08, 0.46), wd, -0.02, 0.33, 0);
  for (const sx of [-0.34, 0.25]) add(g, B(0.2, 0.08, 0.56), M(0xfff7e6), sx, 0.36, 0);
  if (sail) {
    add(g, C(0.03, 0.04, 1.35, 8), wd, 0.08, 0.9, 0);
    add(g, K(0.46, 1.05, 3), M(sailHex, 0.5), 0.14, 0.95, 0).scale.set(0.18, 1, 1);
  }
  return g;
}

export function buildStripedHarborBuoy() {
  const g = new THREE.Group();
  const r = M(0xd92e27, 0.4);
  add(g, C(0.36, 0.44, 0.36, 12), r, 0, 0.18, 0, true);
  add(g, C(0.3, 0.36, 0.24, 12), M(0xfffaf0, 0.45), 0, 0.46, 0);
  add(g, K(0.28, 0.48, 12), r, 0, 0.82, 0, true);
  add(g, S(0.14), new THREE.MeshStandardMaterial({ color: 0xffe478, emissive: 0xffa824, emissiveIntensity: 0.7 }), 0, 1.12, 0).userData.isLanternWindow = true;
  return g;
}

export function buildBrassHarborCrane(crateHex = 0xd6362d) {
  const g = new THREE.Group();
  const br = M(0xe6b442, 0.26, 0.75);
  const ir = M(0x36434d, 0.45, 0.58);
  const bd = M(0xffe18c, 0.38, 0.45);
  add(g, C(0.38, 0.46, 0.46, 12), ir, 0, 0.23, 0);
  add(g, C(0.13, 0.16, 1.62), br, 0, 1.06, 0);
  add(g, B(1.58, 0.14, 0.16), br, 0.62, 1.96, 0).rotation.z = 0.28;
  add(g, B(0.95, 0.09, 0.1), ir, 0.45, 1.48, 0).rotation.z = 0.65;
  add(g, C(0.15, 0.15, 0.09, 12), br, 1.32, 2.15, 0).rotation.x = H / 2;
  add(g, C(0.03, 0.03, 0.72, 6), ir, 1.3, 1.72, 0);
  add(g, B(0.8, 0.72, 0.8), M(crateHex, 0.44), 1.3, 1.04, 0, true);
  for (const [w, h, d, m] of [[0.84, 0.12, 0.84, bd], [0.12, 0.76, 0.84, bd], [0.84, 0.76, 0.12, ir]]) add(g, B(w, h, d), m, 1.3, 1.04, 0);
  return g;
}

export function buildFlowerMarketCart(a = '#d9322c', b = '#fff9ec') {
  const g = new THREE.Group();
  const wd = M(0x9c6434, 0.68);
  const dk = M(0x4b2c15, 0.62);
  add(g, B(1.18, 0.38, 0.72), wd, 0.06, 0.42, 0);
  for (const sz of [-0.4, 0.4]) {
    add(g, C(0.28, 0.28, 0.07, 14), dk, -0.24, 0.28, sz).rotation.x = H / 2;
    add(g, C(0.08, 0.08, 0.09, 10), M(0xe6b94c, 0.3, 0.7), -0.24, 0.28, sz).rotation.x = H / 2;
    add(g, B(0.62, 0.07, 0.07), dk, -0.78, 0.56, sz * 0.62).rotation.z = -0.18;
  }
  add(g, B(0.32, 0.26, 0.66), M(0x7d4c24), 0.44, 0.68, 0);
  [0xe83b44, 0xf7b924, 0x3b8be8, 0xe85fa4].forEach((hex, i) => {
    add(g, S(0.19, 8), M(hex, 0.62), -0.16 + i * 0.22, 0.72 + (i > 1 ? 0.14 : 0), i % 2 ? 0.14 : -0.14).userData.countable = true;
  });
  const cap = add(g, B(1.26, 0.1, 0.82), new THREE.MeshStandardMaterial({ map: createStripedAwningTexture(a, b), roughness: 0.54 }), 0.18, 1.3, 0, true);
  cap.rotation.z = -0.24;
  Object.assign(cap.userData, { isAwning: true, awningHex: a });
  for (const sx of [-0.34, 0.56]) add(g, C(0.035, 0.035, 0.82, 8), wd, sx, 0.92, 0);
  return g;
}

export function buildHarborLampPost() {
  const g = new THREE.Group();
  const ir = M(0x2d3840, 0.42, 0.58);
  add(g, C(0.09, 0.14, 0.28, 10), ir, 0, 0.14, 0);
  add(g, C(0.045, 0.065, 1.56), ir, 0, 0.9, 0);
  add(g, S(0.24), new THREE.MeshStandardMaterial({ color: 0xffefa8, emissive: 0xffb838, emissiveIntensity: 0.85, roughness: 0.18 }), 0, 1.74, 0, true).userData.isLanternWindow = true;
  const halo = add(g, S(0.48), new THREE.MeshStandardMaterial({ color: 0xffd266, emissive: 0xffa824, emissiveIntensity: 0.9, transparent: true, opacity: 0.12, depthWrite: false }), 0, 1.74, 0);
  halo.castShadow = false;
  halo.userData.isLanternHalo = true;
  add(g, K(0.24, 0.18, 8), ir, 0, 1.98, 0);
  return g;
}

export function buildMiniatureVillager(coat = 0xe8b225, hat = 0x2b4a7a) {
  const g = new THREE.Group();
  add(g, K(0.22, 0.58), M(coat), 0, 0.29, 0, true);
  add(g, S(0.14), M(0xfbd3b0, 0.62), 0, 0.68, 0);
  add(g, C(0.16, 0.2, 0.11), M(hat, 0.48), 0, 0.82, 0);
  return g;
}
