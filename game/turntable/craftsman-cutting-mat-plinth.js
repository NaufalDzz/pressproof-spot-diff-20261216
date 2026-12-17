import * as THREE from '../vendor/three.module.min.js';
import { createCuttingMatTexture, createOakRimTexture } from './hand-painted-surface-textures.js';

export function buildCraftsmanCuttingMatBackdrop(scene) {
  const matMaterial = new THREE.MeshStandardMaterial({ map: createCuttingMatTexture(false), roughness: 0.88, metalness: 0.02 });
  const matMesh = new THREE.Mesh(new THREE.PlaneGeometry(54, 54), matMaterial);
  matMesh.rotation.x = -Math.PI / 2;
  matMesh.position.y = -0.36;
  matMesh.receiveShadow = true;
  scene.add(matMesh);
  return { matMesh, matMaterial };
}

export function updateCuttingMatLightingTone(b, sunset) {
  if (!b?.matMaterial) return;
  b.matMaterial.map = createCuttingMatTexture(sunset);
  b.matMaterial.needsUpdate = true;
}

export function buildInlaidOakTurntablePlinth(r = 6.22) {
  const g = new THREE.Group();
  const M = (o) => new THREE.MeshStandardMaterial(o);
  const oak = new THREE.Mesh(new THREE.CylinderGeometry(r, r + 0.16, 0.34, 60), M({ map: createOakRimTexture(), color: 0xd7a166, roughness: 0.56, metalness: 0.08 }));
  oak.position.y = -0.17;
  oak.receiveShadow = oak.castShadow = true;
  g.add(oak);

  for (const [rad, tube, y, color, roughness, metalness] of [[r - 0.02, 0.065, 0.02, 0xe6bc5c, 0.28, 0.78], [r + 0.14, 0.04, -0.31, 0x7b4c24, 0.5, 0.22]]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(rad, tube, 10, 64), M({ color, roughness, metalness }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    g.add(ring);
  }

  const pipMat = M({ color: 0xffe08a, roughness: 0.25, metalness: 0.85 });
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const pr = i % 2 ? 0.06 : 0.11;
    const pip = new THREE.Mesh(new THREE.CylinderGeometry(pr, pr, 0.05, 10), pipMat);
    pip.position.set(Math.sin(a) * (r - 0.1), 0.04, Math.cos(a) * (r - 0.1));
    g.add(pip);
  }
  return g;
}
