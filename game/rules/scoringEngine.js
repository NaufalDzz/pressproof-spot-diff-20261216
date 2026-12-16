export function pointsForFind(streak, isBackSide) {
  const clamped = Math.max(1, Math.min(5, streak));
  const base = isBackSide ? 200 : 150;
  return base * clamped;
}

export function computeVerdictSummary({
  foundCount,
  totalSlips,
  maxStreak,
  remainingSec,
  wrongTaps,
  accusedCorrect,
}) {
  const findPoints = foundCount * 250;
  const streakBonus = Math.max(0, maxStreak) * 190;
  const timeBonus = Math.max(0, Math.round(remainingSec) * 10);
  const culpritBonus = accusedCorrect ? 500 : 0;
  const penalty = wrongTaps * 60;
  const totalPoints = Math.max(0, findPoints + streakBonus + timeBonus + culpritBonus - penalty);

  let grade = 'B';
  if (foundCount === totalSlips && accusedCorrect && wrongTaps <= 1) {
    grade = 'S';
  } else if (foundCount >= Math.ceil(totalSlips * 0.75) && accusedCorrect) {
    grade = 'A';
  }

  const rows = [
    { label: `${foundCount}/${totalSlips} Slips Found`, value: findPoints },
    { label: `Max Streak ×${Math.max(1, maxStreak)} Bonus`, value: streakBonus },
    { label: 'Sundial Time Bonus', value: timeBonus },
    { label: accusedCorrect ? 'Culprit Named' : 'Wrong Apprentice', value: culpritBonus },
  ];
  if (penalty > 0) {
    rows.push({ label: `Wrong-Tap Deductions (${wrongTaps})`, value: -penalty });
  }

  return {
    grade,
    totalPoints,
    rows,
  };
}
