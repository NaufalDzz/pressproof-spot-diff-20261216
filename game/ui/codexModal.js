import { SLIP_KINDS } from '../rules/slipKinds.js';

export function renderCodexCardsHtml(catalog, caughtKinds, cardClass, showSuffix) {
  return SLIP_KINDS.map((kind, idx) => {
    const count = catalog.kindTotals[kind.id] || 0;
    const caught = caughtKinds.has(kind.id) ? ' caught' : '';
    const countText = showSuffix ? `${count} slips` : String(count);
    return `<div class="${cardClass}${caught}" style="background:${kind.tint};border-color:${kind.tone}">
<div class="codex-band" style="background:${kind.tone}">
<span class="codex-mini-name">${idx + 1}. ${kind.label}</span>
<span class="codex-mini-count">${countText}</span>
</div>
<div class="codex-emblem-row">
<span class="codex-glyph" style="color:${kind.tone};border-color:${kind.tone}">${kind.glyph}</span>
<div class="codex-mini-desc">${kind.summary}</div>
</div>
</div>`;
  }).join('');
}

export function createCodexModal(container, catalog, onClose) {
  function render(state) {
    if (!state.codexOpen) {
      container.classList.add('hidden');
      return;
    }
    container.classList.remove('hidden');
    const totalSlips = Object.values(catalog.kindTotals).reduce((a, b) => a + b, 0);
    const cards = renderCodexCardsHtml(catalog, state.caughtKinds, 'codex-full-card', true);

    container.innerHTML = `<div class="codex-modal-card">
<div class="codex-panel-head">
<div>
<h2>THE SPINWRIGHT 3D SLIP CODEX</h2>
<div class="codex-panel-sub">${state.caughtKinds.size} of 20 kinds logged · 144 3D models across 6 Bench Tiers</div>
</div>
<div class="codex-head-right">
<div class="codex-totals-pill">144 MODELS · ${totalSlips.toLocaleString('en-US')} SLIPS</div>
<button type="button" class="sheet-btn primary" data-close="1">Return [Esc]</button>
</div>
</div>
<div class="codex-full-grid">${cards}</div>
</div>`;
  }

  container.addEventListener('click', (ev) => {
    if (ev.target === container || ev.target.closest('[data-close]')) onClose();
  });

  return { render };
}
