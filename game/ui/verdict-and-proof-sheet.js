import { renderStorybookPortraitSvg } from './suspect-lineup-portraits.js';

export function renderCulpritAccusationModal(el, s, onAccuse) {
  const xSvg = '<svg class="sx" viewBox="0 0 58 58"><path d="M8 8L50 50M50 8L8 50" stroke="#c9231d" stroke-width="7.5" stroke-linecap="round"/></svg>';
  const cards = s.suspectLineup.map((a) => `<button class="acard ${a.cleared ? 'clr' : ''}" data-aid="${a.id}"><div class="apic">${renderStorybookPortraitSvg(a.id, 112)}${a.cleared ? xSvg : ''}</div><strong>${a.name}</strong><span>${a.specialty}</span></button>`).join('');
  el.innerHTML = `<div class="ac"><div class="vb"><div class="vt">ALL ${s.slips.length} SLIPS FOUND! — NAME THE CULPRIT</div><div class="vp">MODEL ${s.modelNumber}</div></div><p class="asub">Inspect craft signatures and name the apprentice who forged this diorama.</p><div class="agrid">${cards}</div></div>`;
  el.classList.remove('hidden');
  el.querySelectorAll('[data-aid]').forEach((b) => b.addEventListener('click', () => onAccuse(b.dataset.aid)));
}

export function renderVerdictAndProofSheet(el, s, sum, proof, h) {
  const c = s.guiltyApprentice;
  const n = s.slips.length;
  const fmt = (v) => v.toLocaleString('en-US');
  const cards = proof.map((k) => `<article class="pc"><div class="ptop"><span class="kp" style="background:${k.color}">${k.badge}</span><span class="psub">3D PROOF</span></div><div class="ppair"><div class="pimg"><img src="${k.masterImg}" alt=""/><span class="ptag">MASTER</span></div><div class="pimg"><img src="${k.copyImg}" alt=""/><span class="ptag">FORGED</span></div></div><div class="pcap">${k.caption}</div></article>`).join('');
  const enc = s.encoreStakes.encoreArmed ? 'ARMED — Clear next bench with ≤2 misses for +20%!' : 'Risk +20% Encore Wager on next model.';
  const rows = [
    [`${n}/${n} SLIPS SEALED`, sum.slipsPoints],
    [`${s.wrongClicks} MISSES (CLEAN HAND)`, sum.cleanHandBonus],
    [`×${Math.max(1, s.maxStreak)} STREAK · SUNLIGHT`, sum.streakSunBonus],
    [`CULPRIT (${c.name.toUpperCase()})`, sum.culpritBonus],
  ].map(([l, v]) => `<div class="trow"><span>${l}</span><span class="tval">+${fmt(v)}</span></div>`).join('');

  el.innerHTML = `<div class="vc"><div class="vb"><div class="vt">★ ${sum.rank}-RANK · MODEL SEALED! · ${c.name.toUpperCase()} DID IT! ★</div><div class="vp">${fmt(sum.totalScore)} PTS</div></div><div class="vbody"><div class="vl"><div class="culp"><div class="gpic">${renderStorybookPortraitSvg(c.id, 134)}<span class="gst">GUILTY</span></div><div class="cmeta"><h3>${c.name}</h3><p>${c.quote}</p></div></div><div class="tally">${rows}</div><div class="enc"><div class="eh">★ ENCORE WAGER: NEXT MODEL +20%</div><div class="es">${enc}</div></div><div class="vact"><button id="btn-next-model" class="ap">NEXT MODEL →</button><button id="btn-replay-model" class="as">REPLAY</button><button id="btn-verdict-gallery" class="as">144 WORLDS</button></div></div><div class="vr"><div class="prow"><span class="ph">BEFORE vs AFTER · LIVE 3D PROOF CROPS</span><span class="epill">${s.modelDesc.worldDef.name} · Model ${s.modelNumber}</span></div><div class="pgrid">${cards}</div></div></div><div class="vfoot"><span>20 SLIP KINDS MASTERED · 1,728 VERIFIED SLIPS</span><span>6 ESCALATING BENCH TIERS · 144 3D MINIATURE WORLDS</span></div></div>`;
  el.classList.remove('hidden');
  for (const [id, fn] of [['#btn-next-model', h.onNextModel], ['#btn-replay-model', h.onReplayModel], ['#btn-verdict-gallery', h.onOpenGallery]]) el.querySelector(id)?.addEventListener('click', fn);
}
