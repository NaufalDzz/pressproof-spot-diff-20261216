// Bottom Press Dock: giant SLIPS LEFT counter, 4 hand-illustrated Press Imp portrait cards, and tool controls.

import { computeImpTells, drawImpPortrait, leadingImpCandidate, PRESS_IMPS } from '../rules/impDeduction.js';
import { countDriedSlips, countHiddenSlips, countSealedSlips } from '../core/huntState.js';
import { $, mk } from './proofLog.js';

export function createImpTray(onAccuseImp) {
  const roster = $('imp-roster');
  const cards = new Map();
  roster.innerHTML = '';

  for (const imp of PRESS_IMPS) {
    const btn = mk('button', 'imp-card btn');
    btn.type = 'button';
    btn.title = `Accuse ${imp.name} (${imp.tagline})`;
    const portrait = mk('canvas');
    portrait.width = 80;
    portrait.height = 100;
    drawImpPortrait(portrait.getContext('2d'), imp.id, 80, 100);

    const pipsEl = mk('div', 'imp-pips');
    const pipNodes = Array.from({ length: 4 }, () => pipsEl.appendChild(mk('span', 'imp-pip')));
    const info = mk('div', 'imp-info col');
    info.append(mk('span', 'imp-name nw', imp.name), mk('span', 'imp-tell nw', imp.tagline), pipsEl);
    btn.append(portrait, info);
    btn.addEventListener('click', () => onAccuseImp(imp.id));
    roster.appendChild(btn);
    cards.set(imp.id, { btn, pipNodes });
  }

  return {
    cards, remainingNum: $('slips-remaining-num'), slipsSub: $('slips-sub'),
    lanternPips: $('lantern-pips'), loupeBtn: $('btn-loupe'),
    impCueBanner: $('imp-cue-banner'), impCueText: $('imp-cue-text'),
  };
}

export function syncImpTray(ui, state) {
  const hidden = countHiddenSlips(state);
  const sealed = countSealedSlips(state);
  const dried = countDriedSlips(state);
  ui.remainingNum.textContent = String(hidden);
  ui.slipsSub.textContent = dried > 0 ? `${sealed} of ${state.slips.length} sealed · ${dried} dried` : `${sealed} of ${state.slips.length} sealed`;

  const tells = computeImpTells(state.slips);
  const lead = leadingImpCandidate(tells);
  for (const imp of PRESS_IMPS) {
    const e = ui.cards.get(imp.id);
    if (!e) continue;
    const count = Math.min(4, tells[imp.id] || 0);
    e.pipNodes.forEach((pip, idx) => pip.classList.toggle('is-lit', idx < count));
    e.btn.classList.toggle('is-suspect', Boolean(lead.imp && lead.imp.id === imp.id && lead.count >= 4 && !state.accusedImpId));
    e.btn.classList.toggle('is-accused-right', state.accusedImpId === imp.id && state.accuseCorrect);
    e.btn.classList.toggle('is-cleared', Boolean(state.accusedImpId) && state.accusedImpId !== imp.id);
  }

  const showCue = Boolean(lead.imp && lead.count >= 4 && !state.accusedImpId);
  ui.impCueBanner.classList.toggle('hidden', !showCue);
  if (showCue) ui.impCueText.textContent = `NAME THE IMP: ${lead.imp.name.toUpperCase()} · 4/4 TELLS — CLICK PORTRAIT`;
  ui.lanternPips.textContent = '●'.repeat(state.lanternCharges) + '○'.repeat(Math.max(0, 3 - state.lanternCharges));
  ui.loupeBtn.classList.toggle('is-active', state.loupeActive);
}
