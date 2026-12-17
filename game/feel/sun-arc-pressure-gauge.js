export function renderBrassSunArcSvg(prog, sunset) {
  const p = Math.max(0.06, Math.min(0.94, prog));
  const a = Math.PI * (1 - p);
  const sx = (42 + Math.cos(a) * 30).toFixed(1);
  const sy = (38 - Math.sin(a) * 30).toFixed(1);
  const c0 = sunset ? '#d45a1e' : '#65b4e8';
  const c1 = sunset ? '#f7b24a' : '#ffe89e';
  const sun = sunset ? '#ffca4d' : '#fff08a';
  const halo = sunset ? '#ff6a1a' : '#f4b533';

  return [
    '<svg width="84" height="44" viewBox="0 0 84 44">',
    `<defs><linearGradient id="sunArc" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="${c0}"/><stop offset="100%" stop-color="${c1}"/></linearGradient></defs>`,
    '<path d="M8 38A34 34 0 0 1 76 38Z" fill="url(#sunArc)" stroke="#e4b659" stroke-width="2.5"/>',
    `<line x1="42" y1="38" x2="${sx}" y2="${sy}" stroke="#f8db8c" stroke-width="1.8" stroke-dasharray="3 2"/>`,
    '<path d="M20 38L25 23M42 38V9M64 38L59 23" stroke="rgba(45,29,18,.35)" stroke-width="1.2"/>',
    `<circle cx="${sx}" cy="${sy}" r="7.5" fill="${halo}" opacity=".45"/>`,
    `<circle cx="${sx}" cy="${sy}" r="5.2" fill="${sun}" stroke="#2d1d12" stroke-width="1.4"/>`,
    '<line x1="6" y1="38" x2="78" y2="38" stroke="#f5cf74" stroke-width="2.4" stroke-linecap="round"/>',
    '</svg>',
  ].join('');
}
