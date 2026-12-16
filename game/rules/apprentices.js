const RAW_APP = [
  ['pinch', 'Pippa Pinch', 'omits, slides & shuts', '"Nobody misses one little chimney puff!"', '#b83c30', '#fdf2ee', 'MISSING MOVED OPEN_SHUT SMOKE_STEAM SHADOW_CAST'],
  ['spin', 'Barnaby Spin', 'turns, tilts & hides back', '"If they never turn the plinth, it never happened!"', '#2d5c8c', '#eef4fb', 'TURNED TILTED CLOCK_HANDS FLAG_DIR BACK_HIDDEN'],
  ['tint', 'Tamsin Tint', 'tints, stripes & lamps', '"Cobalt looked far livelier than boring brick!"', '#b87d14', '#fcf6e8', 'RECOLORED PATTERN LANTERN_LIT ROOF_PITCH'],
  ['double', 'Oswin Double', 'adds, counts & scales', '"Two crates look tidier than three, surely?"', '#2d7a5b', '#ebf6f0', 'EXTRA SWAPPED SCALED COUNTED HEIGHT_TIER MIRROR_BENCH'],
];

export const APPRENTICES = RAW_APP.map((a) => ({
  id: a[0],
  name: a[1],
  shortName: a[1],
  specialty: a[2],
  motto: a[3],
  accent: a[4],
  cardBg: a[5],
  kinds: a[6].split(' '),
}));

export function getApprenticeById(id) {
  return APPRENTICES.find((a) => a.id === id) || APPRENTICES[0];
}

export function computeEvidencePips(slips, foundIds) {
  const counts = Object.fromEntries(APPRENTICES.map((a) => [a.id, 0]));
  for (const slip of slips) {
    if (!foundIds.has(slip.id)) continue;
    const owner = APPRENTICES.find((a) => a.kinds.includes(slip.kind));
    if (owner) counts[owner.id] = Math.min(4, counts[owner.id] + 1);
  }
  return counts;
}
