// Central runtime state for active plate proofreading, 144-plate progression, and tools.

import { FOLIO_PLATES, getPlateByNumber } from './plateCatalog.js';
import { planPlateSlips } from '../rules/planSlips.js';
import { getWorldById } from '../scenes/sceneRegistry.js';
import { computeImpTells } from '../rules/impDeduction.js';
import { computePlateRank, scoreForFind, scoreForImpVerdict } from '../rules/streakScoring.js';

export function createHuntState() {
  return loadPlate({
    loupePos: { side: 'proof', x: 300, y: 260, visible: false },
    sealedPlates: new Set([1, 2, 3, 4, 5, 6, 7, 19, 20, 21, 37, 38, 55, 56, 66]),
    codexCounts: {},
    lastVerdict: { plateNumber: 66, title: 'Twilight Floating Night Market', culpritId: 'wren', foundCount: 10, totalSlips: 10, score: 1840, rank: 'S' },
    clockTime: 0,
  }, 1);
}

export function loadPlate(state, num) {
  const plate = getPlateByNumber(num);
  const world = getWorldById(plate.worldId);
  const { culpritId, slips } = planPlateSlips(plate, world);
  return Object.assign(state, {
    plateNumber: plate.number, plate, world, slips, culpritId,
    foundOrderSeq: 0, score: 0, streak: 1, bestStreak: 1, wrongTaps: 0,
    timeLimit: plate.room.timeLimit, timeLeft: plate.room.timeLimit,
    paused: false, completed: false, accusedImpId: null, accuseCorrect: false,
    lanternCharges: 3, loupeActive: false, overlay: null,
  });
}

const byStatus = (st, s) => st.slips.filter((x) => x.status === s).length;
export const countHiddenSlips = (st) => byStatus(st, 'hidden');
export const countSealedSlips = (st) => byStatus(st, 'found');
export const countDriedSlips = (st) => byStatus(st, 'dried');

export function sealSlip(state, slip) {
  if (!slip || slip.status !== 'hidden') return 0;
  Object.assign(slip, { status: 'found', foundOrder: ++state.foundOrderSeq, foundAt: state.clockTime });
  const gained = scoreForFind(state.streak, state.timeLeft, state.plate.roomIndex);
  state.score += gained;
  state.streak = Math.min(5, state.streak + 1);
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.codexCounts[slip.kind] = (state.codexCounts[slip.kind] || 0) + 1;
  if (countHiddenSlips(state) === 0) finishPlate(state);
  return gained;
}

export function drySlipByRoller(state, slip) {
  if (!slip || slip.status !== 'hidden') return false;
  Object.assign(slip, { status: 'dried', foundAt: state.clockTime });
  state.streak = 1;
  if (countHiddenSlips(state) === 0) finishPlate(state);
  return true;
}

export function applyWrongTapPenalty(state) {
  state.wrongTaps += 1;
  state.streak = 1;
  state.timeLeft = Math.max(0, state.timeLeft - 5);
}

export function accuseImp(state, impId) {
  if (state.accusedImpId) return { alreadyAccused: true };
  state.accusedImpId = impId;
  const tells = computeImpTells(state.slips);
  const correct = impId === state.culpritId;
  state.accuseCorrect = correct;
  const delta = scoreForImpVerdict(correct, tells[impId] || 0);
  state.score = Math.max(0, state.score + delta);
  if (state.completed && state.lastVerdict) {
    state.lastVerdict.score = state.score;
    state.lastVerdict.rank = computePlateRank(countSealedSlips(state), state.slips.length, countDriedSlips(state), state.wrongTaps, correct);
  }
  return { alreadyAccused: false, correct, delta };
}

export function finishPlate(state) {
  if (state.completed) return;
  state.completed = true;
  const foundCount = countSealedSlips(state);
  const driedCount = countDriedSlips(state);
  const rank = computePlateRank(foundCount, state.slips.length, driedCount, state.wrongTaps, state.accuseCorrect || !state.accusedImpId);
  state.sealedPlates.add(state.plateNumber);
  state.lastVerdict = {
    plateNumber: state.plateNumber, title: state.plate.title, culpritId: state.culpritId,
    foundCount, totalSlips: state.slips.length, driedCount, score: state.score, rank,
  };
}

export const nextPlateNumber = (state) => (state.plateNumber >= FOLIO_PLATES.length ? 1 : state.plateNumber + 1);
