export function computeFindPoints(stk, tier, isBack, late = 1) {
  const base = isBack ? 225 : 150;
  return Math.round((base * Math.min(6, Math.max(1, stk)) * tier.scoreMultiplier * late) / 10) * 10;
}

export function computeCompletionSummary(o) {
  const slipsPoints = Math.max(o.basePoints, o.foundCount * 300);
  const cleanHandBonus = o.wrongClicks === 0 ? 750 : Math.max(0, 400 - o.wrongClicks * 120);
  const streakSunBonus = Math.round(o.maxStreak * 85 + o.remainingSeconds * 4.5);
  const culpritBonus = o.culpritCorrect ? 250 : 0;
  const encoreBonus = o.encoreBonus || 0;
  const totalScore = Math.round(slipsPoints + cleanHandBonus + streakSunBonus + culpritBonus + encoreBonus);
  const full = o.foundCount >= o.totalSlips;
  const rank = full && o.wrongClicks <= 1 && o.maxStreak >= 4 ? 'S' : full && o.wrongClicks <= 3 ? 'A' : 'B';
  return {
    slipsPoints, cleanHandBonus, streakSunBonus, culpritBonus, encoreBonus, totalScore, rank,
    stars: rank === 'S' ? 3 : rank === 'A' ? 2 : 1,
    tierRoman: o.tier.roman,
  };
}

export function formatClockTimer(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
