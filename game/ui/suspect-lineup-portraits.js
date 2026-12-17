const ART = {
  pippa: [
    '#cfece4', '#7a331d', '#542010', '#1e666e', '#f2be42', 'M32 54Q37 58 42 54',
    '<path d="M16 34Q14 14 37 13 58 14 58 34 52 24 37 25 22 24 16 34Z" fill="#7a331d" stroke="none"/><path d="M15 31Q35 9 58 25 61 32 52 34H17Z" fill="#17786e"/><circle cx="40" cy="17" r="4" fill="#f5c647"/>',
    '<circle cx="44" cy="43" r="6.5" fill="#d7f5ff52" stroke="#d9a12e" stroke-width="2.2"/><path d="M50 45l5 12m2 13 4-18 4 18" fill="none" stroke="#d9a12e" stroke-width="2.1"/>',
  ],
  barnaby: [
    '#fce6be', '#82401a', '#59280e', '#2f5985', '#cc2d27', 'M31 53Q37 59 44 52',
    '<path d="M12 31Q37 26 62 31l-3 4Q37 31 15 35Z" fill="#f4cb66"/><path d="M20 31V18Q37 14 54 18v13Z" fill="#f7d87c"/><rect x="20" y="25" width="34" height="5" fill="#cc2d27" stroke="none"/>',
    '<circle cx="58" cy="63" r="6.5" fill="#e6a92e"/><circle cx="58" cy="63" r="2.5" fill="#3b2210" stroke="none"/>',
  ],
  tamsin: [
    '#f7d6e8', '#331a30', '#1e0e1c', '#693470', '#f4b929', 'M32 54Q37 57 42 54',
    '<path d="M17 36q0 14 5 21M57 36q0 14-5 21" fill="none" stroke="#331a30" stroke-width="5"/><ellipse cx="38" cy="23" rx="22" ry="11" fill="#b8295c" transform="rotate(-8 38 23)"/><circle cx="27" cy="22" r="2.8" fill="#ffe27a" stroke="none"/><circle cx="47" cy="24" r="2.6" fill="#5fd6db" stroke="none"/>',
    '<ellipse cx="59" cy="65" rx="8" ry="6" fill="#c98d4c"/><circle cx="57" cy="63" r="1.8" fill="#e83b5c" stroke="none"/><circle cx="62" cy="65" r="1.8" fill="#2c8ad9" stroke="none"/><path d="M52 67 63 42" stroke="#6b3e1b" stroke-width="2.8"/><path d="M61 42l5-6v8Z" fill="#e83b5c" stroke-width="1.3"/>',
  ],
  oswin: [
    '#d9ebd0', '#5a4d42', '#3c322a', '#2b613c', '#d98e22', 'M33 56Q37 57 41 56',
    '<path d="M19 31Q20 13 37 13T55 31Z" fill="#2e5438"/><rect x="13" y="29" width="48" height="5" rx="2.5" fill="#23422b"/>',
    '<path d="M27 51Q37 48 47 51 44 56 37 54 30 56 27 51Z" fill="#5a4d42" stroke="none"/><g fill="#dcf5ff4d" stroke="#d49b2c" stroke-width="2"><circle cx="30" cy="43" r="5.6"/><circle cx="44" cy="43" r="5.6"/><path d="M35.5 43h3"/></g><path d="M31 61l6 3 6-3v6l-6-3-6 3Z" fill="#c92e28" stroke-width="1.4"/>',
  ],
};

export function renderStorybookPortraitSvg(id, sz = 48) {
  const [bg, hair, hDark, coat, scarf, mouth, hat, extra] = ART[id] || ART.barnaby;
  return `<svg width="${sz}" height="${sz}" viewBox="0 0 74 74"><defs><linearGradient id="s-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffe7cb"/><stop offset="100%" stop-color="#f3c499"/></linearGradient></defs><rect width="74" height="74" rx="7" fill="${bg}"/><circle cx="37" cy="35" r="29" fill="#fff" opacity=".34"/><g stroke="#261810" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 74Q13 56 37 56t26 18Z" fill="${coat}"/><path d="M25 56l12 12 12-12-5 18H30Z" fill="${scarf}"/><rect x="32" y="51" width="10" height="9" rx="4" fill="#eab88e"/><path d="M18 36Q17 20 37 20t19 16v11q0 10-19 11T18 47Z" fill="${hDark}" stroke="none"/><circle cx="20.5" cy="44" r="4" fill="#f3c499"/><circle cx="53.5" cy="44" r="4" fill="#f3c499"/><path d="M21 38q0-12 16-12t16 12q0 20-16 21T21 38Z" fill="url(#s-${id})"/><g stroke="none"><path d="M21 35q7-7 16-4 9-3 16 4-5-10-16-10T21 35Z" fill="${hair}"/><ellipse cx="26.5" cy="48.5" rx="3.8" ry="2.5" fill="#ee8d7d" opacity=".45"/><ellipse cx="47.5" cy="48.5" rx="3.8" ry="2.5" fill="#ee8d7d" opacity=".45"/><ellipse cx="30" cy="43" rx="2.6" ry="3.1" fill="#23160f"/><ellipse cx="44" cy="43" rx="2.6" ry="3.1" fill="#23160f"/><circle cx="31" cy="41.8" r="1.1" fill="#fff"/><circle cx="45" cy="41.8" r="1.1" fill="#fff"/></g><path d="M37 44v4q1.5 1 2.5 0" fill="none" stroke="#a66c49" stroke-width="1.5"/><path d="M25 37q5-2.5 9 0m6 0q4-2.5 9 0" fill="none"/><path d="${mouth}" fill="none"/>${hat}${extra}</g></svg>`;
}

const STAMP_X = '<svg class="sx" viewBox="0 0 58 58"><path d="M8 8 50 50M50 8 8 50" stroke="#c9231d" stroke-width="7.5" stroke-linecap="round"/></svg>';

export function renderSuspectLineupPanel(el, state, h) {
  const clr = state.suspectLineup.filter((s) => s.cleared).length;
  const left = state.suspectLineup.length - clr;
  const cards = state.suspectLineup.map((s) => `<div class="sc ${s.cleared ? 'clr' : 'on'}" data-sid="${s.id}" title="${s.name}: ${s.specialty}"><div class="spic">${renderStorybookPortraitSvg(s.id, 48)}${s.cleared ? STAMP_X : ''}</div><span class="snm">${s.shortName}</span></div>`).join('');

  el.innerHTML = `<div class="bhead"><span class="bt">WHO FORGED IT?</span><span class="epill">${clr} CLEARED · ${left} LEFT</span></div><div class="sbody"><div class="scards">${cards}</div><div class="tools"><button id="btn-spin" class="btn" type="button">[Q/E] SPIN</button><button id="btn-loupe" class="btn ${state.loupe.enabled ? 'on' : ''}" type="button">[Z] 2.5× LOUPE</button><button id="btn-codex" class="btn" type="button">[C] CODEX</button><button id="btn-gallery" class="btn cta" type="button">[G] 144 WORLDS</button></div></div>`;

  el.querySelectorAll('.sc').forEach((c) => c.addEventListener('click', () => h.onAccuse(c.dataset.sid)));
  el.querySelector('#btn-spin')?.addEventListener('click', () => h.onSpinStep());
  el.querySelector('#btn-loupe')?.addEventListener('click', () => h.onToggleLoupe());
  el.querySelector('#btn-codex')?.addEventListener('click', () => h.onOpenCodex());
  el.querySelector('#btn-gallery')?.addEventListener('click', () => h.onOpenGallery());
}
