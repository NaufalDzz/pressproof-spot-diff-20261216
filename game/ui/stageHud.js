import { drawCelebrationBurst } from '../feel/celebrationBurst.js';
import { drawFireflyHint } from '../feel/fireflyHintBeam.js';
import { drawOpticalLoupe } from '../feel/opticalLoupeLens.js';
import { drawWaxRings } from '../feel/waxRingOverlay.js';
import { drawWrongClickPuff } from '../feel/wrongClickPuff.js';

export function getWorkshopElements() {
  const ids = {
    header: 'top-header', duskBanner: 'dusk-banner', masterPane: 'master-pane',
    copyPane: 'copy-pane', copyBadge: 'copy-badge', roundBackPill: 'round-back-pill',
    masterGl: 'master-gl', copyGl: 'copy-gl', masterFx: 'master-fx', copyFx: 'copy-fx',
    sundial: 'sundial-column', findStrip: 'find-strip', tray: 'apprentice-tray',
    verdict: 'verdict-sheet', codex: 'codex-modal', gallery: 'gallery-modal',
  };
  return Object.fromEntries(Object.entries(ids).map(([k, id]) => [k, document.getElementById(id)]));
}

export function syncFxCanvases(masterFx, copyFx, width, height) {
  const dpr = Math.min(window.devicePixelRatio || 2, 2);
  for (const fx of [masterFx, copyFx]) {
    fx.width = Math.floor(width * dpr);
    fx.height = Math.floor(height * dpr);
    fx.style.width = `${width}px`;
    fx.style.height = `${height}px`;
  }
}

export function renderStageOverlays(els, s, frame, t) {
  const dpr = Math.min(window.devicePixelRatio || 2, 2);
  const mirCopy = Boolean(s.model.tier.mirrored);
  const pairs = [
    { fx: els.masterFx, gl: els.masterGl, vis: frame.masterVis.states, side: 'master', mir: false },
    { fx: els.copyFx, gl: els.copyGl, vis: frame.copyVis.states, side: 'copy', mir: mirCopy },
  ];

  for (const p of pairs) {
    const c = p.fx.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, frame.viewWidth, frame.viewHeight);
    drawWaxRings(c, s.foundOrder, p.vis);
    if (s.fireflySlipId && s.fireflyTimer > 0) drawFireflyHint(c, s.fireflySlipId, p.vis, t, p.side === 'copy');
    if (p.side === 'copy' && s.burst) drawCelebrationBurst(c, s.burst, frame.viewWidth);
    if (s.wrongPuff) drawWrongClickPuff(c, s.wrongPuff, p.side);
    if (s.loupeActive && s.loupePos) {
      drawOpticalLoupe(c, p.gl, s.loupePos, frame.viewWidth, frame.viewHeight, p.mir, p.side === 'copy' ? '2.5× LOUPE' : 'MASTER 2.5×');
    }
  }
}

export function updateStageBadges(els, state, frame) {
  const { backUnfound } = frame.copyVis.countRemaining(state.foundIds);
  const isBack = state.angleDeg > 135 && state.angleDeg < 300;
  els.roundBackPill.textContent = backUnfound > 0
    ? `${backUnfound} ${isBack ? 'ROUND THE FRONT' : 'ROUND THE BACK'} · SPIN [Q]/[E]`
    : 'ALL SIDES CLEAR · SPIN [Q]/[E]';
  els.roundBackPill.classList.toggle('all-clear', backUnfound === 0);
  els.duskBanner.textContent = state.duskBannerText;
  els.duskBanner.classList.toggle('hidden', !state.duskBannerText);
}
