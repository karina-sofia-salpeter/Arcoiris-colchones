  const Wm = 3.2, Hm = 0.85, Dm = 2.2; const col = obj.cajaRedonda(Wm, Hm, Dm, perla({ color: 0xFFFFFF, roughness: 0.5, clearcoat: 0.3 }), 0.18);
  const banda = obj.cajaRedonda(Wm + 0.02, 0.12, Dm + 0.02, plano(0x17305E), 0.05); banda.position.y = -0.1;
  const g = new THREE.Group(); g.add(col, banda); scene.add(g);
  const off = 0.32, y0 = -Hm / 2;
  const mk = (a, b, n) => { const pts = [a, b]; const l = lineaLuz(pts, { radio: 0.04, tension: 0 }); g.add(l); const tk = [a, b].map((p) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.03), new THREE.MeshBasicMaterial({ color: 0xFFE6A6, toneMapped: false })); m.scale.set(n[0] * 8 + 1, n[1] * 8 + 1, n[2] * 8 + 1); m.position.copy(p); g.add(m); return m; }); return { l, tk }; };
  const ancho = mk(new THREE.Vector3(-Wm / 2, y0, Dm / 2 + off), new THREE.Vector3(Wm / 2, y0, Dm / 2 + off), [0, 1, 0]);
  const largo = mk(new THREE.Vector3(Wm / 2 + off, y0, Dm / 2), new THREE.Vector3(Wm / 2 + off, y0, -Dm / 2), [0, 1, 0]);
  const alto = mk(new THREE.Vector3(-Wm / 2 - off, -Hm / 2, Dm / 2), new THREE.Vector3(-Wm / 2 - off, Hm / 2, Dm / 2), [1, 0, 0]);
  const dist = encuadre(5.2, 3.0);
  return (t) => {
    const e = C.rebote(k(t, 0, 0.6)); g.scale.setScalar(Math.max(0.001, e)); g.rotation.y = lerp(-0.9, -0.35, C.salidaExpo(k(t, 0, D))) ;
    [[ancho, 0.45], [largo, 0.75], [alto, 1.05]].forEach(([m, t0]) => { const p = C.entradaSalidaQuint(k(t, t0, t0 + 0.45)); m.l.dibuja(p); m.tk.forEach((x, i) => { x.visible = i === 0 ? p > 0 : p >= 1; }); });
    const R = dist * lerp(1.04, 0.96, t / D); camara.position.set(0, 3.4, R); camara.lookAt(0, -0.1, 0);
  };
