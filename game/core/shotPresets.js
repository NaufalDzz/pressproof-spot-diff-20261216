import { renderGallerySnapshots } from '../stage/galleryRenderer.js';

export function applyShotPreset({ shot, session, stage, loadAndMount, onGalleryThumbs, updateModals }) {
  const { state } = session;
  state.shotMode = shot;
  state.frozenClock = true;

  if (shot === 'cover') {
    loadAndMount(61);
    Object.assign(state, { angleDeg: 35, targetAngleDeg: 35, sunPhase: 0.24, remainingSec: 102 });
    const probe = stage.renderFrame({ angleDeg: 35, sunPhase: 0.24, animTimeSec: 1.4 });
    const byKey = (k) => state.model.slips.find((s) => s.propKey === k);
    const chosen = ['belfry', 'cottage_sw', 'linden_sw', 'flower_cart'].map(byKey).filter(Boolean);
    for (const s of chosen) session.recordFind(s, false);
    Object.assign(state, { streak: 3, score: 1240, hintsLeft: 2, pinSec: 14 });
    const hintTarget = byKey('fountain')
      || state.model.slips.find((s) => !state.foundIds.has(s.id) && !probe.copyVis.states.get(s.id)?.roundBack);
    if (hintTarget) {
      state.fireflySlipId = hintTarget.id;
      state.fireflyTimer = 6.5;
    }
    state.burst = {
      x: stage.getSize().width - 114,
      y: 74,
      life: 1.5,
      headline: '+450 ×3 STREAK',
      subline: chosen[chosen.length - 1]?.description || 'flower cart spun round',
    };
    return;
  }

  if (shot === 'backside') {
    loadAndMount(109);
    Object.assign(state, {
      angleDeg: 215,
      targetAngleDeg: 215,
      sunPhase: 0.78,
      remainingSec: 94,
      duskBannerText: '↻ TURNED 215° — BACK-SIDE REVEALED!',
    });
    const probe = stage.renderFrame({ angleDeg: 215, sunPhase: 0.78, animTimeSec: 1.4 });
    const vis = probe.copyVis.states;
    const frontAt215 = state.model.slips.filter((s) => !vis.get(s.id)?.roundBack);
    const hiddenAt215 = state.model.slips.filter((s) => vis.get(s.id)?.roundBack);
    const loupeTarget = frontAt215.find((s) => s.propKey === 'rear_stall' || s.propKey === 'rear_arch')
      || frontAt215.find((s) => s.backSide)
      || frontAt215[0];
    const lv = loupeTarget ? vis.get(loupeTarget.id) : null;
    const clearFront = frontAt215.filter((s) => {
      if (s === loupeTarget) return false;
      const sv = vis.get(s.id);
      return !lv || Math.hypot(sv.x - lv.x, sv.y - lv.y) > 108;
    });
    const chosenBack = [...hiddenAt215.slice(0, 3), ...clearFront.slice(0, 3)];
    for (const s of chosenBack) session.recordFind(s, s.backSide);
    Object.assign(state, { streak: 2, score: 1860, pinSec: 11 });
    if (lv) {
      state.loupeActive = true;
      state.loupePos = { x: lv.x, y: lv.y };
    }
    state.wrongPuff = { x: 96, y: 156, side: 'copy', life: 0.95, text: '× -5s' };
    return;
  }

  if (shot === 'verdict') {
    loadAndMount(61);
    for (const slip of state.model.slips) session.recordFind(slip, slip.backSide);
    Object.assign(state, { maxStreak: 5, remainingSec: 62, wrongTaps: 0 });
    session.accuse('spin');
    updateModals();
    return;
  }

  if (shot === 'gallery') {
    loadAndMount(61);
    onGalleryThumbs(renderGallerySnapshots(stage.textures));
    state.galleryOpen = true;
    updateModals();
  }
}
