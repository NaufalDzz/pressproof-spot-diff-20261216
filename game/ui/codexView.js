// Bright Ivory Parchment Printer's Codex: 18 live-rendered Slip Kind cards + last sealed Verdict Ribbon.

import { SLIP_KINDS } from '../rules/slipKinds.js';
import { drawImpPortrait, getImp } from '../rules/impDeduction.js';
import { getWorldById, renderCodexSpecimen } from '../scenes/sceneRegistry.js';
import { FOLIO_PLATES, getPlateByNumber, TOTAL_VERIFIED_SLIPS } from '../core/plateCatalog.js';
import { planPlateSlips } from '../rules/planSlips.js';
import { formatNumber } from '../rules/streakScoring.js';
import { $, mk } from './proofLog.js';

export function createCodexView(onClose) {
  const overlay = $('codex-overlay');
  const grid = $('codex-grid');
  const stamp = $('codex-imp-stamp');
  const counts = new Map();
  let totals = null;

  function buildCards() {
    if (totals) return;
    totals = {};
    for (const p of FOLIO_PLATES) {
      for (const s of planPlateSlips(p, getWorldById(p.worldId)).slips) totals[s.kind] = (totals[s.kind] || 0) + 1;
    }
    grid.innerHTML = '';
    SLIP_KINDS.forEach((kind, i) => {
      const imp = getImp(kind.imp);
      const card = mk('div', 'codex-card col');
      const head = mk('div', 'codex-card-head');
      const tag = mk('span', 'codex-imp-tag', imp.name.split(' ')[1]);
      tag.style.background = imp.badgeColor;
      head.append(mk('span', 'codex-kind-name', `${i + 1}. ${kind.label}`), tag);

      const canvas = mk('canvas');
      canvas.width = 184;
      canvas.height = 114;
      renderCodexSpecimen(canvas, kind, i);

      const foot = mk('div', 'codex-card-foot');
      const cEl = mk('span', 'codex-count');
      counts.set(kind.id, cEl);
      foot.append(mk('span', '', kind.summary), cEl);
      card.append(head, canvas, foot);
      grid.appendChild(card);
    });
  }

  $('btn-close-codex').addEventListener('click', onClose);

  return {
    show(state) {
      buildCards();
      const v = state.lastVerdict;
      const culprit = getImp(v.culpritId);
      drawImpPortrait(stamp.getContext('2d'), culprit.id, stamp.width, stamp.height);
      $('ribbon-headline').textContent = `★ LAST SEALED: ${culprit.name.toUpperCase()} CAUGHT · ${v.foundCount}/${v.totalSlips} SLIPS · ${formatNumber(v.score)} PTS · GRADE ${v.rank}`;
      let sealed = 0;
      for (const n of state.sealedPlates) sealed += getPlateByNumber(n).slipCount;
      $('ribbon-sub').textContent = `Plate ${v.plateNumber} (${v.title}) · ${sealed} of ${formatNumber(TOTAL_VERIFIED_SLIPS)} slips sealed across ${state.sealedPlates.size}/${FOLIO_PLATES.length} plates`;
      SLIP_KINDS.forEach((k) => {
        const el = counts.get(k.id);
        if (el) el.textContent = `${totals[k.id] || 0}×`;
      });
      overlay.classList.remove('hidden');
    },
    hide: () => overlay.classList.add('hidden'),
  };
}
