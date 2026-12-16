import * as THREE from '../vendor/three.module.min.js';
import { WORLD_ARCHETYPES } from '../worlds/worldRegistry.js';
import { createSunlightRig } from './sunlightRig.js';

let cachedThumbs = null;

export function renderGallerySnapshots(textures) {
  if (cachedThumbs) return cachedThumbs;
  const width = 420;
  const height = 276;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(width, height, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  const rig = createSunlightRig(scene);
  const aspect = width / height;
  const halfH = 4.65;
  const camera = new THREE.OrthographicCamera(-halfH * aspect, halfH * aspect, halfH, -halfH, 0.5, 60);
  camera.position.set(0, 11.4, 14.4);
  camera.lookAt(0, 0.85, 0);

  const thumbs = {};
  for (const world of WORLD_ARCHETYPES) {
    const isDusk = world.id === 'lantern-bazaar';
    const built = world.build(THREE, textures, 0, isDusk);
    built.group.rotation.y = (35 * Math.PI) / 180;
    for (const fn of built.animators) fn(1.4, 0.28);
    scene.add(built.group);
    rig.update(isDusk ? 0.78 : 0.25, isDusk);
    renderer.render(scene, camera);
    thumbs[world.id] = canvas.toDataURL('image/jpeg', 0.86);
    scene.remove(built.group);
    built.group.traverse((c) => {
      if (c.geometry) c.geometry.dispose();
    });
  }

  renderer.dispose();
  cachedThumbs = thumbs;
  return thumbs;
}
