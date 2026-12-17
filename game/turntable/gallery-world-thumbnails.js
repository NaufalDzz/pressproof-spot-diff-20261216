import * as THREE from '../vendor/three.module.min.js';
import { buildCraftsmanCuttingMatBackdrop, buildInlaidOakTurntablePlinth } from './craftsman-cutting-mat-plinth.js';
import { applySunProgressToRig, createMovingSunlightRig } from '../rules/moving-sunlight-sweeps-shadows.js';
import { WORLD_CATALOG } from '../worlds/world-catalog-registry.js';

const cache = new Map();

export function renderAllGalleryWorldThumbnails() {
  if (cache.size === WORLD_CATALOG.length) return cache;
  const c = document.createElement('canvas');
  c.width = 320;
  c.height = 196;
  const r = new THREE.WebGLRenderer({ canvas: c, antialias: true, alpha: false, preserveDrawingBuffer: true });
  r.setSize(320, 196, false);
  r.shadowMap.enabled = true;
  r.shadowMap.type = THREE.PCFSoftShadowMap;
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.08;

  const sc = new THREE.Scene();
  sc.background = new THREE.Color(0x4b8d7e);
  const cam = new THREE.PerspectiveCamera(28, 320 / 196, 0.5, 90);
  cam.position.set(0, 14.8, 16.9);
  cam.lookAt(0, 1.05, 0.05);
  buildCraftsmanCuttingMatBackdrop(sc);
  const rig = createMovingSunlightRig(sc);
  const tt = new THREE.Group();
  tt.add(buildInlaidOakTurntablePlinth(6.22));
  const slot = new THREE.Group();
  tt.add(slot);
  sc.add(tt);

  WORLD_CATALOG.forEach((w, i) => {
    slot.clear();
    slot.add(w.buildWorld(100 + i * 17).root);
    tt.rotation.y = (35 * Math.PI) / 180;
    const dusk = w.id === 'lantern-night-bazaar';
    applySunProgressToRig(rig, dusk ? 0.78 : 0.28, dusk);
    r.render(sc, cam);
    cache.set(w.id, c.toDataURL('image/jpeg', 0.86));
  });
  r.dispose();
  return cache;
}
