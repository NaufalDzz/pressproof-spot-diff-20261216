// Registration-plate blink: briefly flashes Master alignment over the Proof for 0.45s on cooldown.

import { applyProofTransform, PLATE_H, PLATE_W } from '../rules/mirrorCoords.js';

export function createBlinkState() {
  return {
    activeUntil: 0,
    cooldownUntil: 0,
  };
}

export function triggerRegisterBlink(blink, clockTime) {
  if (clockTime < blink.cooldownUntil) return false;
  blink.activeUntil = clockTime + 0.45;
  blink.cooldownUntil = clockTime + 4.0;
  return true;
}

export function drawRegisterBlinkOverlay(ctx, masterBuffer, blink, transform, clockTime) {
  if (clockTime >= blink.activeUntil) return;
  const remaining = (blink.activeUntil - clockTime) / 0.45;
  const alpha = Math.sin(remaining * Math.PI) * 0.46;
  if (alpha <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = alpha;
  applyProofTransform(ctx, transform, PLATE_W, PLATE_H);
  ctx.drawImage(masterBuffer, 0, 0, PLATE_W, PLATE_H);
  ctx.restore();
}
