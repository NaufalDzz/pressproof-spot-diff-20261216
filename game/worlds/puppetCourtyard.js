import { addMesh, boxG, coneG, stdMat } from '../stage/propKitA.js';
import { defineWorld, frontRingRows, mountProp, rearRows } from './worldHelpers.js';

function buildPuppetStage(THREE, tex) {
  const root = new THREE.Group();
  const frameMat = stdMat({ color: 0xd4a23e, metalness: 0.45 });
  const velvet = stdMat({ color: 0xa12838 });
  const backBox = addMesh(root, boxG(2.1, 2.2, 1.35), stdMat({ color: 0xf0d6ad }), [0, 1.1, 0]);
  addMesh(root, boxG(1.42, 1.65, 0.08), stdMat({ color: 0xffe49e, emissive: 0xe0a126, emissiveIntensity: 0.55 }), [0, 1.05, 0.69], false);
  const drapeL = addMesh(root, boxG(0.42, 1.95, 0.2), velvet, [-0.82, 1.1, 0.72], false);
  addMesh(root, boxG(0.42, 1.95, 0.2), velvet, [0.82, 1.1, 0.72], false);
  addMesh(root, boxG(2.26, 0.38, 0.3), frameMat, [0, 2.25, 0.72], false);
  const roof = addMesh(root, coneG(1.55, 1.08, 4), stdMat({ map: tex.roofTerracotta, color: 0xd9483b }), [0, 2.88, 0]);
  roof.rotation.y = Math.PI / 4;
  const flag = new THREE.Group();
  flag.position.set(0, 3.55, 0);
  const flagMesh = addMesh(flag, boxG(0.5, 0.22, 0.04), frameMat, [0.25, 0, 0]);
  root.add(flag);
  return { root, occluders: [backBox, roof], parts: { accent: drapeL, roof, body: backBox, flag, flagMesh, extraY: 3.7 } };
}

export const PUPPET_WORLD = defineWorld({
  id: 'puppet-courtyard',
  index: 11,
  name: 'Grand Puppet Theatre Courtyard',
  shortName: 'Puppet Courtyard',
  subtitle: 'Gilded stage, velvet drapes & puppets',
  nouns: ['Curtain', 'Overture', 'Marionette', 'Encore'],
  deckHex: 0xf2e4cf,
  rows: [
    ['proscenium', 'puppet theatre stage', 'custom', 0, 2.35, -0.05, 0.05, 0, ['RECOLORED', 'ROOF_PITCH', 'HEIGHT_TIER', 'FLAG_DIR']],
    ['jester', 'lead marionette', 'person', -0.95, 0.55, 2.25, 0.1, 0, 'boat', 0xc93b2b, 0xf2c94c],
    ...frontRingRows({
      stall: 'playbill kiosk', stripes: 'stripesCrimson', house: 'costume workshop', roof: 'roofSlate',
      cart: 'marionette cart', cartHex: 0x7a3e8c, lamp: 'footlight lamp', person: 'courtyard patron', coat: 0x2b5f8f, hat: 0xd96b27,
      casks: 'scenery trunks', banner: 'gilded play banner', flagHex: 0xa12838, tree: 'courtyard linden', treeHex: 0x62994a, bench: 'velvet bench', benchHex: 0x8c2d3b,
    }),
    ...rearRows({
      arch: 'stage door arch', house: 'carver workshop', roof: 'roofTerracotta', stall: 'mask painter stall', stripes: 'stripesCobalt',
      casks: 'backstage crates', lamp: 'dressing lamp', tree: 'back cypress',
    }),
  ],
  setup(ctx, THREE, tex, _ed, _dusk, specs) {
    mountProp(ctx, specs[0], buildPuppetStage(THREE, tex), 0, -0.05, 0.05);
  },
});
