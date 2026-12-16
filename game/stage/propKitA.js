import * as THREE from '../vendor/three.module.min.js';

export const boxG = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cylG = (rt, rb, h, s = 12) => new THREE.CylinderGeometry(rt, rb, h, s);
export const coneG = (r, h, s = 10) => new THREE.ConeGeometry(r, h, s);
export const sphG = (r, s = 10) => new THREE.SphereGeometry(r, s, Math.max(6, s - 2));

export function stdMat(opts) {
  return new THREE.MeshStandardMaterial({ roughness: 0.68, ...opts });
}

export function addMesh(parent, geo, mat, pos, cast = true) {
  const mesh = new THREE.Mesh(geo, mat);
  if (pos) mesh.position.set(pos[0], pos[1], pos[2]);
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export function buildClockTower(tex, isDusk, spireColor = 0x4c9180) {
  const root = new THREE.Group();
  const stone = stdMat({ map: tex.stoneMasonry, roughness: 0.76 });
  const trim = stdMat({ color: 0xb59870, roughness: 0.7 });
  const base = addMesh(root, boxG(1.68, 2.35, 1.68), stone, [0, 1.175, 0]);
  addMesh(root, boxG(1.9, 0.24, 1.9), trim, [0, 2.4, 0]);
  const belfry = addMesh(root, boxG(1.44, 1.4, 1.44), stone, [0, 3.18, 0]);
  addMesh(root, boxG(1.64, 0.16, 1.64), trim, [0, 3.88, 0]);

  const louver = stdMat({ color: 0x3b2a1c });
  addMesh(root, boxG(0.1, 0.68, 0.44), louver, [0.73, 3.16, 0], false);
  addMesh(root, boxG(0.1, 0.68, 0.44), louver, [-0.73, 3.16, 0], false);

  const roof = addMesh(root, coneG(1.24, 1.56, 4), stdMat({ map: tex.roofCopper, color: spireColor, roughness: 0.52 }), [0, 4.64, 0]);
  roof.rotation.y = Math.PI / 4;
  addMesh(root, cylG(0.03, 0.05, 0.65, 8), stdMat({ color: 0xd9a841, metalness: 0.6, roughness: 0.3 }), [0, 5.62, 0], false);

  const flag = new THREE.Group();
  flag.position.set(0, 5.75, 0);
  const flagMesh = addMesh(flag, boxG(0.48, 0.22, 0.04), stdMat({ color: 0xc93b2b }), [0.24, 0, 0]);
  root.add(flag);

  const clockRim = addMesh(root, cylG(0.56, 0.56, 0.1, 20), stdMat({ color: 0xc7963e, metalness: 0.55 }), [0, 3.22, 0.73], false);
  clockRim.rotation.x = Math.PI / 2;

  const dialMat = stdMat({ map: tex.clockFace, emissive: isDusk ? 0xffc66b : 0, emissiveIntensity: isDusk ? 0.18 : 0, roughness: 0.35 });
  const dial = addMesh(root, new THREE.CircleGeometry(0.49, 20), dialMat, [0, 3.22, 0.79], false);
  const backDial = dial.clone();
  backDial.rotation.y = Math.PI;
  backDial.position.z = -0.79;
  root.add(backDial);

  const handMat = stdMat({ color: 0x22160c, roughness: 0.4 });
  addMesh(root, boxG(0.06, 0.28, 0.03), handMat, [0.08, 3.3, -0.81], false).rotation.z = -0.55;
  addMesh(root, boxG(0.05, 0.36, 0.03), handMat, [-0.08, 3.32, -0.82], false).rotation.z = 0.75;

  const hourHand = new THREE.Group();
  hourHand.position.set(0, 3.22, 0.81);
  addMesh(hourHand, boxG(0.07, 0.26, 0.03), handMat, [0, 0.11, 0], false);
  hourHand.rotation.z = 0.6;
  const minuteHand = new THREE.Group();
  minuteHand.position.set(0, 3.22, 0.83);
  addMesh(minuteHand, boxG(0.05, 0.38, 0.03), handMat, [0, 0.16, 0], false);
  minuteHand.rotation.z = -0.55;
  root.add(hourHand, minuteHand);

  return {
    root,
    occluders: [base, belfry, roof],
    parts: { roof, body: base, clockRim, hourHand, minuteHand, flag, flagMesh, extraY: 3.95 },
  };
}

export function buildCottage(tex, opts) {
  const { w = 1.45, h = 1.15, d = 1.18, roofTex, roofColor = 0xffffff, isDusk = false, hasSmoke = true } = opts;
  const root = new THREE.Group();
  const wallMat = stdMat({ map: isDusk ? tex.plasterDusk : tex.plasterDay, emissive: isDusk ? 0xffb24c : 0, emissiveIntensity: isDusk ? 0.36 : 0, roughness: 0.78 });
  const body = addMesh(root, boxG(w, h, d), wallMat, [0, h * 0.5, 0]);
  const roof = addMesh(root, coneG(Math.max(w, d) * 0.78, h * 0.82, 4), stdMat({ map: roofTex || tex.roofTerracotta, color: roofColor }), [0, h + h * 0.39, 0]);
  roof.rotation.y = Math.PI / 4;

  const door = addMesh(root, boxG(0.38, 0.58, 0.09), stdMat({ color: 0x6c3e22 }), [0, 0.29, d * 0.5 + 0.03], false);
  const sMat = stdMat({ color: 0x2f6856 });
  const shutterL = addMesh(root, boxG(0.24, 0.44, 0.07), sMat, [-w * 0.26, h * 0.62, d * 0.5 + 0.04], false);
  const shutterR = addMesh(root, boxG(0.24, 0.44, 0.07), sMat, [w * 0.26, h * 0.62, d * 0.5 + 0.04], false);
  addMesh(root, boxG(0.24, 0.64, 0.24), stdMat({ map: tex.brick }), [w * 0.26, h + 0.56, -d * 0.12]);

  const smoke = new THREE.Group();
  smoke.position.set(w * 0.26, h + 0.98, -d * 0.12);
  const puffMat = stdMat({ color: 0xf9f3e8, roughness: 0.9 });
  for (let i = 0; i < 3; i += 1) {
    addMesh(smoke, sphG(0.14 + i * 0.05, 8), puffMat, [i * 0.12, i * 0.24, -i * 0.06], false);
  }
  smoke.visible = hasSmoke;
  root.add(smoke);

  return {
    root,
    occluders: [body, roof],
    parts: { body, roof, door, shutterL, shutterR, smoke, windowGlow: body, extraY: h + 0.95 },
  };
}
