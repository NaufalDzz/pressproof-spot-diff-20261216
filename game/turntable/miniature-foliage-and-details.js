import * as THREE from '../vendor/three.module.min.js';

const M = (color, roughness = 0.7, metalness = 0.04) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const C = (rt, rb, h, s = 10) => new THREE.CylinderGeometry(rt, rb, h, s);
const S = (r, s = 8) => new THREE.SphereGeometry(r, s, s);
const K = (r, h, s = 9) => new THREE.ConeGeometry(r, h, s);

function mk(p, geo, mat, x, y, z) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  p.add(m);
  return m;
}

export function buildStoneArchBridge(len = 2.68, w = 1.12) {
  const b = new THREE.Group();
  const st = M(0xeadcc2, 0.72);
  const tr = M(0xc8b28d, 0.66);
  const orb = new THREE.MeshStandardMaterial({ color: 0xffe690, emissive: 0xffa833, emissiveIntensity: 0.5 });
  const sides = [-w / 2 + 0.08, w / 2 - 0.08];
  for (const [sx, sy, rz] of [[-0.92, 0.34, 0.24], [-0.46, 0.5, 0.14], [0, 0.56, 0], [0.46, 0.5, -0.14], [0.92, 0.34, -0.24]]) {
    mk(b, B(len * 0.23, 0.2, w), st, sx, sy, 0).rotation.z = rz;
    for (const sz of sides) mk(b, B(len * 0.24, 0.28, 0.13), tr, sx, sy + 0.22, sz).rotation.z = rz;
  }
  for (const sx of [-len * 0.42, len * 0.42]) {
    mk(b, B(0.46, 0.46, w * 0.98), tr, sx, 0.18, 0);
    for (const sz of sides) mk(b, B(0.22, 0.48, 0.22), st, sx, 0.52, sz);
  }
  for (const sz of sides) {
    mk(b, B(0.22, 0.42, 0.22), st, 0, 0.78, sz);
    mk(b, S(0.12), orb, 0, 1.05, sz).userData.isLanternWindow = true;
  }
  return b;
}

export function buildSculptedTree(style = 'round', hex = 0x4ca64c) {
  const t = new THREE.Group();
  mk(t, C(0.28, 0.32, 0.12), M(0xd6c3a3, 0.75), 0, 0.06, 0);
  mk(t, C(0.1, 0.16, 0.76), M(0x7c4f2a, 0.8), 0, 0.38, 0);
  const lf = M(hex);
  const hi = M(new THREE.Color(hex).offsetHSL(0.02, 0.06, 0.08));
  if (style === 'cypress') mk(t, K(0.4, 1.9), lf, 0, 1.36, 0).userData.paintable = true;
  else if (style === 'pine') for (let i = 0; i < 3; i++) mk(t, K(0.64 - i * 0.15, 0.74), i === 2 ? hi : lf, 0, 0.85 + i * 0.42, 0).userData.paintable = true;
  else for (const [r, m, x, y, z] of [[0.54, lf, 0, 1.06, 0], [0.38, hi, 0.28, 1.28, 0.14], [0.34, lf, -0.26, 1.18, -0.14]]) mk(t, new THREE.DodecahedronGeometry(r, 1), m, x, y, z).userData.paintable = true;
  return t;
}

export function buildBollardWithSeagull(withBird = true) {
  const g = new THREE.Group();
  mk(g, C(0.16, 0.19, 0.56), M(0x5c3e26, 0.78), 0, 0.28, 0);
  mk(g, C(0.18, 0.18, 0.07), M(0xdca73e, 0.3, 0.7), 0, 0.58, 0);
  if (withBird) {
    const bird = new THREE.Group();
    bird.position.y = 0.68;
    mk(bird, S(0.18, 9), M(0xffffff, 0.45), 0, 0, 0).scale.set(1.25, 0.85, 0.82);
    mk(bird, B(0.24, 0.12, 0.34), M(0x8ea2b5, 0.55), -0.04, 0.03, 0);
    mk(bird, K(0.055, 0.18, 8), M(0xf4a01a, 0.4), 0.26, 0.04, 0).rotation.z = -Math.PI / 2;
    g.add(bird);
  }
  return g;
}

export function buildFlowerBoxPlanter(hex = 0xe83b4a) {
  const b = new THREE.Group();
  mk(b, B(0.95, 0.28, 0.36), M(0xb85835, 0.72), 0, 0.14, 0);
  const lf = M(0x3b8f42);
  const bl = M(hex, 0.48);
  for (let i = -1; i <= 1; i++) {
    mk(b, S(0.15), lf, i * 0.27, 0.32, 0);
    Object.assign(mk(b, S(0.12), bl, i * 0.27, 0.45, 0.03).userData, { countable: true, paintable: true });
  }
  return b;
}

export function buildBuntingBanner(colA = 0xd9322c, colB = 0xf6c33b) {
  const b = new THREE.Group();
  const pole = M(0x6e4727);
  for (const sx of [-0.75, 0.75]) mk(b, C(0.035, 0.04, 1.35, 8), pole, sx, 0.67, 0);
  for (let i = 0; i < 5; i++) {
    const fl = mk(b, K(0.16, 0.34, 3), M(i % 2 ? colB : colA, 0.5), -0.56 + i * 0.28, 1.15 - Math.abs(i - 2) * 0.05, 0);
    fl.rotation.x = Math.PI;
    fl.userData.paintable = true;
  }
  return b;
}
