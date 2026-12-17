import * as THREE from '../vendor/three.module.min.js';

export function createMovingSunlightRig(scene) {
  const hemiLight = new THREE.HemisphereLight(0xfffef8, 0xe8d0aa, 1.38);
  const keySun = new THREE.DirectionalLight(0xfff4d6, 2.08);
  keySun.position.set(9.5, 13.5, 8.2);
  keySun.castShadow = true;
  keySun.shadow.mapSize.set(2048, 2048);
  Object.assign(keySun.shadow.camera, { near: 2, far: 36, left: -8.2, right: 8.2, top: 8.2, bottom: -8.2 });
  Object.assign(keySun.shadow, { bias: -0.00045, normalBias: 0.025 });
  const fillLight = new THREE.DirectionalLight(0xd9ecff, 0.5);
  fillLight.position.set(-8.5, 9, -6.5);
  const lanternGlow = new THREE.PointLight(0xffb44c, 0, 15, 1.4);
  lanternGlow.position.set(0, 3.8, 0);
  scene.add(hemiLight, keySun, fillLight, lanternGlow);
  return { hemiLight, keySun, fillLight, lanternGlow, sunProgress: 0.24, isSunsetMode: false };
}

export function applySunProgressToRig(rig, progress, sunset = false) {
  const p = Math.max(0.05, Math.min(0.95, progress));
  rig.sunProgress = p;
  rig.isSunsetMode = sunset;
  const az = THREE.MathUtils.lerp(-0.92, 1.05, p);
  const el = sunset ? 0.36 : THREE.MathUtils.lerp(0.86, 0.54, p);
  rig.keySun.position.set(Math.sin(az) * Math.cos(el) * 17.5, Math.sin(el) * 17.5, Math.cos(az) * Math.cos(el) * 17.5);

  if (sunset) {
    rig.hemiLight.color.setHex(0xffda9e);
    rig.hemiLight.groundColor.setHex(0xa87a8a);
    rig.hemiLight.intensity = 1.44;
    rig.keySun.color.setHex(0xffa445);
    rig.keySun.intensity = 2.28;
    rig.fillLight.color.setHex(0xffd4a8);
    rig.fillLight.intensity = 0.72;
    rig.lanternGlow.intensity = 2.2;
    return;
  }
  const w = Math.max(0, (p - 0.55) / 0.4);
  rig.hemiLight.color.setHex(0xfffef8).lerp(new THREE.Color(0xffe7c2), w * 0.45);
  rig.hemiLight.groundColor.setHex(0xe8d0aa);
  rig.hemiLight.intensity = 1.38 - w * 0.1;
  rig.keySun.color.setHex(0xfff4d6).lerp(new THREE.Color(0xffbe72), w * 0.55);
  rig.keySun.intensity = 2.08;
  rig.fillLight.color.setHex(0xd9ecff);
  rig.fillLight.intensity = 0.5;
  rig.lanternGlow.intensity = w * 0.6;
}

export function updateWorldLanternEmissives(group, factor) {
  if (!group) return;
  group.traverse((c) => {
    if (!c.isMesh || !c.material) return;
    if (c.userData?.isLanternWindow && c.material.emissive) {
      c.material.emissive.setHex(c.userData.lanternHex || 0xffb84a);
      c.material.emissiveIntensity = 0.24 + factor * 2.55;
    } else if (c.userData?.isLanternHalo) {
      c.material.opacity = 0.06 + factor * 0.34;
    }
  });
}

export function describeSunPhase(p, sunset) {
  if (sunset) return 'DUSK · LAMPS LIT';
  if (p < 0.35) return 'MORNING SUN';
  if (p < 0.68) return 'SHADOWS SHIFTING';
  return 'GOLDEN HOUR';
}
