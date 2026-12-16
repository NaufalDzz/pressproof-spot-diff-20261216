function formatClock(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

export function createTopHeader(container, onToggleMute) {
  let lastKey = '';

  function render(state, muted) {
    const m = state.model;
    const secStr = formatClock(state.remainingSec);
    const key = `${m.number}|${state.streak}|${state.score}|${secStr}|${muted}`;
    if (key === lastKey) return;
    lastKey = key;

    const timerLabel = m.tier.duskMode ? 'TILL MIDNIGHT' : 'TILL NOON';
    container.innerHTML = `<div class="header-brand">
<span class="brand-wordmark">SPINWRIGHT</span>
<span class="tier-pill" style="background:${m.tier.badgeTone}">TIER ${m.tier.roman} · ${m.tier.name.toUpperCase()}</span>
</div>
<div class="header-center">
<span class="model-title">"${m.displayTitle}"</span>
<span class="model-meta">Model ${m.number} of 144 · ${m.editionTitle}</span>
</div>
<div class="header-stats">
<div class="stat-pill streak-pill">×${Math.max(1, state.streak)} STREAK</div>
<div class="stat-box"><span class="stat-label">SCORE</span><span class="stat-val">${state.score.toLocaleString('en-US')}</span></div>
<div class="stat-box timer-box"><span class="stat-label">${timerLabel}</span><span class="stat-val">${secStr}</span></div>
<button type="button" class="mute-btn" data-mute="1" title="Toggle Sound [M]">${muted ? '🔇' : '🔊'}</button>
</div>`;
  }

  container.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-mute]')) onToggleMute();
  });

  return { render };
}
