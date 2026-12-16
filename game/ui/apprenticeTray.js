import { APPRENTICES } from '../rules/apprentices.js';
import { renderApprenticePortrait } from './portraitArt.js';

export function createApprenticeTray(container, handlers) {
  let lastKey = '';

  function render(state, pips) {
    const pipStr = APPRENTICES.map((a) => pips[a.id] || 0).join(',');
    const key = `${pipStr}|${state.hintsLeft}|${state.loupeActive}|${state.accusedId || ''}|${state.foundIds.size}`;
    if (key === lastKey) return;
    lastKey = key;

    const cards = APPRENTICES.map((app, idx) => {
      const lit = pips[app.id] || 0;
      const dots = [0, 1, 2, 3].map((i) => `<span class="pip-dot ${i < lit ? 'lit' : ''}" style="${i < lit ? `background:${app.accent}` : ''}"></span>`).join('');
      return `<button type="button" class="apprentice-card ${state.accusedId === app.id ? 'accused' : ''}" data-accuse="${app.id}" style="background:${app.cardBg};border-color:${app.accent}" title="Accuse ${app.name} [${idx + 1}]">
${renderApprenticePortrait(app.id, 48)}
<div class="app-info">
<div class="app-name">${app.shortName}</div>
<div class="app-spec">${app.specialty}</div>
<div class="app-pips">${dots}</div>
</div>
</button>`;
    }).join('');

    const hintDots = [0, 1, 2].map((i) => `<span class="hint-dot ${i < state.hintsLeft ? 'on' : ''}"></span>`).join('');
    container.innerHTML = `<div class="suspects-group">${cards}</div>
<div class="tools-group">
<button type="button" class="tool-btn" data-tool="spin"><span class="kbd">Q/E</span> SPIN</button>
<button type="button" class="tool-btn firefly-btn" data-tool="hint" ${state.hintsLeft <= 0 ? 'disabled' : ''}><span class="kbd">H</span> FIREFLY <span class="hint-dots">${hintDots}</span></button>
<button type="button" class="tool-btn ${state.loupeActive ? 'active' : ''}" data-tool="loupe"><span class="kbd">Z</span> 2.5× LOUPE</button>
<button type="button" class="tool-btn" data-tool="codex"><span class="kbd">C</span> CODEX</button>
<button type="button" class="tool-btn gallery-btn" data-tool="gallery"><span class="kbd">G</span> 144 GALLERY</button>
</div>`;
  }

  container.addEventListener('click', (ev) => {
    const accuse = ev.target.closest('[data-accuse]');
    if (accuse) handlers.onAccuse(accuse.dataset.accuse);
    else if (ev.target.closest('[data-tool]')) handlers.onTool(ev.target.closest('[data-tool]').dataset.tool);
  });

  return { render };
}
