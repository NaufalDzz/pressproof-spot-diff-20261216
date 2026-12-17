import { isViewingBackSide } from '../rules/both-models-turn-together.js';

export function renderFoundAndHidingLog(el, s) {
  const found = s.slips.filter((x) => x.found).sort((a, b) => a.foundOrder - b.foundOrder);
  const left = s.slips.length - found.length;
  const back = isViewingBackSide(s.yawDegrees);

  const pill = left === 0
    ? '<span class="epill">✓ ALL SLIPS FOUND!</span>'
    : back
      ? `<span class="cpill">● BACK-SIDE EXPOSED · ${left} LEFT</span>`
      : s.hidingRoundBack > 0
        ? `<span class="cpill">● ${s.hidingRoundBack} HIDING ROUND THE BACK — TURN [Q/E]</span>`
        : `<span class="cpill">● ${left} STILL HIDING ON FRONT</span>`;

  const rows = found.length
    ? found.slice(-6).map((x) => `<div class="lrow"><span class="ln">${x.foundOrder}</span><span class="lk" style="background:${x.kindMeta.color}">${x.kindMeta.badge}</span><span>${x.shortNote}</span></div>`).join('')
    : '<div class="lnote">Click any slip on either 3D model — turn [Q / E] to inspect round the back!</div>';

  const note = s.encoreStatus?.bannerMessage
    || `${s.visibleUnfound} visible in view · ${s.hidingRoundBack} round the back · [Z] 2.5× Loupe for fine craft`;

  el.innerHTML = `<div class="bhead"><span class="bt">FOUND &amp; HIDING LOG (${found.length}/${s.slips.length})</span>${pill}</div><div class="lgrid">${rows}</div><div class="lnote">${note}</div>`;
}
