import * as THREE from '../vendor/three.module.min.js';

const vPos = new THREE.Vector3();
const vCam = new THREE.Vector3();
const vNorm = new THREE.Vector3();
const ray = new THREE.Raycaster();

export function computeSlipWorldAnchor(s, root) {
  root.updateMatrixWorld(true);
  if (s.anchor?.length === 3) return root.localToWorld(vPos.set(...s.anchor).clone());
  const t = s.masterNode || s.copyNode;
  if (t) return t.getWorldPosition(vPos).clone();
  return new THREE.Vector3(0, 0.6, 0);
}

export function isSlipFacingCamera(s, root, cam) {
  const pos = computeSlipWorldAnchor(s, root);
  vCam.subVectors(cam.position, pos).normalize();
  vNorm.set(...s.facing).normalize().applyQuaternion(root.quaternion).normalize();
  return vNorm.dot(vCam) > (s.hemisphere === 'back' ? 0.14 : -0.18);
}

export function isSlipOccludedByLandmark(s, root, cam, occ) {
  if (!occ?.length) return false;
  const dir = computeSlipWorldAnchor(s, root).sub(cam.position);
  const dist = dir.length();
  if (dist < 0.05) return false;
  ray.set(cam.position, dir.normalize());
  ray.far = dist - 0.35;
  return ray.intersectObjects(occ, true).some((h) => !s.nodeIds?.has(h.object.uuid));
}

export function auditSlipVisibility(slips, root, cam, occ) {
  let hidingRoundBack = 0;
  let visibleUnfound = 0;
  for (const s of slips) {
    if (s.found) {
      s.currentlyVisible = true;
      s.hiddenRoundBack = false;
      continue;
    }
    const facing = isSlipFacingCamera(s, root, cam);
    const hidden = !facing || (s.hemisphere === 'back' && isSlipOccludedByLandmark(s, root, cam, occ));
    s.currentlyVisible = !hidden;
    s.hiddenRoundBack = hidden;
    if (hidden) hidingRoundBack += 1;
    else visibleUnfound += 1;
  }
  return { hidingRoundBack, visibleUnfound };
}

export function projectSlipToScreen(s, root, cam, w, h) {
  const p = computeSlipWorldAnchor(s, root).project(cam);
  return { x: (p.x * 0.5 + 0.5) * w, y: (-p.y * 0.5 + 0.5) * h, inFront: p.z < 1 };
}
