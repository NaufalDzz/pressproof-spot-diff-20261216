// Exact coordinate mapping between logical plate space (600x520) and transformed Proof space.

export const PLATE_W = 600;
export const PLATE_H = 520;
export const STAGE_SCALE = 2;

export function logicalToProof(x, y, transform) {
  if (transform === 'mirror') return { x: PLATE_W - x, y };
  if (transform === 'inverted') return { x: PLATE_W - x, y: PLATE_H - y };
  return { x, y };
}

export function proofToLogical(px, py, transform) {
  return logicalToProof(px, py, transform);
}

export function applyProofTransform(ctx, transform, width = PLATE_W, height = PLATE_H) {
  if (transform === 'mirror') {
    ctx.translate(width, 0);
    ctx.scale(-1, 1);
  } else if (transform === 'inverted') {
    // Exact integer reflection avoids Math.PI floating-point subpixel drift.
    ctx.translate(width, height);
    ctx.scale(-1, -1);
  }
}

export function plaqueLabelForTransform(transform) {
  if (transform === 'mirror') return 'PRESS PROOF · MIRRORED';
  if (transform === 'inverted') return 'PRESS PROOF · INVERTED';
  return 'PRESS PROOF';
}
