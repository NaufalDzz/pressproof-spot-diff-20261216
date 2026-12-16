import {
  addGildedFinial,
  addMirrorCrest,
  addShadowObelisk,
  cloneMatColor,
  setEmissiveGlow,
} from './slipExtras3d.js';

const RIVAL_HEX = [0x1f7a8c, 0xc93b2b, 0xd89b1c, 0x2c8c58, 0x7a3e8c, 0xd96b27];

export function applySlipToProp3D(THREE, textures, entry, slip) {
  if (!entry || !entry.root) return;
  const { root, parts = {} } = entry;
  const hex = entry.colorAlt || RIVAL_HEX[(slip.index + slip.variant) % RIVAL_HEX.length];
  const primary = parts.accent || parts.roof || parts.body || root.children[0];

  if (slip.kind === 'MISSING') {
    root.visible = false;
  } else if (slip.kind === 'EXTRA') {
    addGildedFinial(THREE, root, parts.extraY ?? 0.32, hex);
  } else if (slip.kind === 'RECOLORED' || slip.kind === 'SWAPPED') {
    cloneMatColor(primary, hex, textures, slip.variant);
    if (parts.secondary) cloneMatColor(parts.secondary, 0xf2c94c);
  } else if (slip.kind === 'TURNED') {
    root.rotation.y += Math.PI * 0.72;
  } else if (slip.kind === 'TILTED') {
    root.rotation.z += 0.44;
    root.rotation.x += 0.14;
  } else if (slip.kind === 'SCALED') {
    root.scale.multiplyScalar(slip.variant % 2 === 0 ? 1.38 : 0.64);
  } else if (slip.kind === 'MOVED') {
    const dx = (slip.variant % 2 === 0 ? 1 : -1) * 0.56;
    const dz = slip.index % 2 === 0 ? 0.36 : -0.36;
    root.position.x += dx;
    root.position.z += dz;
    slip.copyOffset = [dx, 0, dz];
  } else if (slip.kind === 'CLOCK_HANDS') {
    if (parts.hourHand) parts.hourHand.rotation.z = -Math.PI * 0.52;
    if (parts.minuteHand) parts.minuteHand.rotation.z = Math.PI * 0.5;
    if (parts.clockRim) cloneMatColor(parts.clockRim, 0xc93b2b);
  } else if (slip.kind === 'OPEN_SHUT') {
    if (parts.shutterL) {
      parts.shutterL.rotation.y = -1.5;
      parts.shutterL.scale.set(1.55, 1.5, 1.55);
      cloneMatColor(parts.shutterL, 0xe03a28);
    }
    if (parts.shutterR) {
      parts.shutterR.rotation.y = 1.5;
      parts.shutterR.scale.set(1.55, 1.5, 1.55);
      cloneMatColor(parts.shutterR, 0xe03a28);
    }
    if (parts.door) {
      parts.door.rotation.y = 1.25;
      parts.door.scale.set(1.3, 1.25, 1.3);
      setEmissiveGlow(parts.door, true);
    }
  } else if (slip.kind === 'COUNTED') {
    if (parts.countToggle) parts.countToggle.visible = !parts.countToggle.visible;
    else addGildedFinial(THREE, root, 0.24, 0x2c8c58);
  } else if (slip.kind === 'PATTERN') {
    const t = parts.awning || parts.roof || parts.accent;
    if (t && textures?.stripesAlt) {
      const m = t.material.clone();
      m.map = textures.stripesAlt;
      m.color.setHex(0xffffff);
      t.material = m;
    } else cloneMatColor(t, hex);
  } else if (slip.kind === 'FLAG_DIR') {
    if (parts.flag) {
      parts.flag.rotation.y += Math.PI;
      cloneMatColor(parts.flagMesh || parts.flag.children[0], 0xd9483b);
    } else root.rotation.y += Math.PI;
  } else if (slip.kind === 'SMOKE_STEAM') {
    if (parts.smoke) parts.smoke.visible = !parts.smoke.visible;
    else addGildedFinial(THREE, root, 0.85, 0xf7f2e8);
  } else if (slip.kind === 'LANTERN_LIT') {
    const nextLit = !entry.initiallyLit;
    setEmissiveGlow(parts.lampGlow || parts.windowGlow || parts.accent, nextLit);
    if (parts.lightPool) parts.lightPool.visible = nextLit;
  } else if (slip.kind === 'HEIGHT_TIER') {
    root.scale.y *= 1.38;
  } else if (slip.kind === 'ROOF_PITCH') {
    if (parts.roof) {
      parts.roof.scale.y *= 1.55;
      cloneMatColor(parts.roof, hex, textures, slip.variant);
    } else root.scale.y *= 1.32;
  } else if (slip.kind === 'BACK_HIDDEN') {
    cloneMatColor(primary, 0x217a6b, textures, slip.variant);
    addGildedFinial(THREE, root, parts.extraY ?? 0.55, 0xf6c952);
  } else if (slip.kind === 'SHADOW_CAST') {
    addShadowObelisk(THREE, root);
  } else if (slip.kind === 'MIRROR_BENCH') {
    addMirrorCrest(THREE, root, parts.extraY ?? 0.8);
  }
}
