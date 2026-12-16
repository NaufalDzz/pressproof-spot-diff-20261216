// PRESSPROOF application entrypoint: coordinates hunt state, feel systems, UI views, loop, and shot presets.

import * as Hunt from './huntState.js';
import * as Sound from './audioChimes.js';
import { FOLIO_PLATES, TOTAL_VERIFIED_SLIPS } from './plateCatalog.js';
import { findSlipAtPoint, isNearAlreadyMarked } from '../rules/hitTest.js';
import { auditPlatePixelFairness } from '../rules/fairnessCheck.js';
import { createInkRoller, pushBackInkRoller, resetInkRoller, stepInkRoller } from '../feel/inkRollerFuse.js';
import { createToastQueue, pushFindToast } from '../feel/waxMarkRings.js';
import { clearLanternIfFound, createLanternHint, triggerLanternHint } from '../feel/lanternHint.js';
import { createBlinkState, triggerRegisterBlink } from '../feel/blinkProof.js';
import { createSmudgeList, pushWrongSmudge } from '../feel/wrongTapSmudge.js';
import { createBurstSystem, spawnSealBurst } from '../feel/celebrationBurst.js';
import { bakePlateBuffers, createTwinStage, renderTwinStageFrame } from '../ui/twinStage.js';
import { createProofHeader, syncProofHeader } from '../ui/proofHeader.js';
import { $, createProofLog, syncProofLog } from '../ui/proofLog.js';
import { createImpTray, syncImpTray } from '../ui/impTray.js';
import { createCodexView } from '../ui/codexView.js';
import { createGalleryWall } from '../ui/galleryWall.js';
import { createVerdictSheet } from '../ui/verdictSheet.js';
import { bindInputControls } from '../ui/inputControls.js';

const mCanvas = $('canvas-master');
const pCanvas = $('canvas-proof');
const state = Hunt.createHuntState();
const stage = createTwinStage(mCanvas, pCanvas);
const headerUi = createProofHeader();
const logUi = createProofLog();
const feel = {
  roller: createInkRoller(), toasts: createToastQueue(), lantern: createLanternHint(),
  blink: createBlinkState(), smudges: createSmudgeList(), bursts: createBurstSystem(),
  masterBufferRef: stage.masterBuffer,
};

const syncChrome = () => {
  syncProofHeader(headerUi, state);
  syncProofLog(logUi, state);
  syncImpTray(impTrayUi, state);
};

const closeOverlays = () => {
  state.overlay = null;
  codexUi.hide();
  galleryUi.hide();
  verdictUi.hide();
};

function openPlate(num) {
  Hunt.loadPlate(state, num);
  resetInkRoller(feel.roller, state.plate.room);
  feel.toasts.length = feel.smudges.length = feel.bursts.length = 0;
  feel.lantern.active = state.loupeActive = false;
  closeOverlays();
  bakePlateBuffers(stage, state);
  syncChrome();
}

function showOverlay(name, view) {
  if (state.overlay === name) return closeOverlays();
  closeOverlays();
  state.overlay = name;
  view.show(state);
}

const showVerdict = () => {
  state.overlay = 'verdict';
  verdictUi.show(state);
};

function runAccuse(impId, refreshVerdict = false) {
  const res = Hunt.accuseImp(state, impId);
  if (res.alreadyAccused) return;
  if (res.correct) Sound.playSealChime(4);
  else Sound.playWrongSmudgeSound();
  if (refreshVerdict) verdictUi.show(state);
  syncChrome();
}

function handleClick(side, x, y) {
  if (state.completed || state.overlay) return;
  const { slip, logical } = findSlipAtPoint(state.slips, side, x, y, state.plate.room.transform);
  if (slip) {
    const pts = Hunt.sealSlip(state, slip);
    Sound.playSealChime(state.streak);
    clearLanternIfFound(feel.lantern, slip.id);
    pushBackInkRoller(feel.roller, 6);
    spawnSealBurst(feel.bursts, slip.x, slip.y, 20);
    pushFindToast(feel.toasts, {
      x: slip.x, y: slip.y, points: pts, streak: Math.max(1, state.streak - 1),
      kindLabel: slip.kindLabel, description: slip.logText, clockTime: state.clockTime,
    });
    if (state.completed) {
      Sound.playPlateSealedFanfare();
      showVerdict();
    }
    return syncChrome();
  }
  if (isNearAlreadyMarked(state.slips, logical.x, logical.y)) return;
  Hunt.applyWrongTapPenalty(state);
  Sound.playWrongSmudgeSound();
  pushWrongSmudge(feel.smudges, side, x, y, state.clockTime);
  const el = $(side === 'master' ? 'master-frame' : 'proof-frame');
  el.classList.remove('shake-error');
  void el.offsetWidth;
  el.classList.add('shake-error');
  if (state.timeLeft <= 0) {
    Hunt.finishPlate(state);
    showVerdict();
  }
  syncChrome();
}

const impTrayUi = createImpTray((id) => !state.completed && !state.overlay && runAccuse(id));
const codexUi = createCodexView(closeOverlays);
const galleryUi = createGalleryWall(openPlate, closeOverlays);
const verdictUi = createVerdictSheet({
  onReplay: () => openPlate(state.plateNumber),
  onGallery: () => showOverlay('gallery', galleryUi),
  onNextPlate: () => openPlate(Hunt.nextPlateNumber(state)),
  onAccuse: (id) => runAccuse(id, true),
});

