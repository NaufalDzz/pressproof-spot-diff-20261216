import * as THREE from '../vendor/three.module.min.js';
import { addMesh, cylG, sphG, stdMat } from './propKitA.js';

let compassTex = null;

function createCompassTex() {
  const s = 512;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(h, h, h * 0.72, h, h, h);
  g.addColorStop(0, '#996d27');
  g.addColorStop(0.3, '#e3be72');
  g.addColorStop(0.76, '#c7963e');
  g.addColorStop(1, '#7c5319');
  x.fillStyle = g;
  x.fillRect(0, 0, s, s);
  for (let i = 0; i < 72; i += 1) {
    const a = (i / 72) * Math.PI * 2;
    const maj = i % 9 === 0;
    const r0 = h * (maj ? 0.8 : 0.86);
    x.strokeStyle = maj ? '#3b220d' : 'rgba(59,34,13,.55)';
    x.lineWidth = maj ? 4 : 2;
    x.beginPath();
    x.moveTo(h + Math.cos(a) * r0, h + Math.sin(a) * r0);
    x.lineTo(h + Math.cos(a) * h * 0.96, h + Math.sin(a) * h * 0.96);
    x.stroke();
  }
  x.font = 'bold 34px Georgia, serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  for (const [lbl, a] of [['N', -Math.PI / 2], ['E', 0], ['S', Math.PI / 2], ['W', Math.PI]]) {
    x.save();
    x.translate(h + Math.cos(a) * h * 0.89, h + Math.sin(a) * h * 0.89);
    x.rotate(a + Math.PI / 2);
    x.fillStyle = '#f8e5b8';
    x.beginPath();
    x.arc(0, 0, 21, 0, Math.PI * 2);
    x.fill();
    x.lineWidth = 3;
    x.strokeStyle = '#4e2f13';
    x.stroke();
    x.fillStyle = '#3a1f0b';
    x.fillText(lbl, 0, 1);
    x.restore();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function buildWalnutPlinth(tex, surfTex, surfHex = 0xffffff) {
  if (!compassTex) compassTex = createCompassTex();
  const g = new THREE.Group();
  const brass = stdMat({ color: 0xd5a84f, roughness: 0.3, metalness: 0.62 });
  addMesh(g, cylG(5.55, 5.82, 0.54, 64), stdMat({ color: 0x4b2c17, roughness: 0.52 }), [0, -0.64, 0], false);
  addMesh(g, cylG(5.26, 5.48, 0.42, 64), stdMat({ map: tex.walnut, color: 0x7b4c2c, roughness: 0.48 }), [0, -0.22, 0], false);
  addMesh(g, new THREE.RingGeometry(4.56, 5.24, 64), stdMat({ map: compassTex, roughness: 0.38, metalness: 0.45 }), [0, 0.008, 0], false).rotation.x = -Math.PI / 2;
  addMesh(g, new THREE.TorusGeometry(4.58, 0.075, 12, 64), brass, [0, 0.03, 0], false).rotation.x = Math.PI / 2;
  addMesh(g, new THREE.TorusGeometry(5.26, 0.065, 10, 64), brass, [0, -0.01, 0], false).rotation.x = Math.PI / 2;
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    addMesh(g, sphG(0.11, 10), brass, [Math.cos(a) * 5.44, -0.34, Math.sin(a) * 5.44], false);
  }
  addMesh(g, new THREE.RingGeometry(5.6, 6.22, 64), new THREE.MeshBasicMaterial({ color: 0x2b180b, transparent: true, opacity: 0.14 }), [0, -0.9, 0], false).rotation.x = -Math.PI / 2;
  addMesh(g, cylG(4.56, 4.56, 0.16, 64), stdMat({ map: surfTex || tex.cobble, color: surfHex, roughness: 0.84 }), [0, -0.078, 0], false);
  return g;
}
