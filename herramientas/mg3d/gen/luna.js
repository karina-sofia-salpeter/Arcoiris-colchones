  const R0 = 1, r = 0.84, c = 0.46, xi = (R0 * R0 - r * r + c * c) / (2 * c), yi = Math.sqrt(R0 * R0 - xi * xi);
  const sh = new THREE.Shape(); const a0 = Math.atan2(yi, xi), a1 = Math.atan2(-yi, xi) + Math.PI * 2;
  sh.absarc(0, 0, R0, a0, a1, false); const f0 = Math.atan2(-yi, xi - c), f1 = Math.atan2(yi, xi - c);
  sh.absarc(c, 0, r, f0 + Math.PI * 2, f1, true);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.28, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.06, bevelSegments: 6, curveSegments: 64 }); geo.center();
  const luna = new THREE.Mesh(geo, oro({ color: 0xF2C35B, roughness: 0.3, emissive: 0x6A4200, emissiveIntensity: 0.45 })); luna.scale.setScalar(1.25);
  const g = new THREE.Group(); g.add(luna); scene.add(g);
  const halo = sprite('halo'); halo.position.set(-0.2, 0, -0.5); scene.add(halo);
  const est = [[1.6, 1.0, 0.32], [1.95, -0.2, 0.2], [1.2, -1.15, 0.24], [-1.9, 1.2, 0.16]].map(([x, y, s], i) => {
    const m = estrellaFacetada(s, 0.45, s * 0.45, oro({ color: 0xF0B429, emissive: 0x7A4A00, emissiveIntensity: 0.45, flatShading: true })); m.position.set(x, y, 0.2); m.userData.s = s; m.userData.i = i; scene.add(m);
    const f = sprite('destello'); f.position.set(x, y, 0.6); scene.add(f); m.userData.f = f; return m; });
  const dist = encuadre(4.6, 3.2);
  return (t) => {
    const e = C.rebote(k(t, 0, 0.6)); g.scale.setScalar(Math.max(0.001, e)); g.rotation.set(0, (1 - C.salidaExpo(k(t, 0, 0.8))) * 2.6 + Math.sin(t * 1.4) * 0.18, -0.35 + Math.sin(t * 1.1) * 0.06);
    halo.visible = true; halo.material.opacity = 0.8 * Math.min(1, k(t, 0.15, 0.6)); halo.scale.setScalar(5.5 + Math.sin(t * 2.2) * 0.3);
    est.forEach((m) => { const t0 = 0.35 + m.userData.i * 0.14, x = k(t, t0, t0 + 0.4); m.visible = x > 0; m.scale.setScalar(Math.max(0.001, C.reboteFuerte(x))); m.rotation.y = t * 1.5 + m.userData.i;
      const f = m.userData.f, a = k(t, t0 + 0.3 + (m.userData.i % 2) * 0.6, t0 + 0.62 + (m.userData.i % 2) * 0.6); f.visible = a > 0 && a < 1; if (f.visible) { const s = Math.sin(a * Math.PI); f.material.opacity = s; f.scale.setScalar(m.userData.s * 7 * s); } });
    const R = dist * lerp(1.05, 0.96, t / D), a = lerp(-6, 6, t / D) * Math.PI / 180; camara.position.set(Math.sin(a) * R, 0.1, Math.cos(a) * R); camara.lookAt(0, 0, 0);
  };
