// All 18 named woodblock Slip Kinds, Imp affinities, crisp captions, and specimen props.

const SPECS = [
  ['OMITTED', 'pip', '#8f3028', 'Detail scraped clean away', 'cat'],
  ['EXTRA', 'cob', '#456a41', 'Extra ornament on proof', 'lantern'],
  ['TINTED', 'wren', '#2b6a7a', 'Wrong ink pot colour', 'awning'],
  ['TURNED', 'bram', '#8b5724', 'Faces the opposite way', 'vane'],
  ['COUNTED', 'cob', '#9c6c1f', 'Stripes or hoops changed', 'awning'],
  ['MIRRORED', 'bram', '#6b428a', 'Flipped left to right', 'moon'],
  ['NUMERAL', 'cob', '#38577a', 'Engraved year altered', 'transom'],
  ['CLOCK', 'bram', '#7a4822', 'Dial hands crept forward', 'clock'],
  ['PATTERN', 'wren', '#7a345d', 'Banner weave re-cut', 'banner'],
  ['SHADOW', 'pip', '#474c5e', 'Cast shadow flipped side', 'flowerpot'],
  ['SHAPE', 'wren', '#2f6d5d', 'Window arch changed cut', 'window'],
  ['SHIFTED', 'bram', '#805232', 'Prop slid off register', 'boat'],
  ['SIZED', 'cob', '#5c6626', 'Vessel shrank on proof', 'wateringCan'],
  ['SWAPPED', 'wren', '#9c4b2c', 'Blossoms swapped hue', 'flowerpot'],
  ['TILTED', 'bram', '#7c5c26', 'Board hangs visibly askew', 'sign'],
  ['LIT', 'pip', '#b0781f', 'Lamp wick snuffed dark', 'beacon'],
  ['SIGNAGE', 'pip', '#543c70', 'Shop monogram altered', 'sign'],
  ['WEATHER', 'wren', '#2e5d75', 'Chimney smoke turned wind', 'chimney'],
];

export const SLIP_KINDS = SPECS.map(([id, imp, color, summary, sampleProp]) => ({
  id,
  label: id,
  imp,
  color,
  summary,
  sampleProp,
}));

export const SLIP_KIND_MAP = Object.fromEntries(SLIP_KINDS.map((k) => [k.id, k]));

export function getSlipKind(id) {
  return SLIP_KIND_MAP[id] || SLIP_KINDS[0];
}
