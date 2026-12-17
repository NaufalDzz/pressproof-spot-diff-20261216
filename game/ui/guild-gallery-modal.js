import { BENCH_TIERS } from '../rules/escalating-bench-tiers.js';
import { WORLD_CATALOG } from '../worlds/world-catalog-registry.js';
import { encodeModelNumber } from '../rules/seed-deterministic-models.js';
import { renderAllGalleryWorldThumbnails } from '../turntable/gallery-world-thumbnails.js';

export function renderGuildGalleryModal(el, s, h) {
  const th = renderAllGalleryWorldThumbnails();
  const tid = s.gallerySelectedTierId || s.tier.id;
  const rom = BENCH_TIERS[tid - 1].roman;
  const tiers = BENCH_TIERS.map((t) => `<button class="tp ${t.id === tid ? 'on' : ''}" data-tid="${t.id}" type="button">${t.shortLabel}</button>`).join('');
  const cards = WORLD_CATALOG.map((w, i) => {
    const cur = w.id === s.modelDesc.worldDef.id;
    const st = cur ? 'playing' : w.defaultStatus;
    const cls = st === 'playing' ? 'st-p' : st === 'sealed' ? 'st-s' : 'st-r';
    const lbl = st === 'playing' ? 'PLAYING' : st === 'sealed' ? 'SEALED' : `TIER ${rom}`;
    return `<article class="wc ${cur ? 'cur' : ''}" data-num="${encodeModelNumber(i, (tid - 1) * 2)}"><div class="wimg"><img src="${th.get(w.id) || ''}" alt="${w.name}"/><span class="wstar">${'★'.repeat(w.defaultStars)}</span><span class="wst ${cls}">${lbl}</span></div><div class="wfoot"><span class="wnm">${w.name}</span><span class="wsub">12 ED · 144</span></div></article>`;
  }).join('');

  el.innerHTML = `<div class="gc"><div class="ghead"><div class="gtit">144 ROTATING 3D WORLDS · 1,728 VERIFIED SLIPS · 6 ESCALATING TIERS</div><div class="gstat"><span class="chip">48 / 144 SEALED</span><span class="chip">★★★ 136 STARS</span><button id="btn-close-gallery" class="btn" type="button">[ESC] BENCH</button></div></div><div class="tbar">${tiers}</div><div class="ggrid">${cards}</div></div>`;
  el.classList.remove('hidden');
  el.querySelector('#btn-close-gallery')?.addEventListener('click', () => el.classList.add('hidden'));
  el.querySelectorAll('.tp').forEach((b) => b.addEventListener('click', () => {
    s.gallerySelectedTierId = Number(b.dataset.tid);
    renderGuildGalleryModal(el, s, h);
  }));
  el.querySelectorAll('.wc').forEach((c) => c.addEventListener('click', () => {
    el.classList.add('hidden');
    h.onSelectModel(Number(c.dataset.num));
  }));
}
