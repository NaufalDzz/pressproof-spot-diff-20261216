import * as THREE from '../vendor/three.module.min.js';
import { addMesh, boxG, coneG, cylG, sphG, stdMat } from './propKitA.js';

export function buildMarketStall(tex, stripeTex, crateColor = 0xc6883e) {
  const root = new THREE.Group();
  const wood = stdMat({ color: 0x6f4324 });
  const counter = addMesh(root, boxG(1.15, 0.44, 0.64), wood, [0, 0.22, 0]);
  for (const [px, pz] of [[-0.5, -0.26], [0.5, -0.26], [-0.5, 0.26], [0.5, 0.26]]) {
    addMesh(root, cylG(0.035, 0.04, 0.98, 8), wood, [px, 0.54, pz]);
  }
  const awning = addMesh(root, boxG(1.28, 0.12, 0.88), stdMat({ map: stripeTex || tex.stripesCrimson }), [0, 1.04, 0.02]);
  awning.rotation.x = 0.24;
  const countToggle = new THREE.Group();
  countToggle.position.set(0.56, 0, 0.54);
  addMesh(countToggle, boxG(0.4, 0.4, 0.36), stdMat({ color: crateColor }), [0, 0.2, 0]);
  addMesh(countToggle, sphG(0.18, 8), stdMat({ color: 0xf4c44e }), [0, 0.46, 0], false);
  root.add(countToggle);
  addMesh(root, sphG(0.17, 10), stdMat({ color: 0xd9483b }), [-0.24, 0.52, 0.04], false);
  return { root, parts: { awning, accent: awning, body: counter, countToggle, extraY: 1.15 } };
}

export function buildFountain(tex) {
  const root = new THREE.Group();
  const stone = stdMat({ color: 0xd8cdb8 });
  const rim = addMesh(root, cylG(0.86, 0.94, 0.28, 16), stone, [0, 0.14, 0]);
  addMesh(root, cylG(0.74, 0.74, 0.08, 16), stdMat({ map: tex.water, roughness: 0.22 }), [0, 0.25, 0], false);
  addMesh(root, cylG(0.16, 0.22, 0.78, 10), stone, [0, 0.56, 0]);
  const bowl = addMesh(root, cylG(0.42, 0.18, 0.2, 12), stone, [0, 0.92, 0]);
  const spray = addMesh(root, coneG(0.16, 0.34, 10), stdMat({ color: 0xb7ecff, roughness: 0.2 }), [0, 1.18, 0], false);
  return { root, parts: { accent: bowl, body: rim, secondary: spray, extraY: 1.25 } };
}

export function buildTree(style = 'round', leafColor = 0x5f9143) {
  const root = new THREE.Group();
  const trunk = addMesh(root, cylG(0.08, 0.13, 0.62, 8), stdMat({ color: 0x6b4426, roughness: 0.85 }), [0, 0.31, 0]);
  const leafMat = stdMat({ color: leafColor, roughness: 0.78 });
  const hiMat = stdMat({ color: leafColor, roughness: 0.72 });
  hiMat.color.offsetHSL(0.02, 0.06, 0.08);
  let accent;
  if (style === 'cypress') {
    accent = addMesh(root, coneG(0.34, 1.44, 10), leafMat, [0, 1.08, 0]);
  } else if (style === 'pine') {
    for (let i = 0; i < 3; i += 1) {
      const c = addMesh(root, coneG(0.5 - i * 0.1, 0.58, 9), i === 2 ? hiMat : leafMat, [0, 0.72 + i * 0.36, 0]);
      if (i === 0) accent = c;
    }
  } else {
    accent = addMesh(root, new THREE.DodecahedronGeometry(0.38, 1), leafMat, [-0.14, 0.82, 0.08]);
    addMesh(root, new THREE.DodecahedronGeometry(0.34, 1), hiMat, [0.18, 0.94, -0.06]);
    addMesh(root, new THREE.DodecahedronGeometry(0.28, 1), hiMat, [0.02, 1.12, 0.08]);
  }
  return { root, parts: { accent, body: trunk, extraY: 1.4 } };
}

export function buildStreetLamp(isDusk, litOverride) {
  const lit = litOverride !== undefined ? litOverride : isDusk;
  const root = new THREE.Group();
  const iron = stdMat({ color: 0x2f3136, roughness: 0.45, metalness: 0.65 });
  const pole = addMesh(root, cylG(0.045, 0.08, 1.45, 8), iron, [0, 0.725, 0]);
  const lampGlow = addMesh(
    root,
    new THREE.OctahedronGeometry(0.2, 0),
    stdMat({ color: lit ? 0xfff0be : 0x8ea0aa, emissive: lit ? 0xffa629 : 0, emissiveIntensity: lit ? 1.7 : 0, roughness: 0.22 }),
    [0, 1.56, 0],
    false,
  );
  addMesh(root, coneG(0.24, 0.18, 6), iron, [0, 1.76, 0], false);
  const lightPool = addMesh(
    root,
    new THREE.CircleGeometry(1.12, 20),
    new THREE.MeshBasicMaterial({ color: 0xffbc4d, transparent: true, opacity: isDusk ? 0.44 : 0.28 }),
    [0, 0.03, 0],
    false,
  );
  lightPool.rotation.x = -Math.PI / 2;
  lightPool.visible = lit;
  return { root, initiallyLit: lit, parts: { lampGlow, lightPool, accent: lampGlow, body: pole, extraY: 1.8 } };
}

export function buildPosternArch(tex, isDusk) {
  const root = new THREE.Group();
  const stone = stdMat({ map: tex.stoneMasonry, roughness: 0.76 });
  addMesh(root, boxG(0.32, 1.32, 0.34), stone, [-0.5, 0.66, 0]);
  addMesh(root, boxG(0.32, 1.32, 0.34), stone, [0.5, 0.66, 0]);
  const lintel = addMesh(root, boxG(1.44, 0.38, 0.44), stone, [0, 1.4, 0]);
  const clockRim = addMesh(root, cylG(0.35, 0.35, 0.08, 18), stdMat({ color: 0x5c371b, metalness: 0.45 }), [0, 1.44, -0.22], false);
  clockRim.rotation.x = Math.PI / 2;
  const dial = addMesh(root, new THREE.CircleGeometry(0.29, 18), stdMat({ map: tex.clockFace, emissive: isDusk ? 0xffc66b : 0, emissiveIntensity: isDusk ? 0.24 : 0 }), [0, 1.44, -0.27], false);
  dial.rotation.y = Math.PI;
  const handMat = stdMat({ color: 0x20130a, roughness: 0.35 });
  const hourHand = new THREE.Group();
  hourHand.position.set(0, 1.44, -0.29);
  addMesh(hourHand, boxG(0.055, 0.16, 0.02), handMat, [0, 0.07, 0], false);
  hourHand.rotation.z = 0.62;
  const minuteHand = new THREE.Group();
  minuteHand.position.set(0, 1.44, -0.31);
  addMesh(minuteHand, boxG(0.04, 0.23, 0.02), handMat, [0, 0.1, 0], false);
  minuteHand.rotation.z = -0.58;
  root.add(hourHand, minuteHand);
  const pennant = new THREE.Group();
  pennant.position.set(0, 1.84, 0);
  const flagMesh = addMesh(pennant, boxG(0.5, 0.24, 0.05), stdMat({ color: 0xc93b2b }), [0.25, 0, 0]);
  root.add(pennant);
  return { root, parts: { accent: clockRim, body: lintel, flag: pennant, flagMesh, clockRim, hourHand, minuteHand, extraY: 1.98 } };
}
