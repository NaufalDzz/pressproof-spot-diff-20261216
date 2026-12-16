import { clamp, wrapDeg } from './seedRng.js';
import { computeEvidencePips } from '../rules/apprentices.js';
import { computeVerdictSummary, pointsForFind } from '../rules/scoringEngine.js';

function resetFields(model) {
  return {
    model,
    angleDeg: 35,
    targetAngleDeg: 35,
    sunPhase: model.tier.startSunPhase,
    remainingSec: model.tier.durationSec,
    pinSec: model.tier.pinIntervalSec,
    foundIds: new Set(),
    foundOrder: [],
    streak: 0,
    maxStreak: 0,
    score: 0,
    hintsLeft: 3,
    wrongTaps: 0,
    loupeActive: false,
    loupePos: null,
    fireflySlipId: null,
    fireflyTimer: 0,
    burst: null,
    wrongPuff: null,
    wobbleTimer: 0,
    accusedId: null,
    verdictOpen: false,
    duskBannerText: '',
  };
}

export function createSessionState(catalog) {
  const s = {
    ...resetFields(catalog.getByNumber(61)),
    codexOpen: false,
    galleryOpen: false,
    galleryTierFilter: 0,
    completedModels: new Set([1, 2, 13, 25, 37, 49]),
    caughtKinds: new Set(['CLOCK_HANDS', 'TURNED', 'RECOLORED', 'SMOKE_STEAM', 'PATTERN', 'BACK_HIDDEN']),
    shotMode: null,
    frozenClock: false,
  };

  function loadModel(num) {
    const m = catalog.getByNumber(num);
    Object.assign(s, resetFields(m));
    return m;
  }

  function recordFind(slip, isBack) {
    if (s.foundIds.has(slip.id)) return 0;
    s.foundIds.add(slip.id);
    s.foundOrder.push(slip);
    s.caughtKinds.add(slip.kind);
    s.streak += 1;
    s.maxStreak = Math.max(s.maxStreak, s.streak);
    const pts = pointsForFind(s.streak, isBack);
    s.score += pts;
    s.pinSec = Math.min(s.model.tier.pinIntervalSec, s.pinSec + 4);
    if (s.fireflySlipId === slip.id) {
      s.fireflySlipId = null;
      s.fireflyTimer = 0;
    }
    return pts;
  }

  function recordWrongTap(x, y, side) {
    s.wrongTaps += 1;
    s.streak = 0;
    s.remainingSec = Math.max(0, s.remainingSec - 5);
    s.wobbleTimer = 0.28;
    s.wrongPuff = { x, y, side, life: 1.1, text: '× -5s' };
  }

  function spinBy(delta) {
    s.targetAngleDeg = wrapDeg(s.targetAngleDeg + delta);
  }

  function accuse(id) {
    s.accusedId = id;
    s.verdictOpen = true;
    if (id === s.model.culpritId && s.foundIds.size === s.model.totalSlips) {
      s.completedModels.add(s.model.number);
    }
  }

  function tick(dt) {
    const d = ((s.targetAngleDeg - s.angleDeg + 540) % 360) - 180;
    s.angleDeg = Math.abs(d) > 0.15 ? wrapDeg(s.angleDeg + d * Math.min(1, dt * 11)) : s.targetAngleDeg;
    if (s.frozenClock || s.verdictOpen || s.codexOpen || s.galleryOpen) return;
    s.remainingSec = Math.max(0, s.remainingSec - dt);
    s.pinSec = s.pinSec - dt <= 0 ? s.model.tier.pinIntervalSec : s.pinSec - dt;
    if (s.model.tier.movingSun) {
      const p = 1 - s.remainingSec / s.model.tier.durationSec;
      s.sunPhase = clamp(s.model.tier.startSunPhase + p * 0.48, 0.15, 0.9);
    }
    if (s.fireflyTimer > 0) s.fireflyTimer = Math.max(0, s.fireflyTimer - dt);
    if (s.burst && (s.burst.life -= dt) <= 0) s.burst = null;
    if (s.wrongPuff && (s.wrongPuff.life -= dt) <= 0) s.wrongPuff = null;
    if (s.wobbleTimer > 0) s.wobbleTimer = Math.max(0, s.wobbleTimer - dt);
  }

  return {
    state: s,
    loadModel,
    recordFind,
    recordWrongTap,
    spinBy,
    accuse,
    tick,
    getEvidencePips: () => computeEvidencePips(s.model.slips, s.foundIds),
    getVerdictSummary: () => computeVerdictSummary({
      foundCount: s.foundIds.size,
      totalSlips: s.model.totalSlips,
      maxStreak: Math.max(1, s.maxStreak),
      remainingSec: s.remainingSec,
      wrongTaps: s.wrongTaps,
      accusedCorrect: s.accusedId === s.model.culpritId,
    }),
  };
}
