import { createTurntableMotion } from '../rules/both-models-turn-together.js';
import { createEncoreStakesState } from '../rules/after-ten-finds-encore-stakes.js';
import { createFireflyHintState } from '../feel/firefly-hint-narrows-search.js';
import { createOpticalLoupeState } from '../feel/optical-loupe-inspection.js';
import { createWrongClickState } from '../feel/wrong-click-penalty-feedback.js';
import { createCelebrationState } from '../feel/satisfying-find-celebration.js';
import { HERO_MODEL_NUMBER, resolveModelDescriptor } from '../worlds/world-catalog-registry.js';

export function createInitialSessionState() {
  const d = resolveModelDescriptor(HERO_MODEL_NUMBER);
  return {
    modelNumber: HERO_MODEL_NUMBER, modelDesc: d, tier: d.tier,
    motion: createTurntableMotion(35), yawDegrees: 35, sunProgress: 0.26, isSunsetMode: false,
    remainingSeconds: 140, totalDurationSeconds: 140, paused: false, completed: false,
    slips: [], foundCounter: 0, hidingRoundBack: 4, visibleUnfound: 4,
    score: 0, streak: 0, maxStreak: 0, wrongClicks: 0, hintsLeft: 3,
    guiltyApprentice: null, accusedApprenticeId: null, suspectLineup: [], forcedClearedSuspects: null,
    encoreStakes: createEncoreStakesState(), encoreStatus: null,
    fireflyHint: createFireflyHintState(), loupe: createOpticalLoupeState(),
    wrongClickFx: createWrongClickState(), celebrationFx: createCelebrationState(),
    masterOccluders: [], discoveredKinds: new Set(), gallerySelectedTierId: 3, isPresetShowcase: false,
  };
}
