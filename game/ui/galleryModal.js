import { BENCH_TIERS } from '../core/benchTiers.js';

export function createGalleryModal(container, catalog, handlers) {
  function render(state, thumbs) {
    if (!state.galleryOpen) {
      container.classList.add('hidden');
      return;
    }
    container.classList.remove('hidden');
    const activeTier = state.galleryTierFilter;
    const filters = [
      `<button type="button" class="tier-filter-btn ${activeTier === 0 ? 'active' : ''}" data-tier="0">ALL 144 · 1,728 SLIPS</button>`,
      ...BENCH_TIERS.map((t) => `<button type="button" class="tier-filter-btn ${activeTier === t.id ? 'active' : ''}" data-tier="${t.id}">${t.shortName} (${t.slips})</button>`),
    ].join('');

    const cards = catalog.worldSummaries.map((sum) => {
      const list = activeTier === 0 ? sum.models : sum.models.filter((m) => m.tier.id === activeTier);
      const target = list[0] || sum.models[0];
      const slips = list.reduce((a, m) => a + m.totalSlips, 0);
      const done = list.filter((m) => state.completedModels.has(m.number)).length;
      const pct = Math.round((done / Math.max(1, list.length)) * 100);
      const img = thumbs ? thumbs[sum.world.id] : '';

      return `<button type="button" class="world-gallery-card" data-model="${target.number}">
<div class="world-thumb-wrap">${img ? `<img src="${img}" alt="${sum.world.name}" class="world-thumb-img">` : ''}<span class="world-badge-pill">${list.length} MODELS · ${slips} SLIPS</span></div>
<div class="world-card-foot">
<div class="world-card-title">${sum.world.shortName}</div>
<div class="world-card-meta"><span class="world-card-sub">${sum.world.subtitle}</span><span class="world-progress"><span class="prog-track"><span class="prog-fill" style="width:${pct}%"></span></span><em>${done}/${list.length}</em></span></div>
</div>
</button>`;
    }).join('');

    container.innerHTML = `<div class="gallery-walnut-sheet">
<header class="gallery-head">
<div class="gallery-title-group"><h1>THE 144-MODEL GUILD GALLERY</h1><span class="gallery-sub">12 MINIATURE 3D WORLDS · 144 MODELS · 1,728 VERIFIED SLIPS · 6 BENCH TIERS</span></div>
<button type="button" class="sheet-btn primary" data-close="1">Return to Bench [Esc]</button>
</header>
<nav class="gallery-tier-strip">${filters}</nav>
<div class="gallery-world-grid">${cards}</div>
</div>`;
  }

  container.addEventListener('click', (ev) => {
    if (ev.target === container || ev.target.closest('[data-close]')) handlers.onClose();
    else if (ev.target.closest('[data-tier]')) handlers.onFilterTier(Number(ev.target.closest('[data-tier]').dataset.tier));
    else if (ev.target.closest('[data-model]')) handlers.onSelectModel(Number(ev.target.closest('[data-model]').dataset.model));
  });

  return { render };
}
