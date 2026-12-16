// Warm Cream Parchment Verdict Sheet with spoiler-free inline Imp Accusation picker upon sealing a plate.

import { drawImpPortrait, getImp, PRESS_IMPS } from '../rules/impDeduction.js';
import { countDriedSlips, countSealedSlips } from '../core/huntState.js';
import { formatClock, formatNumber } from '../rules/streakScoring.js';
import { B } from '../scenes/inkBrush.js';
import { $, mk } from './proofLog.js';

function drawMysterySeal(ctx, w, h) {
  ctx.save();
  ctx.fillStyle = '#f6e7c4';
  ctx.fillRect(0, 0, w, h);
  ctx.lineWidth = 3;
  B.arc(ctx, w * 0.5, h * 0.5, w * 0.38, '#9e2b20', '#54150e');
  ctx.lineWidth = 1.6;
  B.arc(ctx, w * 0.5, h * 0.5, w * 0.31, null, '#f2c866');
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '800 38px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('?', w * 0.5, h * 0.52);
  ctx.restore();
}

export function createVerdictSheet(handlers) {
  const overlay = $('verdict-overlay');
  const portrait = $('verdict-portrait');
  $('btn-verdict-replay').addEventListener('click', handlers.onReplay);
  $('btn-verdict-gallery').addEventListener('click', handlers.onGallery);
  $('btn-verdict-next').addEventListener('click', handlers.onNextPlate);

  return {
    show(state) {
      const culprit = getImp(state.culpritId);
      const sealed = countSealedSlips(state);
      const dried = countDriedSlips(state);
      const rank = state.lastVerdict?.rank || 'A';
      const allFound = sealed === state.slips.length;

      const pCtx = portrait.getContext('2d');
      if (state.accusedImpId) drawImpPortrait(pCtx, culprit.id, portrait.width, portrait.height);
      else drawMysterySeal(pCtx, portrait.width, portrait.height);

      $('verdict-badge').textContent = `${allFound ? 'PRESS SEALED' : 'EDITION PRINTED'} · GRADE ${rank}`;
      $('verdict-title').textContent = state.accusedImpId
        ? `${culprit.name} ${state.accusedImpId === culprit.id ? 'Caught!' : 'Escaped!'}`
        : `${allFound ? 'Plate Sealed' : 'Edition Printed'} — Name the Imp!`;
      $('verdict-subtitle').textContent = `Plate ${state.plate.number} of 144 · ${state.plate.title} (Room ${state.plate.room.roman})`;
      $('verdict-total').textContent = formatNumber(state.score);

      const pick = $('verdict-imp-pick');
      pick.innerHTML = '';
      pick.classList.toggle('hidden', Boolean(state.accusedImpId));
      if (!state.accusedImpId && handlers.onAccuse) {
        pick.appendChild(mk('span', 'verdict-pick-lbl', 'NAME THE IMP (+450):'));
        for (const imp of PRESS_IMPS) {
          const b = mk('button', 'verdict-btn secondary verdict-imp-btn btn', imp.name);
          b.type = 'button';
          b.addEventListener('click', () => handlers.onAccuse(imp.id));
          pick.appendChild(b);
        }
      }

      const bd = $('verdict-breakdown');
      bd.innerHTML = '';
      for (const [val, lbl] of [[`${sealed} / ${state.slips.length}`, 'SLIPS SEALED'], [String(dried), 'DRIED'], [`×${state.bestStreak}`, 'BEST STREAK'], [formatClock(state.timeLeft), 'TIME LEFT']]) {
        const c = mk('div', 'breakdown-cell');
        c.append(mk('span', 'breakdown-val', val), mk('span', 'breakdown-lbl', lbl));
        bd.appendChild(c);
      }

      const list = $('verdict-slips-list');
      list.innerHTML = '';
      for (const s of state.slips) {
        const mark = s.status === 'found' ? `(${s.foundOrder})` : s.status === 'dried' ? '(✕)' : '(·)';
        list.appendChild(mk('div', '', `${mark} [${s.kindLabel}] ${s.logText}`));
      }
      overlay.classList.remove('hidden');
    },
    hide: () => overlay.classList.add('hidden'),
  };
}
