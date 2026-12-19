  // tela tejida + cañas de bambú que crecen
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const gx = cv.getContext('2d'); gx.fillStyle = '#F4EBDD'; gx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 512; i += 8) { gx.fillStyle = i % 16 ? 'rgba(160,130,90,.10)' : 'rgba(255,255,255,.35)'; gx.fillRect(i, 0, 4, 512); gx.fillRect(0, i, 512, 3); }
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(2, 2);
  const tg = new THREE.PlaneGeometry(3.4, 2.4, 40, 30), tb = tg.attributes.position.array.slice();
  const tela = new THREE.Mesh(tg, new THREE.MeshPhysicalMaterial({ map: tx, sheen: 1, sheenColor: 0xFFF0D0, roughness: 0.6, side: THREE.DoubleSide })); tela.position.set(0, -0.1, -0.4); scene.add(tela);
  const verde = plano(0x7FA83A, { roughness: 0.3, clearcoat: 1 }), nudo = oro({ color: 0xC9A043 }), hoja = plano(0x5E8E2E, { side: THREE.DoubleSide });
  const canas = [[-1.15, 0.0, 0.22, 2.9], [0, 0.0, 0.25, 3.3], [1.15, 0.0, 0.2, 2.7]].map(([x, z, r, hh], ci) => {
    const g = new THREE.Group(); g.position.set(x, -1.5, 0.3 + z); scene.add(g); const segs = []; const n = 4, sl = hh / n;
    for (let i = 0; i < n; i++) { const s = new THREE.Group(); const cil = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.96, r, sl * 0.96, 24), verde); cil.position.y = sl / 2; const an = new THREE.Mesh(new THREE.TorusGeometry(r * 1.0, r * 0.12, 8, 28), nudo); an.rotation.x = Math.PI / 2; an.position.y = sl; s.add(cil, an); s.position.y = i * sl; g.add(s); segs.push(s); }
    const hs = new THREE.Shape(); hs.moveTo(0, 0); hs.quadraticCurveTo(0.25, 0.4, 0, 1.1); hs.quadraticCurveTo(-0.25, 0.4, 0, 0);
    const hojas = [0, 1].map((j) => { const m = new THREE.Mesh(new THREE.ShapeGeometry(hs, 12), hoja); m.position.set(0, sl * (3 - j * 0.6), 0); m.rotation.set(0.3, ci + j, (j ? 1 : -1) * 1.1); g.add(m); return m; });
    return { g, segs, hojas, ci };
  });
  const dist = encuadre(4.2, 3.6);
  return (t) => {
    const p = tela.geometry.attributes.position, te = C.salidaExpo(k(t, 0, 0.5));
    for (let i = 0; i < p.count; i++) { const x = tb[i * 3], y = tb[i * 3 + 1]; p.setXYZ(i, x, y, Math.sin(x * 1.6 + t * 3) * 0.12 + Math.sin(y * 2 + t * 2) * 0.06); } p.needsUpdate = true; tela.geometry.computeVertexNormals();
    tela.scale.setScalar(Math.max(0.001, te)); tela.rotation.set(-0.15, (1 - te) * 0.8, 0.05);
    canas.forEach(({ segs, hojas, ci }) => { segs.forEach((s, i) => { const t0 = 0.08 + ci * 0.06 + i * 0.08, x = C.reboteFuerte(k(t, t0, t0 + 0.3)); s.scale.set(1, Math.max(0.001, x), 1); s.visible = x > 0.001; });
      hojas.forEach((m, j) => { const x = C.reboteFuerte(k(t, 0.45 + ci * 0.05 + j * 0.06, 0.75 + ci * 0.05 + j * 0.06)); m.scale.setScalar(Math.max(0.001, x)); m.visible = x > 0.001; }); });
    const R = dist * lerp(1.04, 0.97, t / D), a = lerp(-8, 6, t / D) * Math.PI / 180; camara.position.set(Math.sin(a) * R, 0.3, Math.cos(a) * R); camara.lookAt(0, 0, 0);
  };
