  const est = [], halos = [];
  for (let i = 0; i < 5; i++) {
    const s = estrellaFacetada(0.7, 0.45, 0.32, oro({ color: 0xF0B429, roughness: 0.18, envMapIntensity: 1.8, emissive: 0x7A4A00, emissiveIntensity: 0.4, flatShading: true })); const x = (i - 2) * 1.45, y = -Math.abs(i - 2) * 0.22 + 0.2;
    s.userData.p = new THREE.Vector3(x, y, 0); scene.add(s); est.push(s);
    const h = sprite('halo'); h.position.set(x, y, -0.3); scene.add(h); halos.push(h);
  }
  const fl = sprite('destello'); scene.add(fl);
  const fls = est.map(() => { const f = sprite('destello'); scene.add(f); return f; });
  const dist = encuadre(8.6, 3.2);
  return (t) => {
    est.forEach((s, i) => {
      const t0 = 0.06 + i * 0.12, x = k(t, t0, t0 + 0.42), e = C.reboteFuerte(x);
      s.visible = t > t0; s.scale.setScalar(Math.max(0.001, e));
      s.position.copy(s.userData.p); s.position.y += (1 - C.salidaExpo(x)) * -0.4;
      s.rotation.set(0, (1 - C.salidaExpo(x)) * -2.4 + Math.sin(t * 2 + i) * 0.12, (1 - C.salidaExpo(x)) * 0.6);
      const h = halos[i], hb = k(t, t0 + 0.05, t0 + 0.35); h.visible = hb > 0; h.material.opacity = Math.min(1, hb) * 0.9; h.scale.setScalar(2.4 * C.salidaExpo(hb));
    });
    est.forEach((s, i) => { // destello propio de cada estrella, justo después de aparecer, y otro al final
      const f = fls[i], t1 = 0.06 + i * 0.12 + 0.3, t2 = 1.35 + ((i * 3) % 5) * 0.09;
      const a1 = k(t, t1, t1 + 0.32), a2 = k(t, t2, t2 + 0.3); const a = a1 > 0 && a1 < 1 ? a1 : a2;
      f.visible = a > 0 && a < 1; if (f.visible) { const e = Math.sin(a * Math.PI); f.material.opacity = e; f.scale.setScalar(lerp(0.6, 2.6, e));
        const p = s.userData.p; f.position.set(p.x + 0.22, p.y + 0.3, 0.6); f.material.rotation = a * 0.5; } });
    const b = k(t, 0.85, 1.55); fl.visible = b > 0 && b < 1;
    if (fl.visible) { const e = Math.sin(b * Math.PI); fl.material.opacity = e; fl.scale.setScalar(lerp(1.5, 4.2, e)); fl.position.set(lerp(-3.6, 3.6, C.salidaCubica(b)), 0.35, 0.9); }
    const R = dist * lerp(1.05, 0.97, t / D), a = lerp(-5, 5, t / D) * Math.PI / 180;
    camara.position.set(Math.sin(a) * R, 0.2, Math.cos(a) * R); camara.lookAt(0, 0, 0);
  };
