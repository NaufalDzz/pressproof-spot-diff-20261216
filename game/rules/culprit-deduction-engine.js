const ROWS = [
  ['pippa', 'Pippa Pinch', 'omits, slides & shuts', 'Pinches props away and clicks shutters shut behind your back!', ['omitted', 'slid', 'shutters-shut', 'smoke-stopped', 'lifted']],
  ['barnaby', 'Barnaby Spin', 'turns, tilts & hides back', 'Turns props round and tucks slips behind the quay!', ['turned', 'tilted', 'clock-hands', 'pennant-wind', 'shadow-cast']],
  ['tamsin', 'Tamsin Tint', 'tints, stripes & lamps', 'Repaints awnings, swaps roof tiles, and shifts lamps!', ['recolored', 'striped', 'lantern-lit', 'roof-swapped', 'sign-inverted']],
  ['oswin', 'Oswin Double', 'adds, counts & mirrors', 'Slips extra wares onto the bench and mirrors signs!', ['added', 'count-changed', 'scaled', 'mirrored', 'stretched']],
];

export const GUILD_APPRENTICES = ROWS.map(([id, name, specialty, quote, signatureKinds]) => ({
  id, name, shortName: name.split(' ')[0], specialty, quote, signatureKinds,
}));

export const pickGuiltyApprentice = (seed, forcedId = null) => (
  forcedId ? GUILD_APPRENTICES.find((a) => a.id === forcedId) || GUILD_APPRENTICES[1] : GUILD_APPRENTICES[seed % GUILD_APPRENTICES.length]
);

export function evaluateSuspectLineup(found, guiltyId, forcedCleared = null) {
  const counts = Object.fromEntries(GUILD_APPRENTICES.map((a) => [a.id, 0]));
  for (const s of found) for (const a of GUILD_APPRENTICES) if (a.signatureKinds.includes(s.kind)) counts[a.id] += 1;
  const cleared = new Set(forcedCleared || []);
  if (!forcedCleared && found.length >= 3) {
    const ranked = GUILD_APPRENTICES.filter((a) => a.id !== guiltyId).sort((a, b) => counts[a.id] - counts[b.id]);
    ranked.slice(0, found.length >= 5 ? 2 : 1).forEach((a) => cleared.add(a.id));
  }
  return GUILD_APPRENTICES.map((a) => ({ ...a, evidenceCount: counts[a.id], cleared: cleared.has(a.id), isGuilty: a.id === guiltyId }));
}

export const getApprenticeById = (id) => GUILD_APPRENTICES.find((a) => a.id === id) || GUILD_APPRENTICES[1];
