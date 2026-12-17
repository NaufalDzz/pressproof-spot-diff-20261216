import * as THREE from '../vendor/three.module.min.js';
import * as P from './craftsman-cutting-mat-plinth.js';
import * as L from '../rules/moving-sunlight-sweeps-shadows.js';
import { projectSlipToScreen } from '../rules/slips-hide-round-the-back.js';

function createPane(glCanvas, fxCanvas) {
  const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: true, alpha: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x49897a);
  const camera = new THREE.PerspectiveCamera(27.8, 1.1, 0.5, 100);
  camera.position.set(0, 15.7, 18.4);
  camera.lookAt(0, 1.05, 0.05);

  const matBackdrop = P.buildCraftsmanCuttingMatBackdrop(scene);
  const lightRig = L.createMovingSunlightRig(scene);
  const turntableRoot = new THREE.Group();
  turntableRoot.add(P.buildInlaidOakTurntablePlinth(6.22));
  const worldSlot = new THREE.Group();
  turntableRoot.add(worldSlot);
  scene.add(turntableRoot);
  return { glCanvas, fxCanvas, fxCtx: fxCanvas.getContext('2d'), renderer, scene, camera, matBackdrop, lightRig, turntableRoot, worldSlot, widthCss: 600, heightCss: 540 };
}

export function createTwinWebglStage(mGl, mFx, cGl, cFx) {
  const master = createPane(mGl, mFx);
  const copy = createPane(cGl, cFx);
  const panes = [master, copy];

  function resizeBoth() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const p of panes) {
      const r = p.glCanvas.parentElement.getBoundingClientRect();
      p.widthCss = Math.max(240, Math.floor(r.width));
      p.heightCss = Math.max(240, Math.floor(r.height));
      p.renderer.setSize(p.widthCss, p.heightCss, false);
      p.camera.aspect = p.widthCss / p.heightCss;
      p.camera.updateProjectionMatrix();
      p.fxCanvas.width = Math.round(p.widthCss * dpr);
      p.fxCanvas.height = Math.round(p.heightCss * dpr);
      p.fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function mountWorlds(mRoot, cRoot) {
    master.worldSlot.clear();
    copy.worldSlot.clear();
    master.worldSlot.add(mRoot);
    copy.worldSlot.add(cRoot);
  }

  function setLighting(sunProgress, isSunset) {
    const bg = isSunset ? 0x3b6664 : 0x49897a;
    const lamp = isSunset ? 1 : Math.max(0, (sunProgress - 0.65) * 2.2);
    for (const p of panes) {
      L.applySunProgressToRig(p.lightRig, sunProgress, isSunset);
      P.updateCuttingMatLightingTone(p.matBackdrop, isSunset);
      p.scene.background.setHex(bg);
      L.updateWorldLanternEmissives(p.worldSlot, lamp);
    }
  }

  function renderBoth() {
    for (const p of panes) p.renderer.render(p.scene, p.camera);
  }

  function pickSlipAtScreenPoint(side, x, y, slips) {
    const p = side === 'master' ? master : copy;
    let best = null;
    let bestD = 42;
    for (const s of slips) {
      if (s.found) continue;
      const pr = projectSlipToScreen(s, p.turntableRoot, p.camera, p.widthCss, p.heightCss);
      if (!pr.inFront) continue;
      const d = Math.hypot(pr.x - x, pr.y - y);
      if (d < bestD) {
        bestD = d;
        best = s;
      }
    }
    return best;
  }

  resizeBoth();
  return { master, copy, resizeBoth, mountWorlds, setLighting, renderBoth, pickSlipAtScreenPoint };
}
