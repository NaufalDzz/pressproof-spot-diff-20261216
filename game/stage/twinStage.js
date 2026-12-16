import * as THREE from '../vendor/three.module.min.js';
import { applySlipToProp3D } from '../rules/applySlip3d.js';
import { applyMirrorClass } from '../rules/mirrorTransform.js';
import { evaluateSlipVisibility } from '../rules/raycastAndVisibility.js';
import { createCraftTextures } from './craftTextures.js';
import { createSunlightRig } from './sunlightRig.js';

function disposeGroup(obj) {
  if (!obj) return;
  obj.traverse((c) => {
    if (c.geometry) c.geometry.dispose();
  });
}

function createViewUnit(canvasEl) {
  const renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, preserveDrawingBuffer: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-6, 6, 6, -6, 0.5, 65);
  camera.position.set(0, 13.4, 14.8);
  camera.lookAt(0, 0.34, 0);
  return { renderer, scene, camera, rig: createSunlightRig(scene), canvasEl };
}

export function createTwinStage(masterCanvas, copyCanvas) {
  const textures = createCraftTextures();
  const master = createViewUnit(masterCanvas);
  const copy = createViewUnit(copyCanvas);
  let mw = null;
  let cw = null;
  let cur = null;
  let vw = 520;
  let vh = 520;

  function resize() {
    const r = masterCanvas.parentElement.getBoundingClientRect();
    vw = Math.max(200, Math.floor(r.width));
    vh = Math.max(200, Math.floor(r.height));
    const dpr = Math.min(window.devicePixelRatio || 2, 2);
    const asp = vw / vh;
    const hh = Math.max(5.38, 6.02 / asp);
    const hw = hh * asp;
    for (const u of [master, copy]) {
      u.renderer.setPixelRatio(dpr);
      u.renderer.setSize(vw, vh, false);
      Object.assign(u.camera, { left: -hw, right: hw, top: hh, bottom: -hh });
      u.camera.updateProjectionMatrix();
    }
  }

  function loadModel(model) {
    cur = model;
    for (const [u, w] of [[master, mw], [copy, cw]]) {
      if (w) {
        u.scene.remove(w.group);
        disposeGroup(w.group);
      }
    }
    const dusk = Boolean(model.tier.duskMode);
    mw = model.world.build(THREE, textures, model.editionIndex, dusk);
    cw = model.world.build(THREE, textures, model.editionIndex, dusk);
    for (const slip of model.slips) {
      slip.copyOffset = null;
      applySlipToProp3D(THREE, textures, cw.propMap.get(slip.propKey), slip);
    }
    master.scene.add(mw.group);
    copy.scene.add(cw.group);
    applyMirrorClass(copy.canvasEl, model.tier.mirrored);
  }

  function renderFrame({ angleDeg, sunPhase, animTimeSec, wobbleOffset = 0 }) {
    if (!mw || !cw || !cur) return null;
    const yaw = ((angleDeg + wobbleOffset) * Math.PI) / 180;
    const dusk = Boolean(cur.tier.duskMode);
    for (const [u, w] of [[master, mw], [copy, cw]]) {
      w.group.rotation.y = yaw;
      for (const fn of w.animators) fn(animTimeSec, sunPhase);
      u.rig.update(sunPhase, dusk);
      u.renderer.render(u.scene, u.camera);
    }
    const masterVis = evaluateSlipVisibility(cur.slips, mw.group, mw.occluders, master.camera, vw, vh, false, false, mw.propMap);
    const copyVis = evaluateSlipVisibility(cur.slips, cw.group, cw.occluders, copy.camera, vw, vh, Boolean(cur.tier.mirrored), true, cw.propMap);
    return { masterVis, copyVis, viewWidth: vw, viewHeight: vh };
  }

  resize();
  return { textures, resize, loadModel, renderFrame, getSize: () => ({ width: vw, height: vh }) };
}
