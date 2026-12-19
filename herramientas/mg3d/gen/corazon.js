  const s = new THREE.Shape(); s.moveTo(0, -0.9); s.bezierCurveTo(-0.2, -0.65, -1.05, -0.2, -1.05, 0.35); s.bezierCurveTo(-1.05, 0.85, -0.55, 1.05, -0.3, 1.0); s.bezierCurveTo(-0.1, 0.95, 0, 0.75, 0, 0.62); s.bezierCurveTo(0, 0.75, 0.1, 0.95, 0.3, 1.0); s.bezierCurveTo(0.55, 1.05, 1.05, 0.85, 1.05, 0.35); s.bezierCurveTo(1.05, -0.2, 0.2, -0.65, 0, -0.9);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.4, bevelEnabled: true, bevelThickness: 0.25, bevelSize: 0.18, bevelSegments: 10, curveSegments: 48 }); geo.center();
  const cor = new THREE.Mesh(geo, plano(0xE0263E, { roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.05, emissive: 0x5A0010, emissiveIntensity: 0.3 })); cor.scale.setScalar(0.8); scene.add(cor);
  const ecg = []; [[-4, 0], [-2.2, 0], [-1.9, 0.5], [-1.6, -0.7], [-1.3, 1.1], [-1.0, -0.2], [-0.8, 0]].forEach(([x, y]) => ecg.push(new THREE.Vector3(x, y * 0.8, 0)));
  const lin = lineaLuz(ecg, { radio: 0.03, tension: 0 }); scene.add(lin);
  const ecg2 = [[0.8, 0], [1.0, 0.3], [1.2, -0.3], [1.4, 0], [4, 0]].map(([x, y]) => new THREE.Vector3(x, y * 0.8, 0)); const lin2 = lineaLuz(ecg2, { radio: 0.03, tension: 0 }); scene.add(lin2);
  const halo = sprite('halo'); halo.material.color = new THREE.Color(0xFF8A70); halo.position.z = -0.5; scene.add(halo);
  const dist = encuadre(6.6, 2.8);
  return (t) => {
    lin.dibuja(C.salidaCubica(k(t, 0, 0.45)));
    const e = C.reboteFuerte(k(t, 0.35, 0.75)); const lat = (x) => Math.exp(-((t - x) ** 2) / 0.003);
    cor.scale.setScalar(Math.max(0.001, 0.8 * e * (1 + 0.14 * lat(0.9) + 0.1 * lat(1.08) + 0.14 * lat(1.35)))); cor.visible = e > 0.001; cor.rotation.y = Math.sin(t * 2) * 0.25;
    lin2.dibuja(C.salidaCubica(k(t, 0.8, 1.2)));
    halo.visible = true; halo.material.opacity = Math.min(1, e) * (0.5 + 0.4 * (lat(0.9) + lat(1.35))); halo.scale.setScalar(4 + 1.2 * (lat(0.9) + lat(1.35)));
    const R = dist * lerp(1.04, 0.97, t / D); camara.position.set(0, 0.1, R); camara.lookAt(0, 0, 0);
  };
