import * as THREE from '../vendor/three.module.min.js';
import { addMesh, boxG, coneG, cylG, sphG, stdMat } from './propKitA.js';

export function buildFlowerCart(coatColor = 0xd9483b) {
  const root = new THREE.Group();
  const wood = stdMat({ color: 0x7c4c26 });
  const bed = addMesh(root, boxG(0.86, 0.22, 0.52), wood, [-0.08, 0.34, 0]);
  for (const z of [-0.28, 0.28]) {
    const w = addMesh(root, cylG(0.22, 0.22, 0.06, 12), wood, [-0.18, 0.22, z]);
    w.rotation.x = Math.PI / 2;
    addMesh(root, boxG(0.54, 0.05, 0.05), wood, [0.46, 0.36, z * 0.7], false);
  }
  const blooms = addMesh(root, sphG(0.22, 10), stdMat({ color: coatColor }), [-0.24, 0.56, 0]);
  addMesh(root, sphG(0.18, 10), stdMat({ color: 0xf4c44e }), [0.06, 0.54, 0.1]);
  addMesh(root, sphG(0.17, 10), stdMat({ color: 0x3b72b5 }), [0.08, 0.54, -0.12]);
  return { root, parts: { accent: blooms, body: bed, extraY: 0.78 } };
}

export function buildTownsperson(coatHex = 0x2c5c8c, hatHex = 0xd6a642) {
  const root = new THREE.Group();
  const coat = addMesh(root, coneG(0.2, 0.56, 10), stdMat({ color: coatHex }), [0, 0.28, 0]);
  addMesh(root, boxG(0.16, 0.36, 0.08), stdMat({ color: 0xfaf0dc }), [0, 0.28, 0.16], false);
  addMesh(root, boxG(0.28, 0.32, 0.24), stdMat({ color: 0xd9483b }), [0.32, 0.34, 0.18]);
  addMesh(root, sphG(0.12, 8), stdMat({ color: 0xf4cfb0 }), [0, 0.64, 0], false);
  const hat = addMesh(root, cylG(0.11, 0.2, 0.13, 10), stdMat({ color: hatHex }), [0, 0.76, 0], false);
  addMesh(root, coneG(0.06, 0.28, 6), stdMat({ color: 0xf4c44e }), [0.16, 0.88, 0.08], false).rotation.z = -0.5;
  return { root, parts: { accent: coat, secondary: hat, body: coat, extraY: 0.94 } };
}

export function buildBarrelCluster(count = 3) {
  const root = new THREE.Group();
  const wood = stdMat({ color: 0x8a5429 });
  const coords = [[-0.18, 0.2, 0], [0.18, 0.2, 0.12], [0, 0.56, 0.04]];
  const items = [];
  for (let i = 0; i < count; i += 1) {
    items.push(addMesh(root, cylG(0.16, 0.18, 0.38, 10), wood, coords[i % 3]));
  }
  return { root, parts: { accent: items[0], countToggle: items[items.length - 1], body: items[0], extraY: 0.78 } };
}

export function buildBoat(hullHex = 0x8b4a2b, sailHex = 0xfaf2df) {
  const root = new THREE.Group();
  const hull = addMesh(root, boxG(0.96, 0.24, 0.44), stdMat({ color: hullHex }), [0, 0.14, 0]);
  addMesh(root, cylG(0.025, 0.03, 1.12, 8), stdMat({ color: 0x5c361c }), [0, 0.7, 0], false);
  const sail = addMesh(root, boxG(0.6, 0.74, 0.04), stdMat({ color: sailHex }), [0.18, 0.76, 0]);
  return { root, parts: { accent: sail, body: hull, flag: sail, flagMesh: sail, extraY: 1.25 } };
}

export function buildBench(woodHex = 0x8c4b27) {
  const root = new THREE.Group();
  const mat = stdMat({ color: woodHex });
  const seat = addMesh(root, boxG(0.76, 0.09, 0.28), mat, [0, 0.24, 0]);
  const back = addMesh(root, boxG(0.76, 0.24, 0.07), mat, [0, 0.39, -0.11]);
  return { root, parts: { accent: back, body: seat, extraY: 0.55 } };
}

export function buildBannerPole(flagHex = 0xc93b2b) {
  const root = new THREE.Group();
  const pole = addMesh(root, cylG(0.035, 0.045, 1.85, 8), stdMat({ color: 0x5c3a20 }), [0, 0.92, 0]);
  const flag = new THREE.Group();
  flag.position.set(0, 1.6, 0);
  const flagMesh = addMesh(flag, boxG(0.66, 0.36, 0.04), stdMat({ color: flagHex }), [0.33, 0, 0]);
  root.add(flag);
  return { root, parts: { flag, flagMesh, accent: flagMesh, body: pole, extraY: 1.9 } };
}

export function buildPigeonFlock() {
  const root = new THREE.Group();
  const bodyMat = stdMat({ color: 0xe6eaef });
  const wingMat = stdMat({ color: 0x627080 });
  const beakMat = stdMat({ color: 0xe69c24 });
  const items = [];
  for (const [ox, oz, ry] of [[-0.24, 0.04, 0.4], [0.2, 0.14, -0.6], [0.02, -0.22, 1.2]]) {
    const bird = new THREE.Group();
    bird.position.set(ox, 0, oz);
    bird.rotation.y = ry;
    addMesh(bird, sphG(0.11, 8), bodyMat, [0, 0.11, 0]).scale.set(1.35, 0.85, 0.85);
    addMesh(bird, boxG(0.16, 0.04, 0.22), wingMat, [-0.02, 0.13, 0], false);
    addMesh(bird, sphG(0.065, 8), bodyMat, [0.12, 0.2, 0], false);
    addMesh(bird, coneG(0.03, 0.08, 6), beakMat, [0.19, 0.19, 0], false).rotation.z = -Math.PI / 2;
    root.add(bird);
    items.push(bird);
  }
  return { root, parts: { accent: items[0], countToggle: items[2], body: items[0], extraY: 0.36 } };
}
