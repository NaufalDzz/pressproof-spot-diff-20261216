// Shared DOM utilities and Plain-English Proofreader's Log strip below the twin plates.

export const $ = (id) => document.getElementById(id);

export function mk(tag, cls, text = '') {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
}

export const createProofLog = () => ({ container: $('log-entries') });

export function syncProofLog(ui, state) {
  const entries = state.slips
    .filter((s) => s.status === 'found' || s.status === 'dried')
    .sort((a, b) => a.foundAt - b.foundAt);
  ui.container.innerHTML = '';

  if (!entries.length) {
    ui.container.appendChild(mk('span', 'log-empty', 'Click any slip on either plate to seal it · [H] Lantern · [Z] 2.4× Loupe · [F] Blink'));
    return;
  }

  for (const slip of entries.slice(-5)) {
    const item = mk('span', slip.status === 'dried' ? 'log-item is-dried' : 'log-item');
    item.append(mk('span', 'log-num', slip.status === 'dried' ? '✕' : String(slip.foundOrder)), mk('span', '', slip.logText));
    ui.container.appendChild(item);
  }
}
