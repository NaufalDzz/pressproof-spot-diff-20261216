function wrapSvg(size, bg, inner) {
  return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" class="portrait-svg" aria-hidden="true"><rect width="80" height="80" rx="10" fill="${bg}"/><circle cx="40" cy="40" r="35" fill="rgba(255,250,235,0.36)"/><g stroke="#381d0f" stroke-width="2">${inner}</g></svg>`;
}

const ART = {
  pinch: [
    '#f6d7cc',
    `<path d="M12 80Q18 56 40 56Q62 56 68 80Z" fill="#9c3228"/><path d="M27 58L40 72L53 58" fill="#f7ead2"/>
<circle cx="40" cy="41" r="18" fill="#f8d2b4"/><path d="M22 38Q22 20 40 19Q58 20 58 38Q50 28 28 32Z" fill="#592e1b" stroke="none"/>
<path d="M19 32Q38 9 61 28Q48 24 23 33Z" fill="#822720"/><circle cx="58" cy="22" r="4" fill="#e8ba55"/>
<circle cx="33" cy="41" r="2.7" fill="#26140a" stroke="none"/><circle cx="47" cy="41" r="2.7" fill="#26140a" stroke="none"/>
<path d="M29 35Q33 32 37 35M43 35Q47 32 51 35M34 50Q41 55 47 49" fill="none" stroke-linecap="round"/>`,
  ],
  spin: [
    '#d4e5f7',
    `<path d="M12 80Q18 55 40 55Q62 55 68 80Z" fill="#254c75"/><polygon points="40,56 31,72 49,72" fill="#d99d34"/>
<circle cx="40" cy="41" r="18.5" fill="#f5ceae"/><path d="M20 30Q40 12 60 30L64 35H16Z" fill="#496582"/>
<rect x="24" y="27" width="32" height="5" rx="2" fill="#d9a13a" stroke="none"/>
<circle cx="32.5" cy="41" r="6" fill="#fff9e6" stroke="#c78e28"/><circle cx="47.5" cy="41" r="6" fill="#fff9e6" stroke="#c78e28"/>
<line x1="38.5" y1="41" x2="41.5" y2="41" stroke="#c78e28"/>
<circle cx="32.5" cy="41" r="2.3" fill="#201208" stroke="none"/><circle cx="47.5" cy="41" r="2.3" fill="#201208" stroke="none"/>
<path d="M31 51Q40 48 49 51Q44 56 40 53.5Q36 56 31 51Z" fill="#693e22"/>`,
  ],
  tint: [
    '#f9e7be',
    `<path d="M12 80Q18 56 40 56Q62 56 68 80Z" fill="#bd761c"/>
<circle cx="29" cy="67" r="3.4" fill="#c93b2b" stroke="none"/><circle cx="40" cy="70" r="3.4" fill="#2d7a5b" stroke="none"/><circle cx="51" cy="67" r="3.4" fill="#2b6d96" stroke="none"/>
<circle cx="40" cy="41" r="18" fill="#f9d7ba"/><path d="M21 40Q20 19 40 18Q60 19 59 40Q52 27 40 27Q28 27 21 40Z" fill="#9c4124"/>
<path d="M52 23L68 10" stroke="#2d7a5b" stroke-width="4" stroke-linecap="round"/>
<circle cx="33" cy="41" r="2.6" fill="#26140a" stroke="none"/><circle cx="47" cy="41" r="2.6" fill="#26140a" stroke="none"/>
<path d="M35 50Q40 55 45 50" fill="none" stroke="#6d2e20" stroke-linecap="round"/>`,
  ],
  double: [
    '#d2ecdf',
    `<path d="M12 80Q18 56 40 56Q62 56 68 80Z" fill="#25634a"/><rect x="35" y="57" width="10" height="20" fill="#f7ead0"/>
<circle cx="40" cy="41" r="18" fill="#efd0b4"/>
<rect x="25" y="14" width="30" height="15" rx="3" fill="#35403a"/><rect x="18" y="28" width="44" height="5.5" rx="2.5" fill="#35403a"/>
<rect x="25" y="24" width="30" height="3.5" fill="#d8a238" stroke="none"/>
<circle cx="33" cy="41" r="2.6" fill="#201208" stroke="none"/><circle cx="47" cy="41" r="2.6" fill="#201208" stroke="none"/>
<circle cx="47" cy="41" r="6.4" fill="none" stroke="#d8a238" stroke-width="2.4"/>
<path d="M35 51Q40 53.5 45 50" fill="none" stroke="#5e3120" stroke-linecap="round"/>`,
  ],
};

export function renderApprenticePortrait(id, size = 56) {
  const [bg, inner] = ART[id] || ART.double;
  return wrapSvg(size, bg, inner);
}
