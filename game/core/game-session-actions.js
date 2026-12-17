import { createSeededRng } from '../rules/seed-deterministic-models.js';
import * as T from '../rules/both-models-turn-together.js';
import { auditSlipVisibility } from '../rules/slips-hide-round-the-back.js';
import { planFairModelSlips } from '../rules/fair-but-not-obvious-slips.js';
import { applyStructuralSlipToNode } from '../rules/apply-structural-slips.js';
import { applySurfaceSlipToNode } from '../rules/apply-surface-slips.js';
import * as C from '../rules/culprit-deduction-engine.js';
import * as S from '../rules/streak-and-tier-scoring.js';
import * as E from '../rules/after-ten-finds-encore-stakes.js';
import { activateFireflyHint } from '../feel/firefly-hint-narrows-search.js';
import { triggerWrongClickFeedback } from '../feel/wrong-click-penalty-feedback.js';
import { triggerFindCelebration } from '../feel/satisfying-find-celebration.js';
import { captureSixBeforeAfterProofCards } from '../turntable/before-after-proof-snapshots.js';
import { resolveModelDescriptor } from '../worlds/world-catalog-registry.js';

function idsOf(n) {
  const out = new Set();
  if (n) n.traverse((c) => out.add(c.uuid));
  return out;
}

export function createSessionActions(s, st, audio, ui) {
  function syncVisibilityAndHud() {
    Object.assign(s, auditSlipVisibility(s.slips, st.master.turntableRoot, st.master.camera, s.masterOccluders));
    const found = s.slips.filter((x) => x.found);
    s.suspectLineup = C.evaluateSuspectLineup(found, s.guiltyApprentice.id, s.forcedClearedSuspects);
    s.encoreStatus = E.evaluateAfterTenFindsState(found.length, s.slips.length, s.remainingSeconds, s.encoreStakes);
    ui.refreshHud();
  }

  function loadModel(num, opts = {}) {
    const d = resolveModelDescriptor(num);
    Object.assign(s, {
      modelNumber: d.modelNumber, modelDesc: d, tier: d.tier,
      totalDurationSeconds: d.tier.durationSec, remainingSeconds: d.tier.durationSec,
      completed: false, paused: false, score: 0, streak: 0, maxStreak: 0, wrongClicks: 0,
      foundCounter: 0, hintsLeft: d.tier.hintCharges, accusedApprenticeId: null,
      forcedClearedSuspects: null, isSunsetMode: Boolean(d.tier.sunsetLanterns),
      sunProgress: d.tier.sunsetLanterns ? 0.84 : 0.28,
    });
    s.fireflyHint.active = s.loupe.enabled = false;
    s.wrongClickFx.puffs = [];
    s.celebrationFx.callout = null;

    const rng = createSeededRng(d.seed);
    s.guiltyApprentice = C.pickGuiltyApprentice(d.seed, d.useHeroBlueprint ? 'barnaby' : null);
    const mB = d.worldDef.buildWorld(d.seed);
    const cB = d.worldDef.buildWorld(d.seed);
    s.masterOccluders = mB.occluders;
    s.slips = planFairModelSlips(mB.targets, d.tier, rng, s.guiltyApprentice, d.useHeroBlueprint ? d.worldDef.heroBlueprint : null);

    for (const sl of s.slips) {
      sl.masterNode = mB.targets.find((t) => t.id === sl.targetId)?.node || null;
      sl.copyNode = cB.targets.find((t) => t.id === sl.targetId)?.node || null;
      sl.nodeIds = idsOf(sl.masterNode);
      if (!applyStructuralSlipToNode(sl, sl.masterNode, sl.copyNode)) applySurfaceSlipToNode(sl, sl.masterNode, sl.copyNode);
    }

    st.mountWorlds(mB.root, cB.root);
    s.motion.isMirroredBench = Boolean(d.tier.mirroredBench) && !opts.disableMirror;
    T.snapBothModelsToDegrees(s.motion, opts.initialDegrees ?? 35);
    s.yawDegrees = T.stepLockstepTurntables(s.motion, 0.016, st.master.turntableRoot, st.copy.turntableRoot);
    st.setLighting(s.sunProgress, s.isSunsetMode);
    st.renderBoth();
    ui.closeModals();
    syncVisibilityAndHud();
  }

  function completeCurrentModel(custom = null) {
    s.completed = s.paused = true;
    const sum = custom || S.computeCompletionSummary({
      foundCount: s.slips.filter((x) => x.found).length, totalSlips: s.slips.length, wrongClicks: s.wrongClicks,
      maxStreak: Math.max(1, s.maxStreak), remainingSeconds: s.remainingSeconds,
      culpritCorrect: !s.accusedApprenticeId || s.accusedApprenticeId === s.guiltyApprentice.id,
      tier: s.tier, basePoints: s.score, encoreBonus: E.computeEncoreWagerBonus(s.score, s.encoreStakes, s.wrongClicks),
    });
    if (!s.isPresetShowcase) audio.playVerdictFanfare();
    ui.openVerdict(sum, captureSixBeforeAfterProofCards(st, s.motion, s.slips));
  }

  function inspectStageClick(side, x, y, w, h) {
    if (s.completed || s.paused) return;
    const hit = st.pickSlipAtScreenPoint(side, x, y, s.slips);
    const now = performance.now();
    if (hit) {
      hit.found = true;
      hit.foundOrder = ++s.foundCounter;
      s.discoveredKinds.add(hit.kind);
      s.maxStreak = Math.max(s.maxStreak, ++s.streak);
      const pts = S.computeFindPoints(s.streak, s.tier, hit.hemisphere === 'back', s.encoreStatus?.lateHuntMultiplier || 1);
      s.score += pts;
      if (s.fireflyHint.slipId === hit.id) s.fireflyHint.active = false;
      triggerFindCelebration(s.celebrationFx, hit, pts, s.streak, now);
      audio.playFindChime(s.streak);
      syncVisibilityAndHud();
      if (s.slips.every((o) => o.found)) {
        if (s.accusedApprenticeId) completeCurrentModel();
        else ui.openAccuse(s.paused = true);
      }
      return;
    }
    s.streak = 0;
    s.wrongClicks += 1;
    s.remainingSeconds = Math.max(1, s.remainingSeconds - 5);
    triggerWrongClickFeedback(s.wrongClickFx, side, x / w, y / h, now);
    audio.playWrongClickThud();
    syncVisibilityAndHud();
  }

  return {
    loadModel, syncVisibilityAndHud, inspectStageClick, completeCurrentModel,
    rotateTurntablesBy: (d) => audio.playTurntableClick(T.rotateBothModelsBy(s.motion, d)),
    flipTurntables180: () => audio.playTurntableClick(T.flipBothModelsToBack(s.motion)),
    triggerFireflyHint() {
      if (s.hintsLeft > 0 && !s.completed && activateFireflyHint(s.fireflyHint, s.slips, performance.now())) {
        s.hintsLeft -= 1;
        audio.playFireflySparkle();
        ui.refreshHud();
      }
    },
    toggleOpticalLoupe: () => ui.refreshHud(s.loupe.enabled = !s.loupe.enabled),
    accuseSuspect(id) {
      s.accusedApprenticeId = id;
      if (s.slips.every((o) => o.found)) completeCurrentModel();
      else ui.refreshHud();
    },
    advanceToNextModel: () => loadModel(s.modelNumber >= 144 ? 1 : s.modelNumber + 1, E.carryEncoreIntoNextModel(s.encoreStakes)),
    reloadCurrentModel: () => loadModel(s.modelNumber),
    openGalleryModal: () => ui.openGallery(),
    openCodexModal: () => ui.openCodex(),
    closeAllModals: () => ui.closeModals(),
    toggleAudioMute: () => audio.toggleMute(),
  };
}
