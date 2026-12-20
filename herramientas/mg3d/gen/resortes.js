  class Helice extends THREE.Curve { constructor(r, h, v) { super(); this.r = r; this.h = h; this.v = v; }
    getPoint(u, o = new THREE.Vector3()) { const a = u * Math.PI * 2 * this.v; return o.set(Math.cos(a) * this.r, u * this.h, Math.sin(a) * this.r); } }
  const hg = new THREE.TubeGeometry(new Helice(0.3, 1.25, 6), 360, 0.045, 10, false);
  const tapa = new THREE.TorusGeometry(0.3, 0.045, 10, 40);
  const base = obj.cajaRedonda(3.6, 0.16, 3.6, plano(0x17305E, { roughness: 0.3, clearcoat: 1 }), 0.06); base.position.y = -0.08;
  const g = new THREE.Group(); g.add(base); scene.add(g);
  const res = [];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const s = new THREE.Group(); const m = new THREE.Mesh(hg, oro()); m.castShadow = true; s.add(m);
    const t1 = new THREE.Mesh(tapa, oro()); t1.rotation.x = Math.PI / 2; const t2 = t1.clone(); t2.position.y = 1.25; s.add(t1, t2);
    s.position.set((i - 1.5) * 0.82, 0, (j - 1.5) * 0.82); s.userData.d = Math.hypot(i - 1.5, j - 1.5); s.userData.o = (i + j) * 0.035; g.add(s); res.push(s);
  }
  const fl = sprite('destello'); scene.add(fl);
  const dist = encuadre(4.6, 3.4);
  return (t) => {
    const e = C.rebote(k(t, 0, 0.35)); g.scale.setScalar(Math.max(0.001, e));
    res.forEach((s) => { const x = C.reboteFuerte(k(t, 0.05 + s.userData.o, 0.35 + s.userData.o)); // brotan escalonados
      const ola = Math.exp(-((t - 0.65 - s.userData.d * 0.12) ** 2) / 0.012); // presión que viaja del centro hacia afuera
      const y = Math.max(0.001, x) * (1 - 0.45 * ola); s.scale.set(1, y, 1); s.visible = x > 0.001; });
    const b = k(t, 0.85, 1.2); fl.visible = b > 0 && b < 1; if (fl.visible) { const s2 = Math.sin(b * Math.PI); fl.material.opacity = s2; fl.scale.setScalar(3 * s2); fl.position.set(lerp(-1.5, 1.5, b), 1.4, 1.2); }
    g.rotation.y = lerp(-0.7, -0.45, t / D);
    const R = dist * lerp(1.03, 0.97, t / D); camara.position.set(0, R * 0.55, R * 0.85); camara.lookAt(0, 0.45, 0);
  };
