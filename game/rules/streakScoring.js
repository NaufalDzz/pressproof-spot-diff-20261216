// Streak multiplier, speed bonuses, Imp verdict rewards, and S/A/B/C rank calculation.

export const scoreForFind = (streak, remainingSec, roomIndex) => (110 + roomIndex * 15) * Math.min(5, Math.max(1, streak)) + (remainingSec > 60 ? 20 : 0);
export const scoreForImpVerdict = (ok, tellsSeen) => (ok ? (tellsSeen <= 3 ? 450 : 350) : -120);

export function computePlateRank(foundCount, totalSlips, driedCount, wrongTaps, impCorrect) {
  const ratio = totalSlips > 0 ? foundCount / totalSlips : 0;
  if (ratio >= 1 && driedCount === 0 && wrongTaps <= 1 && impCorrect) return 'S';
  if (ratio >= 0.9 && driedCount <= 1 && wrongTaps <= 3) return 'A';
  if (ratio >= 0.7) return 'B';
  return 'C';
}

export function formatClock(seconds) {
  const clamped = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export function formatNumber(n) {
  return Math.round(n).toLocaleString('en-US');
}
