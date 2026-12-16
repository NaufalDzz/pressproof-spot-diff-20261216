import { getSlipKind } from '../rules/slipKinds.js';

export function createFindStrip(container) {
  let lastCount = -1;
  let lastModel = -1;

  function render(state) {
    if (state.foundOrder.length === lastCount && state.model.number === lastModel) return;
    lastCount = state.foundOrder.length;
    lastModel = state.model.number;

    if (state.foundOrder.length === 0) {
      container.innerHTML = `
        <span class="strip-title">SLIPS LOG:</span>
        <span class="strip-hint">Spot differences on either turntable — press <b>[Q]/[E]</b> or drag to spin 360° and reveal slips hidden round the back.</span>
      `;
      return;
    }

    const recent = state.foundOrder.slice(-4);
    const baseIdx = state.foundOrder.length - recent.length;
    const chips = recent.map((slip, idx) => {
      const kind = getSlipKind(slip.kind);
      const num = baseIdx + idx + 1;
      return `
        <span class="strip-chip">
          <span class="strip-num">${num}</span>
          <b style="color:${kind.tone}">${kind.label}:</b>
          <span>${slip.description}</span>
        </span>
      `;
    }).join('');

    container.innerHTML = `
      <span class="strip-title">SLIPS LOG:</span>
      <div class="strip-chips">${chips}</div>
    `;
  }

  return { render };
}