bindInputControls(mCanvas, pCanvas, {
  onPlateClick: handleClick,
  onPlateHover: (side, x, y, visible) => { state.loupePos = { side, x, y, visible }; },
  onLantern: () => {
    if (!state.completed && !state.overlay && state.lanternCharges > 0 && triggerLanternHint(feel.lantern, state.slips, state.clockTime)) {
      state.lanternCharges -= 1;
      Sound.playLanternChime();
      syncChrome();
    }
  },
  onToggleLoupe: () => {
    if (state.overlay) return;
    state.loupeActive = !state.loupeActive;
    if (state.loupeActive && !state.loupePos.visible) state.loupePos = { side: 'proof', x: 300, y: 240, visible: true };
    syncChrome();
  },
  onRegisterBlink: () => !state.completed && !state.overlay && triggerRegisterBlink(feel.blink, state.clockTime) && Sound.playLanternChime(),
  onToggleCodex: () => showOverlay('codex', codexUi),
  onToggleGallery: () => showOverlay('gallery', galleryUi),
  onToggleMute: () => {
    Sound.toggleAudioMute();
    syncProofHeader(headerUi, state);
  },
  onReplayPlate: () => openPlate(state.plateNumber),
  onNextPlate: () => openPlate(Hunt.nextPlateNumber(state)),
  onCloseOverlays: closeOverlays,
});

function configureShotMode(shot) {
  const byId = (id) => state.slips.find((s) => s.anchorId === id);
  const sealList = (list) => {
    list.forEach((s, i) => Object.assign(s, { status: 'found', foundOrder: i + 1, foundAt: 2 + i * 1.5 }));
    state.foundOrderSeq = list.length;
  };
  if (shot === 'cover') {
    openPlate(67);
    Object.assign(state, { paused: true, clockTime: 12, timeLeft: 104, streak: 3, score: 1240 });
    sealList(['vane-spire', 'awning-bakery', 'cat-pier', 'clock-gable'].map(byId).filter(Boolean));
    const beacon = byId('beacon');
    if (beacon) Object.assign(beacon, { status: 'dried', foundAt: 9.5 });
    Object.assign(feel.roller, { active: true, sweeping: true, x: 484, prevX: 490, countdown: 14 });
    const hint = byId('dory-east') || state.slips.find((s) => s.status === 'hidden');
    if (hint) Object.assign(feel.lantern, { active: true, slipId: hint.id, x: hint.x + 2, y: hint.y - 2, radius: 52, startedAt: 11.4, duration: 20 });
    const feat = byId('awning-bakery');
    if (feat) pushFindToast(feel.toasts, { x: 296, y: 106, points: 360, streak: 3, kindLabel: feat.kindLabel, description: feat.logText, clockTime: 11.7 });
    syncChrome();
  } else if (shot === 'glasshouse') {
    openPlate(88);
    Object.assign(state, { paused: true, clockTime: 12, timeLeft: 22, streak: 4, score: 1680, wrongTaps: 1 });
    const transom = byId('transom-year') || state.slips[0];
    const rest = state.slips.filter((s) => s !== transom);
    sealList([...rest.filter((s) => s.impId === state.culpritId).slice(0, 4), ...rest.filter((s) => s.impId !== state.culpritId)].slice(0, 5));
    state.loupeActive = true;
    state.loupePos = { side: 'proof', x: transom.x, y: transom.y, visible: true };
    pushWrongSmudge(feel.smudges, 'proof', 442, 306, 11.75);
    syncChrome();
  } else if (shot === 'codex' || shot === 'gallery') {
    openPlate(67);
    state.paused = true;
    showOverlay(shot, shot === 'codex' ? codexUi : galleryUi);
  }
}

window.__PRESSPROOF_AUDIT__ = {
  totalPlates: FOLIO_PLATES.length,
  totalSlips: TOTAL_VERIFIED_SLIPS,
  auditPlate(n) {
    openPlate(n);
    state.paused = true;
    return {
      plateNumber: n, worldId: state.plate.worldId, room: state.plate.room.name,
      transform: state.plate.room.transform, slipCount: state.slips.length,
      slips: state.slips.map((s) => ({ x: s.x, y: s.y })),
      ...auditPlatePixelFairness(stage.masterBuffer, stage.proofBuffer, state.slips, state.plate.room.transform),
    };
  },
};

const shotParam = new URLSearchParams(window.location.search).get('shot');
if (shotParam) configureShotMode(shotParam);
else openPlate(1);

let lastTs = performance.now();
function tick(now) {
  const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
  lastTs = now;
  if (!state.paused && !state.completed && !state.overlay) {
    state.clockTime += dt;
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    stepInkRoller(feel.roller, dt, state.slips, state.plate.room.transform, (slip) => {
      if (Hunt.drySlipByRoller(state, slip)) {
        Sound.playRollerDrySound();
        clearLanternIfFound(feel.lantern, slip.id);
        syncChrome();
        if (state.completed) showVerdict();
      }
    });
    if (state.timeLeft <= 0) {
      Hunt.finishPlate(state);
      showVerdict();
    }
    syncProofHeader(headerUi, state);
  }
  renderTwinStageFrame(stage, state, feel, dt);
  requestAnimationFrame(tick);
}

renderTwinStageFrame(stage, state, feel, 0);
requestAnimationFrame(tick);
