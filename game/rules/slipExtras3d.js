export function cloneMatColor(mesh, hex, textures, variant = 0) {
  if (!mesh || !mesh.material) return;
  const mat = mesh.material.clone();
  const roofs = textures ? [textures.roofOchre, textures.roofTerracotta, textures.roofCopper] : [];
  const isRoofTex = mat.map && (mat.map === textures?.roofSlate || roofs.includes(mat.map));
  if (isRoofTex) {
    const alts = roofs.filter((t) => t && t !== mat.map);
    mat.map = alts[variant % alts.length] || textures.roofOchre;
    mat.color.setHex(0xffffff);
  } else {
    mat.color.setHex(hex);
  }
  mesh.material = mat;
}

export function setEmissiveGlow(mesh, lit) {
  if (!mesh || !mesh.material) return;
  const mat = mesh.material.clone();
  if (lit) {
    mat.color.setHex(0xffefc2);
    mat.emissive.setHex(0xffa928);
    mat.emissiveIntensity = 1.5;
  } else {
    mat.color.setHex(0x4b5866);
    mat.emissive.setHex(0x000000);
    mat.emissiveIntensity = 0;
  }
  mesh.material = mat;
}

export function addGildedFinial(THREE, root, yOffset, hex) {
  const finial = new THREE.Group();
  const gold = new THREE.MeshStandardMaterial({ color: 0xf5c84e, roughness: 0.28, metalness: 0.58 });
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.5, 8), gold);
  stem.position.y = 0.25;
  const lantern = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.32, 0),
    new THREE.MeshStandardMaterial({ color: 0xd62824, emissive: 0x8a1410, emissiveIntensity: 0.45, roughness: 0.25 }),
  );
  lantern.position.y = 0.56;
  lantern.castShadow = true;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.05, 8, 16), gold);
  ring.position.y = 0.56;
  finial.add(stem, lantern, ring);
  finial.position.set(0, yOffset, 0);
  root.add(finial);
}

export function addShadowObelisk(THREE, root) {
  const pillar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.16, 2.35, 10),
    new THREE.MeshStandardMaterial({ color: 0x8f3a2b, roughness: 0.55 }),
  );
  pillar.position.set(0.28, 1.18, 0.18);
  pillar.castShadow = true;
  root.add(pillar);
}

export function addMirrorCrest(THREE, root, yOffset) {
  const crest = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.26, 0),
    new THREE.MeshStandardMaterial({ color: 0x2c8c58, roughness: 0.35, metalness: 0.35 }),
  );
  crest.position.set(-0.28, yOffset, 0.25);
  crest.castShadow = true;
  root.add(crest);
}
