export const ENCORE_THRESHOLD_FINDS = 10;
export const ENCORE_WAGER_MULTIPLIER = 1.2;

export function createEncoreStakesState() {
  return { encoreArmed: true, encoreActiveOnCurrentModel: false, afterTenFindsPhase: false, urgentClockSeconds: 30 };
}

export function evaluateAfterTenFindsState(f, n, rem, st) {
  st.afterTenFindsPhase = f >= Math.min(ENCORE_THRESHOLD_FINDS, n - 2) && f < n;
  const left = Math.max(0, n - f);
  const rush = rem <= st.urgentClockSeconds;
  const bannerMessage = st.afterTenFindsPhase
    ? (left === 1 ? 'FINAL SLIP! SEAL FOR +350 FINISHER BONUS' : `LATE HUNT (${f}/${n}) — FINAL SLIPS PAY +50% STREAK`)
    : rush ? 'SUNLIGHT FADING — HARBOR LANTERNS IGNITING!' : null;
  return { enteredLateHunt: st.afterTenFindsPhase, isFinalClockRush: rush, lateHuntMultiplier: st.afterTenFindsPhase ? 1.5 : 1, bannerMessage };
}

export function computeEncoreWagerBonus(base, st, misses) {
  return st.encoreActiveOnCurrentModel && misses <= 2 ? Math.round(base * 0.2) : 0;
}

export function carryEncoreIntoNextModel(st) {
  st.encoreActiveOnCurrentModel = Boolean(st.encoreArmed);
  st.afterTenFindsPhase = false;
}
