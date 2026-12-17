import * as THREE from '../vendor/three.module.min.js';
import { createClockFaceTexture, createRoofTileTexture, createStripedAwningTexture } from '../turntable/hand-painted-surface-textures.js';
import { recolorPrimaryMeshes } from './apply-structural-slips.js';

const ALT = [0x1c69c9, 0x209464, 0xec9e15, 0xa1288f, 0xd93228, 0x14a4b8];

function pickContrastHex(node) {
  let cur = null;
  node.traverse((c) => {
    if (!cur && c.isMesh && (c.userData?.paintable || c.material?.color)) cur = c.material.color;
  });
  if (!cur) return ALT[0];
  let best = ALT[0];
  let bestD = -1;
  for (const hex of ALT) {
    const col = new THREE.Color(hex);
    const d = Math.hypot(col.r - cur.r, col.g - cur.g, col.b - cur.b);
    if (d > bestD) {
      bestD = d;
      best = hex;
    }
  }
  return best;
}

export function applySurfaceSlipToNode(slip, masterNode, copyNode) {
  if (!copyNode) return false;
  const p = slip.params || {};
  const each = (fn) => copyNode.traverse((c) => c.isMesh && fn(c));
  const setTex = (pred, tex, w = false) => each((c) => {
    if (!pred(c.userData)) return;
    c.material = c.material.clone();
    c.material.map = tex;
    if (w) c.material.color.setHex(0xffffff);
    c.material.needsUpdate = true;
  });

  switch (slip.kind) {
    case 'recolored':
      recolorPrimaryMeshes(copyNode, p.tintHex ?? pickContrastHex(copyNode));
      if (p.secondaryTurnRad) copyNode.rotation.y += p.secondaryTurnRad;
      return true;
    case 'striped': {
      let cur = '';
      each((c) => {
        if (c.userData.awningHex) cur = c.userData.awningHex.toLowerCase();
      });
      const autoA = cur.startsWith('#1') || cur.startsWith('#2') ? '#eca315' : '#1c66c4';
      setTex((u) => u.isAwning || u.paintable, createStripedAwningTexture(p.stripeA || autoA, p.stripeB || '#fffaf0'), true);
      return true;
    }
    case 'clock-hands':
      setTex((u) => u.isClockFace, createClockFaceTexture(p.hour ?? 2, p.minute ?? 50, '#fff4cf', '#b82520'));
      return true;
    case 'pennant-wind':
      copyNode.rotation.y += Math.PI;
      recolorPrimaryMeshes(copyNode, p.tintHex ?? 0x1c69c9);
      return true;
    case 'lantern-lit':
      each((c) => {
        if (!c.userData.isLanternWindow && !c.userData.paintable) return;
        c.material = c.material.clone();
        c.material.color.setHex(p.tintHex ?? 0x22d6eb);
        if (c.material.emissive) {
          c.material.emissive.setHex(p.emissiveHex ?? 0x16c2db);
          c.material.emissiveIntensity = 1.35;
        }
        c.scale.multiplyScalar(1.26);
      });
      return true;
    case 'smoke-stopped': {
      let hid = false;
      each((c) => {
        if (c.userData?.isSmokePuff) hid = !(c.visible = false);
      });
      if (!hid) copyNode.visible = false;
      return true;
    }
    case 'count-changed': {
      const items = [];
      each((c) => c.userData?.countable && items.push(c));
      if (items.length) items.slice(0, Math.max(1, Math.ceil(items.length / 2))).forEach((m) => Object.assign(m, { visible: false }));
      else if (copyNode.children.length > 1) copyNode.children[0].visible = false;
      return true;
    }
    case 'roof-swapped':
      setTex((u) => u.isRoof || u.paintable, createRoofTileTexture('#24768c', '#185364'), true);
      return true;
    case 'shadow-cast':
      copyNode.rotation.y += p.turnRad ?? Math.PI * 0.72;
      copyNode.scale.set(1.25, 1.36, 1.25);
      return true;
    case 'sign-inverted':
      copyNode.rotation.z += 0.28;
      recolorPrimaryMeshes(copyNode, p.tintHex ?? 0xd92f54);
      return true;
    default:
      return false;
  }
}
