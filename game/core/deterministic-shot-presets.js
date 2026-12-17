import { HERO_MODEL_NUMBER } from '../worlds/world-catalog-registry.js';
import { snapBothModelsToDegrees, stepLockstepTurntables } from '../rules/both-models-turn-together.js';
import { projectSlipToScreen } from '../rules/slips-hide-round-the-back.js';
import { triggerFindCelebration } from '../feel/satisfying-find-celebration.js';
import { triggerWrongClickFeedback } from '../feel/wrong-click-penalty-feedback.js';

function mark(s, ids) {
  s.foundCounter = 0;
  for (const id of ids) {
    const sl = s.slips.find((x) => x.targetId === id);
    if (!sl) continue;
    sl.found = true;
    sl.foundOrder = ++s.foundCounter;
    s.discoveredKinds.add(sl.kind);
  }
}

export function applyDeterministicShotPreset(shot, s, st, act) {
  if (!shot) return false;
  s.isPresetShowcase = true;
  const now = performance.now();
  const base = ['belltower-clock', 'bakery-awning', 'flower-cart', 'pier-seagull'];
  act.loadModel(HERO_MODEL_NUMBER, { initialDegrees: shot === 'backside' ? 215 : 35, disableMirror: true });
  s.paused = true;

  if (shot === 'cover') {
    Object.assign(s, { remainingSeconds: 98, sunProgress: 0.34, isSunsetMode: false, score: 1450, streak: 3, maxStreak: 3, hintsLeft: 3, forcedClearedSuspects: ['pippa', 'oswin'] });
    mark(s, base);
    const h = s.slips.find((x) => x.targetId === 'fishmonger-awning');
    if (h) Object.assign(s.fireflyHint, { active: true, slipId: h.id, createdAt: now - 400, expiresAt: now + 999999, label: '✦ FIREFLY HINT' });
    const l = s.slips.find((x) => x.targetId === 'pier-seagull');
    if (l) triggerFindCelebration(s.celebrationFx, l, 450, 3, now, true);
    st.setLighting(s.sunProgress, false);
    act.syncVisibilityAndHud();
    return true;
  }

  if (shot === 'backside') {
    Object.assign(s, { remainingSeconds: 22, sunProgress: 0.86, isSunsetMode: true, score: 2640, streak: 4, maxStreak: 4, wrongClicks: 1, hintsLeft: 2, forcedClearedSuspects: ['pippa', 'oswin'] });
    mark(s, [...base, 'red-dory', 'back-bunting', 'back-lamp']);
    snapBothModelsToDegrees(s.motion, 215);
    s.yawDegrees = stepLockstepTurntables(s.motion, 0.016, st.master.turntableRoot, st.copy.turntableRoot);
    st.setLighting(s.sunProgress, true);
    st.renderBoth();
    const cr = s.slips.find((x) => x.targetId === 'back-crane');
    if (cr) {
      const p = projectSlipToScreen(cr, st.master.turntableRoot, st.master.camera, st.master.widthCss, st.master.heightCss);
      Object.assign(s.loupe, { enabled: true, normX: Math.max(0.24, Math.min(0.76, p.x / st.master.widthCss)), normY: Math.max(0.32, Math.min(0.74, p.y / st.master.heightCss)), radiusCss: 92, zoomFactor: 2.5, pinnedLabel: '2.5× LOUPE' });
    }
    triggerWrongClickFeedback(s.wrongClickFx, 'copy', 0.17, 0.74, now, true);
    act.syncVisibilityAndHud();
    return true;
  }

  if (shot === 'verdict') {
    Object.assign(s, { remainingSeconds: 54, wrongClicks: 0, streak: 6, maxStreak: 6, score: 3600, accusedApprenticeId: 'barnaby' });
    s.slips.forEach((sl, i) => {
      sl.found = true;
      sl.foundOrder = i + 1;
      s.discoveredKinds.add(sl.kind);
    });
    act.syncVisibilityAndHud();
    act.completeCurrentModel({ slipsPoints: 3600, cleanHandBonus: 750, streakSunBonus: 880, culpritBonus: 250, encoreBonus: 0, totalScore: 5480, rank: 'S', stars: 3, tierRoman: 'III' });
    return true;
  }

  if (shot === 'gallery') {
    s.gallerySelectedTierId = 3;
    act.openGalleryModal();
    return true;
  }
  return false;
}
