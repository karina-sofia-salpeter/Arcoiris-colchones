  const s = new THREE.Shape(); s.moveTo(-0.7, 0.35); s.lineTo(0, -0.3); s.lineTo(0.7, 0.35); s.lineTo(0.7, 0.05); s.lineTo(0, -0.6); s.lineTo(-0.7, 0.05); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 4 }); geo.center();
  const fl = [0, 1, 2].map((i) => { const m = new THREE.Mesh(geo, oro({ emissive: 0x7A4A00, emissiveIntensity: 0.3 })); m.position.y = 0.9 - i * 0.75; scene.add(m); return m; });
  const dist = encuadre(2.2, 3.2);
  return (t) => {
    fl.forEach((m, i) => { const e = C.reboteFuerte(k(t, i * 0.08, i * 0.08 + 0.4)); const ciclo = ((t * 1.6 - i * 0.22) % 1 + 1) % 1, luz = Math.exp(-((ciclo - 0.2) ** 2) / 0.01);
      m.scale.setScalar(Math.max(0.001, e) * (1 + 0.08 * luz)); m.material.emissiveIntensity = 0.3 + luz * 1.4; m.position.y = 0.9 - i * 0.75 - luz * 0.08; m.rotation.y = Math.sin(t * 2) * 0.25; });
    camara.position.set(0, 0, dist); camara.lookAt(0, 0, 0);
  };
