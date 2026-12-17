import { createInitialSessionState } from './game-session-state.js';
import { createSessionActions } from './game-session-actions.js';
import { applyDeterministicShotPreset } from './deterministic-shot-presets.js';
import { createTwinWebglStage } from '../turntable/twin-webgl-stage.js';
import { createWoodshopAudio } from '../feel/procedural-woodshop-audio.js';
import { stepLockstepTurntables } from '../rules/both-models-turn-together.js';
import { projectSlipToScreen } from '../rules/slips-hide-round-the-back.js';
import { drawFireflyHintHalo } from '../feel/firefly-hint-narrows-search.js';
import { drawOpticalLoupeLens } from '../feel/optical-loupe-inspection.js';
import { drawWrongClickPuffs } from '../feel/wrong-click-penalty-feedback.js';
import * as F from '../feel/satisfying-find-celebration.js';
import * as H from '../ui/craftsman-header-bar.js';
import { renderFoundAndHidingLog } from '../ui/found-and-hiding-log.js';
import { renderSuspectLineupPanel } from '../ui/suspect-lineup-portraits.js';
import * as V from '../ui/verdict-and-proof-sheet.js';
import { renderGuildGalleryModal } from '../ui/guild-gallery-modal.js';
import { renderSlipCodexModal } from '../ui/slip-codex-modal.js';
import { bindKeyboardAndPointerControls } from '../ui/keyboard-and-pointer-controls.js';
import { HERO_MODEL_NUMBER } from '../worlds/world-catalog-registry.js';

function drawFx(p, side, s, now) {
  const x = p.fxCtx;
  x.clearRect(0, 0, p.widthCss, p.heightCss);
  const fg = side === 'copy';
  for (const sl of s.slips) {
    if (!sl.found) continue;
    if (sl.hemisphere === 'back' && s.yawDegrees < 115 && s.yawDegrees > 0) continue;
    if (sl.hemisphere === 'front' && s.yawDegrees > 135 && s.yawDegrees < 285) continue;
    const pt = projectSlipToScreen(sl, p.turntableRoot, p.camera, p.widthCss, p.heightCss);
    if (pt.inFront) F.drawFoundWaxRing(x, pt.x, pt.y, sl.foundOrder, sl.foundOrder === s.foundCounter, now);
  }
  if (s.fireflyHint.active && now < s.fireflyHint.expiresAt) {
    const t = s.slips.find((o) => o.id === s.fireflyHint.slipId);
    if (t && !t.found) {
      const pt = projectSlipToScreen(t, p.turntableRoot, p.camera, p.widthCss, p.heightCss);
      if (pt.inFront) drawFireflyHintHalo(x, pt.x, pt.y, now, s.fireflyHint, fg);
    }
  }
  drawWrongClickPuffs(x, s.wrongClickFx, side, p.widthCss, p.heightCss, now);
  if (s.loupe.enabled) drawOpticalLoupeLens(x, p.glCanvas, p.widthCss, p.heightCss, s.loupe);
  F.drawCelebrationBurstAndCallout(x, s.celebrationFx, p.widthCss, now, fg);
}

function boot() {
  const s = createInitialSessionState();
  const $ = (id) => document.getElementById(id);
  const st = createTwinWebglStage($('master-gl'), $('master-fx'), $('copy-gl'), $('copy-fx'));
  const m = { v: $('verdict-sheet'), g: $('gallery-modal'), c: $('codex-modal') };
  let a = null;

  const ui = {
    refreshHud() {
      H.renderCraftsmanHeaderBar($('craftsman-header'), $('hook-ribbon'), s, { onHint: () => a.triggerFireflyHint() });
      H.updateStageCornerBadges(s);
      renderFoundAndHidingLog($('found-log-panel'), s);
      renderSuspectLineupPanel($('suspect-lineup-panel'), s, {
        onAccuse: (id) => a.accuseSuspect(id),
        onSpinStep: () => a.rotateTurntablesBy(45),
        onToggleLoupe: () => a.toggleOpticalLoupe(),
        onOpenCodex: () => a.openCodexModal(),
        onOpenGallery: () => a.openGalleryModal(),
      });
    },
    openAccuse: () => V.renderCulpritAccusationModal(m.v, s, (id) => a.accuseSuspect(id)),
    openVerdict: (sum, cards) => V.renderVerdictAndProofSheet(m.v, s, sum, cards, {
      onNextModel: () => a.advanceToNextModel(),
      onReplayModel: () => a.reloadCurrentModel(),
      onOpenGallery: () => a.openGalleryModal(),
    }),
    openGallery() {
      m.v.classList.add('hidden');
      m.c.classList.add('hidden');
      renderGuildGalleryModal(m.g, s, { onSelectModel: (n) => a.loadModel(n) });
    },
    openCodex: () => renderSlipCodexModal(m.c, s.discoveredKinds),
    closeModals: () => Object.values(m).forEach((el) => el.classList.add('hidden')),
  };

  a = createSessionActions(s, st, createWoodshopAudio(), ui);
  bindKeyboardAndPointerControls($('master-pane'), $('copy-pane'), s, a);
  window.addEventListener('resize', () => st.renderBoth(st.resizeBoth()));
  if (!applyDeterministicShotPreset(new URLSearchParams(location.search).get('shot'), s, st, a)) a.loadModel(HERO_MODEL_NUMBER);

  let prev = performance.now();
  let acc = 0;
  let lastY = s.yawDegrees;
  function frame(now) {
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    if (!s.paused && !s.completed) {
      s.remainingSeconds = Math.max(0, s.remainingSeconds - dt);
      if (s.tier.movingSun) {
        s.sunProgress = 0.22 + (1 - s.remainingSeconds / Math.max(1, s.totalDurationSeconds)) * 0.68;
        s.isSunsetMode = s.tier.sunsetLanterns || s.remainingSeconds <= 28;
        st.setLighting(s.sunProgress, s.isSunsetMode);
      }
      if ((acc += dt) >= 0.4) a.syncVisibilityAndHud(acc = 0);
    }
    const y = stepLockstepTurntables(s.motion, dt, st.master.turntableRoot, st.copy.turntableRoot);
    if (y !== lastY) a.syncVisibilityAndHud(lastY = s.yawDegrees = y);
    st.renderBoth();
    drawFx(st.master, 'master', s, now);
    drawFx(st.copy, 'copy', s, now);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  window.__SPINWRIGHT__ = { state: s, stage: st, actions: a };
  window.__SPINWRIGHT_READY__ = true;
}

boot();
