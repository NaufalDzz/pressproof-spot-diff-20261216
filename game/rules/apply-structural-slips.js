import * as THREE from '../vendor/three.module.min.js';

export function applyStructuralSlipToNode(slip, master, copy) {
  if (!copy) return false;
  const p = slip.params || {};
  switch (slip.kind) {
    case 'omitted':
      copy.visible = false;
      return true;
    case 'added':
      if (master) master.visible = false;
      copy.visible = true;
      return true;
    case 'turned':
      copy.rotation.y += p.turnRad ?? Math.PI * 0.85;
      return true;
    case 'tilted':
      copy.rotation.z += p.tiltRad ?? 0.42;
      return true;
    case 'slid':
      copy.position.x += p.dx ?? 0.65;
      copy.position.z += p.dz ?? 0.32;
      return true;
    case 'mirrored':
      copy.scale.x *= -1;
      recolorPrimaryMeshes(copy, p.tintHex ?? 0x1e9b64);
      return true;
    case 'scaled':
      copy.scale.multiplyScalar(p.scale ?? 1.42);
      return true;
    case 'stretched':
      copy.scale.y *= p.stretchY ?? 1.52;
      return true;
    case 'lifted':
      copy.position.y += p.dy ?? 0.65;
      return true;
    case 'shutters-shut':
      applyShuttersState(copy, p.shutterHex || 0xc43129);
      return true;
    default:
      return false;
  }
}

function applyShuttersState(node, hex) {
  let hit = false;
  node.traverse((c) => {
    if (!c.isMesh || !c.userData?.shutterSide) return;
    hit = true;
    c.position.x -= c.userData.shutterSide * 0.21;
    c.material = c.material.clone();
    c.material.color.setHex(hex);
  });
  if (!hit) {
    node.rotation.y += Math.PI * 0.5;
    recolorPrimaryMeshes(node, hex);
  }
}

export function recolorPrimaryMeshes(node, hex) {
  const col = new THREE.Color(hex);
  let painted = false;
  node.traverse((c) => {
    if (!c.isMesh || !c.userData?.paintable) return;
    c.material = c.material.clone();
    c.material.color.copy(col);
    painted = true;
  });
  if (!painted) {
    node.traverse((c) => {
      if (!c.isMesh || !c.material?.color) return;
      c.material = c.material.clone();
      c.material.color.copy(col);
    });
  }
}
