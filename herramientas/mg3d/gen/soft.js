  // cinta de seda que flota y ondula
  const L = 9, A = 1.0, nx = 220, ny = 10; const geo = new THREE.PlaneGeometry(L, A, nx, ny); const base = geo.attributes.position.array.slice();
  const seda = new THREE.Mesh(geo, perla({ side: THREE.DoubleSide, sheen: 1, sheenRoughness: 0.3, roughness: 0.25, color: 0xFFF3DC })); scene.add(seda);
  const dist = encuadre(7.6, 3.6);
  const forma = (x, v, t) => { const u = x / L; const y = Math.sin(u * 5.2 + t * 2.4) * 0.55 + Math.sin(u * 2.1 - t * 1.3) * 0.3; const tw = Math.sin(u * 3.4 + t * 1.8) * 1.1; return [x, y + Math.cos(tw) * v, Math.sin(tw) * v + Math.cos(u * 4 + t) * 0.5]; };
  return (t) => {
    const p = geo.attributes.position; const rev = C.salidaExpo(k(t, 0, 0.9));
    for (let i = 0; i < p.count; i++) { const x0 = base[i * 3], v0 = base[i * 3 + 1]; const [x, y, z] = forma(x0, v0, t); p.setXYZ(i, x, y, z); }
    p.needsUpdate = true; geo.computeVertexNormals();
    seda.material.clippingPlanes = [new THREE.Plane(new THREE.Vector3(-1, 0, 0), -L / 2 + rev * L + 0.01)];
    const fin = k(t, D - 0.35, D); seda.material.opacity = 1 - fin; seda.material.transparent = fin > 0;
    const R = dist * lerp(1.04, 0.97, t / D); camara.position.set(0, 0.3, R); camara.lookAt(0, 0, 0);
  };
