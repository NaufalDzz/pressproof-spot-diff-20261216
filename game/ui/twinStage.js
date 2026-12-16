// 2x HiDPI (1200x1040) offscreen Master/Proof caching (exact upright-then-blit transforms) and live compositing.

import { applyProofTransform, PLATE_H, PLATE_W, plaqueLabelForTransform, STAGE_SCALE } from '../rules/mirrorCoords.js';
import { renderFullPlate } from '../scenes/sceneRegistry.js';
import { drawInkRollerOverlay } from '../feel/inkRollerFuse.js';
import { drawFindToasts, drawWaxMarkers } from '../feel/waxMarkRings.js';
import { drawLanternHalo } from '../feel/lanternHint.js';
import { drawBrassLoupe } from '../feel/brassLoupe.js';
import { drawRegisterBlinkOverlay } from '../feel/blinkProof.js';
import { drawUrgencyVignette, drawWrongSmudges } from '../feel/wrongTapSmudge.js';
import { stepAndDrawBursts } from '../feel/celebrationBurst.js';
import { $ } from './proofLog.js';

function makeOffscreen() {
  const c = document.createElement('canvas');
  c.width = PLATE_W * STAGE_SCALE;
  c.height = PLATE_H * STAGE_SCALE;
  return c;
}

export const createTwinStage = (mCanvas, pCanvas) => ({
  masterCtx: mCanvas.getContext('2d'),
  proofCtx: pCanvas.getContext('2d'),
  masterBuffer: makeOffscreen(),
  proofBuffer: makeOffscreen(),
  uprightProofBuffer: makeOffscreen(),
  proofPlaqueEl: $('proof-plaque'),
  rollerBannerEl: $('roller-banner'),
  rollerTextEl: $('roller-text'),
});

export function bakePlateBuffers(stage, state) {
  const { width: w, height: h } = stage.masterBuffer;
  const bake = (buf, slips) => {
    const c = buf.getContext('2d');
    c.clearRect(0, 0, w, h);
    renderFullPlate(c, state.world, state.plate, slips, STAGE_SCALE);
  };
  bake(stage.masterBuffer, null);
  bake(stage.uprightProofBuffer, state.slips);

  const pCtx = stage.proofBuffer.getContext('2d');
  pCtx.clearRect(0, 0, w, h);
  pCtx.save();
  applyProofTransform(pCtx, state.plate.room.transform, w, h);
  pCtx.drawImage(stage.uprightProofBuffer, 0, 0);
  pCtx.restore();
  if (stage.proofPlaqueEl) stage.proofPlaqueEl.textContent = plaqueLabelForTransform(state.plate.room.transform);
}

export function renderTwinStageFrame(stage, state, feel, dt) {
  const tr = state.plate.room.transform;
  if (stage.rollerBannerEl) {
    stage.rollerBannerEl.classList.toggle('hidden', !feel.roller.active);
    if (feel.roller.active) {
      const sec = Math.max(0, Math.ceil(feel.roller.sweeping ? feel.roller.cycleDuration - 2 : feel.roller.countdown));
      const mmss = `0:${sec < 10 ? '0' : ''}${sec}`;
      stage.rollerTextEl.textContent = `INK ROLLER ${feel.roller.sweeping ? 'PASSING' : 'ARMED'} · unfound slips dry permanent · ${feel.roller.sweeping ? 'next' : 'sweep'} in ${mmss}`;
    }
  }
  renderPanel(stage.masterCtx, stage.masterBuffer, 'master', state, feel, tr, dt, true);
  renderPanel(stage.proofCtx, stage.proofBuffer, 'proof', state, feel, tr, dt, false);
}

function renderPanel(ctx, buffer, side, state, feel, tr, dt, stepParticles) {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(buffer, 0, 0);
  ctx.scale(STAGE_SCALE, STAGE_SCALE);
  if (side === 'proof') {
    drawRegisterBlinkOverlay(ctx, feel.masterBufferRef, feel.blink, tr, state.clockTime);
    drawInkRollerOverlay(ctx, feel.roller);
  }
  drawLanternHalo(ctx, feel.lantern, side, tr, state.clockTime);
  drawWaxMarkers(ctx, state.slips, side, tr, state.clockTime);
  stepAndDrawBursts(ctx, feel.bursts, dt, side, tr, stepParticles);
  drawWrongSmudges(ctx, feel.smudges, side, state.clockTime);
  drawUrgencyVignette(ctx, state.timeLeft, state.clockTime);
  if (state.loupeActive && state.loupePos.visible) drawBrassLoupe(ctx, buffer, state.loupePos, side, tr);
  drawFindToasts(ctx, feel.toasts, side, tr, state.clockTime);
  ctx.restore();
}
