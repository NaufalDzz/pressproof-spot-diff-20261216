const RAW_KINDS = [
  ['MISSING', 'Missing', '−', '#b83c30', '#fcebe7', 'pinch', 'Carved prop vanished from the copy'],
  ['EXTRA', 'Extra', '+', '#2d7a5b', '#e7f5ee', 'double', 'Extra miniature piece added on copy'],
  ['RECOLORED', 'Recolored', '◐', '#c25a24', '#fdf0e6', 'tint', 'Roof, awning, or tunic repainted'],
  ['TURNED', 'Turned', '↻', '#2d5c8c', '#e7f0fa', 'spin', 'Prop rotated ninety or more degrees'],
  ['TILTED', 'Tilted', '∠', '#8c4b7e', '#f7ebf4', 'spin', 'Post, tower, or crate leans askew'],
  ['SWAPPED', 'Swapped', '⇄', '#9e621c', '#fbf2e3', 'double', 'Paired props traded color or trim'],
  ['SCALED', 'Scaled', '⤢', '#38767d', '#e7f4f5', 'double', 'Piece carved noticeably larger/smaller'],
  ['MOVED', 'Moved', '➜', '#586e2b', '#eef4e4', 'pinch', 'Piece slid sideways across the plaza'],
  ['CLOCK_HANDS', 'Clock Hands', '◷', '#a13044', '#fbe9ec', 'spin', 'Clock dial hands set to a new hour'],
  ['OPEN_SHUT', 'Open / Shut', '◫', '#744b2f', '#f4ece5', 'pinch', 'Shutters or door swung open or shut'],
  ['COUNTED', 'Counted', '⋮', '#2c6c78', '#e6f2f5', 'double', 'Crates, barrels, or birds changed count'],
  ['PATTERN', 'Pattern', '▤', '#b34c3a', '#fceded', 'tint', 'Awning or canopy stripe weave swapped'],
  ['FLAG_DIR', 'Flag Wind', '⚑', '#3b5791', '#e9eef9', 'spin', 'Pennant or vane faces opposite wind'],
  ['SMOKE_STEAM', 'Smoke Plume', '☁', '#686b73', '#eff0f2', 'pinch', 'Chimney plume halted or cleared'],
  ['LANTERN_LIT', 'Lantern Lit', '✦', '#b87d14', '#fcf5df', 'tint', 'Lamp or window glowing amber vs dark'],
  ['HEIGHT_TIER', 'Height Tier', '⇕', '#6c4987', '#f2ecf8', 'double', 'Tower story raised taller on copy'],
  ['ROOF_PITCH', 'Roof Pitch', '⌂', '#9e3f2e', '#faeae7', 'tint', 'Gable spire or dome cap reshaped'],
  ['BACK_HIDDEN', 'Back Hidden', '⟲', '#215f63', '#e4f2f2', 'spin', 'Tucked round back behind landmark'],
  ['SHADOW_CAST', 'Shadow Cast', '◧', '#5e4b34', '#f3ede5', 'pinch', 'Tall post casts a rival ground shadow'],
  ['MIRROR_BENCH', 'Mirror Quirk', '⧓', '#475987', '#eaeef7', 'double', 'Ornament flipped on mirrored bench'],
];

export const SLIP_KINDS = RAW_KINDS.map((k) => ({
  id: k[0],
  label: k[1],
  glyph: k[2],
  tone: k[3],
  tint: k[4],
  family: k[5],
  summary: k[6],
}));

export const SLIP_KIND_MAP = Object.fromEntries(SLIP_KINDS.map((kind) => [kind.id, kind]));

export function getSlipKind(id) {
  return SLIP_KIND_MAP[id] || SLIP_KINDS[0];
}
