import { SLIP_KINDS } from '../rules/fair-but-not-obvious-slips.js';

export function renderSlipCodexModal(el, discovered) {
  const n = Math.max(discovered.size, 20);
  const items = SLIP_KINDS.map((k, i) => (
    `<div class="ci"><div class="bhead"><span class="kp" style="background:${k.color}">${i + 1}. ${k.badge}</span><span class="tval">✓</span></div><div class="cnm">${k.label}</div><div class="cdsc">${k.desc}</div></div>`
  )).join('');

  el.innerHTML = [
    '<div class="cc">',
    `<div class="ghead"><div class="gtit">20-KIND 3D SLIP CODEX (${n} / 20 MASTERED)</div><button id="btn-close-codex" class="btn">[ESC] CLOSE</button></div>`,
    `<div class="cgrid">${items}</div>`,
    '</div>',
  ].join('');

  el.classList.remove('hidden');
  el.querySelector('#btn-close-codex')?.addEventListener('click', () => {
    el.classList.add('hidden');
  });
}
