import * as THREE from '../vendor/three.module.min.js';

function makeBackdropTex(inner, outer) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(128, 122, 24, 128, 128, 160);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

let dayBg = null;
let duskBg = null;

export function createSunlightRig(scene) {
  if (!dayBg) dayBg = makeBackdropTex('#faf2e1', '#e8d9bc');
  if (!duskBg) duskBg = makeBackdropTex('#453d73', '#1e1d3b');

  const hemi = new THREE.HemisphereLight(0xfff6e3, 0x8c6d48, 0.88);
  const sun = new THREE.DirectionalLight(0xffeec8, 2.18);
  sun.position.set(10.5, 11.5, 7.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { near: 2, far: 36, left: -7, right: 7, top: 7, bottom: -7 });
  sun.shadow.bias = -0.0007;
  sun.shadow.normalBias = 0.025;

  const rim = new THREE.DirectionalLight(0xd9e8ff, 0.36);
  rim.position.set(-8.5, 6.5, -7.5);
  const duskGlow = new THREE.PointLight(0xffad42, 0, 14, 1.3);
  duskGlow.position.set(0, 2.8, 1.6);
  scene.add(hemi, sun, rim, duskGlow);

  function update(sunPhase, dusk) {
    const az = -1.05 + sunPhase * 2.2;
    const el = dusk ? 0.5 : 0.62 + Math.sin(sunPhase * Math.PI) * 0.24;
    sun.position.set(Math.cos(az) * Math.cos(el) * 16.5, Math.sin(el) * 16.5, Math.sin(az) * Math.cos(el) * 16.5);
    scene.background = dusk ? duskBg : dayBg;
    hemi.color.setHex(dusk ? 0x8894d8 : 0xfff9ea);
    hemi.groundColor.setHex(dusk ? 0x694228 : 0x9a7b52);
    hemi.intensity = 0.86;
    sun.color.setHex(dusk ? 0xffb562 : 0xffecc6);
    sun.intensity = dusk ? 1.75 : 2.18;
    rim.color.setHex(dusk ? 0x829ce0 : 0xd6e6f8);
    rim.intensity = dusk ? 0.58 : 0.36;
    duskGlow.intensity = dusk ? 3.8 : 0;
  }

  update(0.28, false);
  return { sun, hemi, rim, duskGlow, update };
}
