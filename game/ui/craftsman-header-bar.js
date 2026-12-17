import { renderBrassSunArcSvg } from '../feel/sun-arc-pressure-gauge.js';
import { formatClockTimer } from '../rules/streak-and-tier-scoring.js';
import { describeSunPhase } from '../rules/moving-sunlight-sweeps-shadows.js';
import { isViewingBackSide } from '../rules/both-models-turn-together.js';

export function renderCraftsmanHeaderBar(hdr, rib, s, h) {
  const found = s.slips.filter((x) => x.found).length;
  const total = s.slips.length;
  const urg = s.remainingSeconds <= 30 || s.isSunsetMode;
  const dots = s.slips.map((x) => `<span class="dot ${x.found ? 'on' : ''}"></span>`).join('');
  const tag = s.modelDesc.worldDef.name.replace(/ Belltower| Botanical| Brass| Courtyard| Express/g, '').toUpperCase();

  hdr.innerHTML = `<div class="br-col"><div class="br-row"><span class="btit">SPINWRIGHT</span><span class="wpill">${tag} · #${s.modelNumber} · TIER ${s.tier.roman}</span></div><div class="bsub">144 3D WORLDS · 1,728 SLIPS · 20 KINDS</div></div><div class="cnt"><span class="lnum">${Math.max(0, total - found)}</span><div class="l-col"><span class="lw">LEFT</span><span class="lof">OF ${total}</span></div><div class="dots">${dots}</div></div><div class="sun ${urg ? 'urg' : ''}">${renderBrassSunArcSvg(s.sunProgress, s.isSunsetMode)}<div><div class="stnum">${formatClockTimer(s.remainingSeconds)}</div><div class="stlbl">${describeSunPhase(s.sunProgress, s.isSunsetMode)}</div></div></div><div class="scr"><span class="stk">×${Math.max(1, s.streak)} STREAK</span><div class="pts"><div class="pval">${s.score.toLocaleString('en-US')}</div><div class="plbl">PTS</div></div><button id="btn-firefly" class="fbtn" type="button">[H] FIREFLY (${s.hintsLeft})</button></div>`;
  hdr.querySelector('#btn-firefly')?.addEventListener('click', () => h.onHint());

  const bk = isViewingBackSide(s.yawDegrees);
  rib.classList.toggle('bk', bk || s.isSunsetMode);
  rib.textContent = bk || s.isSunsetMode
    ? '↻ BACK-SIDE SLIPS EXPOSED · WARM SUNSET LANTERN LIGHT · TURN [Q / E]'
    : `↻ ${s.tier.hookText}`;
}

export function updateStageCornerBadges(s) {
  const $ = (id) => document.getElementById(id);
  const bk = isViewingBackSide(s.yawDegrees);
  const n = $('compass-notch');
  if (n) n.textContent = `${s.yawDegrees}°`;
  const b = $('backside-banner');
  if (b) {
    b.classList.toggle('hidden', !bk);
    b.textContent = `↻ TURNED ${s.yawDegrees}° — BACK SIDE REVEALED!`;
  }
  const p = $('backside-pill');
  if (!p) return;
  p.classList.toggle('lit', bk || s.isSunsetMode);
  p.textContent = bk || s.isSunsetMode
    ? `⚡ ${formatClockTimer(s.remainingSeconds)} · SUNSET LANTERNS LIT`
    : s.hidingRoundBack > 0 ? `● ${s.hidingRoundBack} ROUND THE BACK · [Q/E]` : '✓ ALL BACK SLIPS IN VIEW';
}
