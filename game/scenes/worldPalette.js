// Rich 1890s storybook watercolor palettes and lighting moods for all 12 worlds.

export const INK = '#261a14';
export const INK_SOFT = 'rgba(38,26,20,0.55)';

const MOOD_ROWS = [
  ['daylight', '#4a7fa8', '#87b8d4', '#f3dfb6', '#2e5d7d', '#1c3b52', 'rgba(255,240,198,.14)', '#f9d87d', false, 0],
  ['morning', '#5f8bb0', '#a6c7d9', '#fbe2be', '#3e6e8a', '#24475c', 'rgba(255,224,174,.16)', '#fce39c', false, 0],
  ['golden', '#3c547c', '#b97b62', '#f7c572', '#3a4b63', '#212d40', 'rgba(255,194,102,.2)', '#ffda75', false, 14],
  ['dusk', '#25375c', '#6c5a75', '#e79e65', '#243c59', '#142538', 'rgba(248,170,88,.22)', '#ffda78', true, 34],
  ['amber', '#443b5e', '#9f6a56', '#f0b96b', '#324157', '#1c2636', 'rgba(246,182,92,.2)', '#ffe082', false, 18],
  ['rose', '#37446e', '#9a687c', '#f3b78b', '#314461', '#1b283b', 'rgba(246,175,134,.18)', '#ffe292', false, 22],
  ['twilight', '#182647', '#314672', '#7f728f', '#192b48', '#0f1b30', 'rgba(182,168,224,.16)', '#ffd46b', true, 56],
  ['gaslamp', '#0c242b', '#153d45', '#2d6366', '#103138', '#081b21', 'rgba(255,206,108,.24)', '#ffdc74', true, 48],
];

export const MOOD_SKIES = Object.fromEntries(MOOD_ROWS.map(([k, top, mid, horizon, waterTop, waterBot, ambientGlow, windowGlow, isNight, stars]) => [
  k, { top, mid, horizon, waterTop, waterBot, ambientGlow, windowGlow, isNight, stars },
]));

export const getMoodPalette = (mood) => MOOD_SKIES[mood] || MOOD_SKIES.dusk;

export const TINT_SWAPS = {
  crimson: ['#b83c32', '#2e7c7d'], teal: ['#2c7873', '#c44b3c'], ochre: ['#d69738', '#5d4a8e'],
  cobalt: ['#385f91', '#c76432'], sage: ['#4e7c55', '#b84b6a'], plum: ['#694473', '#cf9532'],
  amber: ['#f2be52', '#e36e82'], cream: ['#efe1c2', '#78a5ba'],
};

export const resolveTint = (key, tinted) => {
  const pair = TINT_SWAPS[key] || TINT_SWAPS.crimson;
  return tinted ? pair[1] : pair[0];
};
