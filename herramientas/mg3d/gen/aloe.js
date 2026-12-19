  const hs = new THREE.Shape(); hs.moveTo(-0.22, 0); for (let i = 0; i <= 10; i++) { const y = i * 0.2, w = 0.22 * (1 - i / 10.5); hs.lineTo(-w - (i % 2 ? 0.03 : 0), y); } hs.lineTo(0, 2.15); for (let i = 10; i >= 0; i--) { const y = i * 0.2, w = 0.22 * (1 - i / 10.5); hs.lineTo(w + (i % 2 ? 0.03 : 0), y); } hs.lineTo(-0.22, 0);
  const lg = new THREE.ExtrudeGeometry(hs, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.04, bevelSegments: 3 }); lg.translate(0, 0, -0.06);
  const pos = lg.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i); pos.setZ(i, pos.getZ(i) + y * y * 0.08); } lg.computeVertexNormals();
  const mat = plano(0x3E8E3A, { roughness: 0.3, clearcoat: 1, sheen: 0.4, sheenColor: 0xBFE8A0 });
  const g = new THREE.Group(); g.position.y = -1.3; scene.add(g);
  const hojas = []; const N = 9; for (let i = 0; i < N; i++) { const m = new THREE.Mesh(lg, mat); const piv = new THREE.Group(); piv.rotation.y = i / N * Math.PI * 2; const inc = 0.25 + (i % 3) * 0.22; piv.userData.inc = inc; piv.add(m); m.rotation.x = -inc; m.scale.setScalar(0.8 + (i % 3 === 0 ? 0.3 : 0)); g.add(piv); hojas.push(piv); }
  const gota = new THREE.Mesh(new THREE.SphereGeometry(0.16, 32, 24), vidrio({ color: 0xE6FFD8, thickness: 0.3 })); gota.scale.set(1, 1.25, 1); scene.add(gota);
  const fl = sprite('destello'); scene.add(fl);
  const dist = encuadre(4, 3.6);
  return (t) => {
    hojas.forEach((h, i) => { const t0 = 0.03 + i * 0.045, x = C.reboteFuerte(k(t, t0, t0 + 0.4)); h.scale.setScalar(Math.max(0.001, x)); h.visible = x > 0.001; h.children[0].rotation.x = -h.userData.inc * lerp(0.2, 1, Math.min(1, x)); });
    g.rotation.y = t * 0.6;
    const d = k(t, 0.55, 0.95); gota.visible = d > 0; gota.position.set(0, lerp(1.2, 0.95, C.salidaCubica(d)) - Math.max(0, k(t, 0.95, D)) ** 2 * 0.6, 0.9); gota.scale.setScalar(Math.max(0.001, C.rebote(d)));
    const b = k(t, 0.7, 1.0); fl.visible = b > 0 && b < 1; if (fl.visible) { const s = Math.sin(b * Math.PI); fl.material.opacity = s; fl.scale.setScalar(2.4 * s); fl.position.set(0.08, 1.05, 1.2); }
    const R = dist * lerp(1.04, 0.97, t / D); camara.position.set(0, 1.0, R); camara.lookAt(0, -0.1, 0);
  };
