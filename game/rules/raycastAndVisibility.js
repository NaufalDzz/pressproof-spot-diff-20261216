import * as THREE from '../vendor/three.module.min.js';
import { mirrorCanvasX } from './mirrorTransform.js';

const raycaster = new THREE.Raycaster();
const tmpWorld = new THREE.Vector3();
const tmpProj = new THREE.Vector3();
const tmpCamDir = new THREE.Vector3();
const tmpOrigin = new THREE.Vector3();
const tmpDir = new THREE.Vector3();

export function projectSlipToScreen(slip, turntable, camera, width, height, mirrored, isCopy, propMap) {
  const parts = propMap?.get(slip.propKey)?.parts;
  const partObj =
    (slip.kind === 'FLAG_DIR' && parts?.flag) ||
    (slip.kind === 'CLOCK_HANDS' && parts?.clockRim) ||
    (slip.kind === 'SMOKE_STEAM' && parts?.smoke) ||
    null;
  if (partObj) {
    partObj.getWorldPosition(tmpWorld);
  } else {
    const off = isCopy && slip.copyOffset ? slip.copyOffset : [0, 0, 0];
    tmpWorld.set(slip.anchor[0] + off[0], slip.anchor[1] + off[1], slip.anchor[2] + off[2]);
    turntable.localToWorld(tmpWorld);
  }
  tmpProj.copy(tmpWorld).project(camera);
  return {
    x: mirrorCanvasX((tmpProj.x * 0.5 + 0.5) * width, width, mirrored),
    y: (-tmpProj.y * 0.5 + 0.5) * height,
    world: tmpWorld.clone(),
    depthZ: tmpWorld.z,
  };
}

export function evaluateSlipVisibility(slips, turntable, occluders, camera, width, height, mirrored, isCopy, propMap) {
  turntable.updateMatrixWorld(true);
  camera.updateMatrixWorld(true);
  camera.getWorldDirection(tmpCamDir);
  tmpDir.copy(tmpCamDir).normalize();

  const states = new Map();
  for (const slip of slips) {
    const p = projectSlipToScreen(slip, turntable, camera, width, height, mirrored, isCopy, propMap);
    tmpOrigin.copy(p.world).addScaledVector(tmpDir, -24);
    raycaster.set(tmpOrigin, tmpDir);
    const hits = occluders?.length ? raycaster.intersectObjects(occluders, true) : [];
    const occluded = hits.some((h) => h.distance < 23.15 && h.object.userData?.propKey !== slip.propKey);
    const roundBack = Boolean(occluded || p.depthZ < -1.85);
    states.set(slip.id, { id: slip.id, x: p.x, y: p.y, world: p.world, roundBack, occluded });
  }

  return {
    states,
    countRemaining(foundIds) {
      let frontUnfound = 0;
      let backUnfound = 0;
      for (const slip of slips) {
        if (foundIds.has(slip.id)) continue;
        if (states.get(slip.id)?.roundBack) backUnfound += 1;
        else frontUnfound += 1;
      }
      return { frontUnfound, backUnfound };
    },
  };
}

export function findClickedSlip(clickX, clickY, slips, visMap, foundIds, hitRadiusPx = 38) {
  let hit = null;
  let bestDist = hitRadiusPx;
  let blockedBackSlip = null;
  for (const slip of slips) {
    if (foundIds.has(slip.id)) continue;
    const vis = visMap.get(slip.id);
    if (!vis) continue;
    const dist = Math.hypot(clickX - vis.x, clickY - vis.y);
    if (dist > hitRadiusPx) continue;
    if (vis.roundBack) blockedBackSlip = slip;
    else if (dist < bestDist) {
      bestDist = dist;
      hit = slip;
    }
  }
  return { hit, blockedBackSlip };
}
