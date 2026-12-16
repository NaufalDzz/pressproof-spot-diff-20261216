import { getApprenticeById } from '../rules/apprentices.js';
import { renderCodexCardsHtml } from './codexModal.js';
import { renderApprenticePortrait } from './portraitArt.js';

export function createVerdictSheet(container, catalog, handlers) {
  function render(state, summary) {
    if (!state.verdictOpen || !state.accusedId) {
      container.classList.add('hidden');
      return;
    }
    container.classList.remove('hidden');
    const culprit = getApprenticeById(state.model.culpritId);
    const correct = state.accusedId === culprit.id;
    const headline = correct ? `${culprit.name.toUpperCase()} DID IT.` : `IT WAS ${culprit.name.toUpperCase()}!`;
    const ribbon = correct ? 'CASE SEALED!' : 'CULPRIT REVEALED';

    const rowsHtml = summary.rows.map((row) => {
      const sign = row.value < 0 ? '−' : '+';
      const valStr = `${sign}${Math.abs(row.value).toLocaleString('en-US')}`;
      return `<div class="receipt-row ${row.value < 0 ? 'neg' : ''}"><span>${row.label}</span><b>${valStr}</b></div>`;
    }).join('');

    const totalSlips = Object.values(catalog.kindTotals).reduce((a, b) => a + b, 0);
    const codexCards = renderCodexCardsHtml(catalog, state.caughtKinds, 'codex-mini-card', false);

    container.innerHTML = `<div class="verdict-split-sheet">
<section class="verdict-left">
<div>
<div class="verdict-ribbon">${ribbon}</div>
<h1 class="verdict-headline">${headline}</h1>
<div class="verdict-subtitle">"${state.model.displayTitle}" · Model ${state.model.number} of 144 · Tier ${state.model.tier.roman}</div>
</div>
<div class="verdict-hero-row">
<div class="verdict-portrait-frame">${renderApprenticePortrait(culprit.id, 174)}<div class="guilty-stamp">GUILTY</div></div>
<div class="verdict-grade-col">
<div class="grade-medal"><span class="grade-letter">${summary.grade}</span><span class="grade-caption">GUILD GRADE</span></div>
<div class="grade-points">${summary.totalPoints.toLocaleString('en-US')} <span>PTS</span></div>
<div class="sealed-pill">✓ ${state.foundIds.size}/${state.model.totalSlips} SLIPS SEALED · ${culprit.specialty}</div>
<p class="culprit-motto">${culprit.motto}</p>
</div>
</div>
<div class="verdict-receipt">${rowsHtml}<div class="receipt-total"><span>TOTAL GUILD SCORE</span><b>${summary.totalPoints.toLocaleString('en-US')} PTS</b></div></div>
<div class="verdict-actions">
<button type="button" class="sheet-btn primary" data-action="next">Next Model →</button>
<button type="button" class="sheet-btn" data-action="replay">Replay</button>
<button type="button" class="sheet-btn" data-action="gallery">144 Gallery</button>
<button type="button" class="sheet-btn ghost" data-action="close">Close</button>
</div>
</section>
<section class="verdict-right">
<div class="codex-panel-head">
<div><h2>20-KIND 3D SLIP CODEX</h2><div class="codex-panel-sub">Verified 3D geometric &amp; material slips across 12 worlds</div></div>
<div class="codex-totals-pill">144 MODELS · ${totalSlips.toLocaleString('en-US')} SLIPS · 20 KINDS</div>
</div>
<div class="codex-mini-grid">${codexCards}</div>
</section>
</div>`;
  }

  container.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-action]');
    if (btn) handlers.onAction(btn.dataset.action);
  });

  return { render };
}
