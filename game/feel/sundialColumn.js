export function createSundialColumn(container, onSpin) {
  let lastKey = '';

  function render(state) {
    const found = state.foundIds.size;
    const total = state.model.totalSlips;
    const left = Math.max(0, total - found);
    const deg = Math.round(state.angleDeg) % 360;
    const pinSec = Math.max(0, Math.ceil(state.pinSec));
    const sr = Math.max(0, Math.min(1, state.sunPhase));
    const key = `${left}|${found}|${total}|${deg}|${pinSec}|${Math.round(sr * 40)}`;
    if (key === lastKey) return;
    lastKey = key;

    const sa = Math.PI + sr * Math.PI;
    const sx = (38 + Math.cos(sa) * 28).toFixed(1);
    const sy = (54 + Math.sin(sa) * 28).toFixed(1);
    const pr = 1 - Math.min(1, state.pinSec / Math.max(1, state.model.tier.pinIntervalSec));
    const py = (76 + pr * 68).toFixed(1);

    container.innerHTML = `<div class="left-counter-card">
<div class="left-big-num">${left}</div>
<div class="left-label">LEFT</div>
<div class="left-sub">${found} of ${total} found</div>
</div>
<div class="sundial-widget">
<div class="sundial-caption">SUNDIAL</div>
<svg viewBox="0 0 76 168" class="sundial-svg" aria-hidden="true">
<circle cx="38" cy="54" r="32" fill="#2d1a0d" stroke="#d9a848" stroke-width="2.6"/>
<path d="M10 54A28 28 0 0 1 66 54" fill="#4f3119" stroke="#f7d682" stroke-width="2.4"/>
<path d="M10 54H66M38 26V54M18 34L38 54L58 34" stroke="rgba(247,214,130,.45)" stroke-width="1.6"/>
<line x1="38" y1="54" x2="${sx}" y2="${sy}" stroke="#ffe07d" stroke-width="2.2"/>
<circle cx="${sx}" cy="${sy}" r="6.2" fill="#ffd968" stroke="#6d3a10" stroke-width="1.5"/>
<circle cx="38" cy="54" r="4" fill="#f3c556"/>
<rect x="33" y="66" width="10" height="86" rx="5" fill="#2b170b" stroke="#d5a64a" stroke-width="2"/>
<rect x="36" y="72" width="4" height="${(Number(py) - 70).toFixed(1)}" rx="2" fill="#f2b846"/>
<circle cx="38" cy="${py}" r="6.2" fill="#d94432" stroke="#fae2a8" stroke-width="2"/>
<rect x="24" y="152" width="28" height="8" rx="3" fill="#c9963d" stroke="#4a2b12" stroke-width="1.4"/>
</svg>
<div class="sundial-pin-text">pin drops 0:${String(pinSec).padStart(2, '0')}</div>
</div>
<div class="spin-control-card">
<div class="spin-angle-readout">${deg}°</div>
<div class="spin-btn-row">
<button type="button" class="spin-step-btn" data-spin="-45">Q ◄</button>
<button type="button" class="spin-step-btn" data-spin="45">► E</button>
</div>
<button type="button" class="spin-flip-btn" data-spin="180">↻ 180°</button>
</div>`;
  }

  container.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-spin]');
    if (btn) onSpin(Number(btn.dataset.spin));
  });

  return { render };
}
