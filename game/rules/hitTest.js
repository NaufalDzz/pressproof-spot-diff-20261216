// Pointer-to-plate mapping and forgiving slip hit-testing across Master and transformed Proof.

import { PLATE_H, PLATE_W, proofToLogical } from './mirrorCoords.js';

export function canvasEventToPlatePoint(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return { x: 0, y: 0 };
  return {
    x: Math.max(0, Math.min(PLATE_W, ((clientX - rect.left) / rect.width) * PLATE_W)),
    y: Math.max(0, Math.min(PLATE_H, ((clientY - rect.top) / rect.height) * PLATE_H)),
  };
}

export function findSlipAtPoint(slips, panelSide, panelX, panelY, transform) {
  const logical = panelSide === 'proof' ? proofToLogical(panelX, panelY, transform) : { x: panelX, y: panelY };
  let bestSlip = null;
  let bestDist = Infinity;
  for (const slip of slips) {
    if (slip.status !== 'hidden') continue;
    const dist = Math.hypot(logical.x - slip.x, logical.y - slip.y);
    if (dist <= slip.r + 7 && dist < bestDist) {
      bestDist = dist;
      bestSlip = slip;
    }
  }
  return { slip: bestSlip, logical };
}

export function isNearAlreadyMarked(slips, logicalX, logicalY) {
  return slips.some((s) => s.status !== 'hidden' && Math.hypot(logicalX - s.x, logicalY - s.y) <= s.r + 4);
}
