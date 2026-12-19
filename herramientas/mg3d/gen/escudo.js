  const s = new THREE.Shape(); s.moveTo(0, 1.25); s.bezierCurveTo(0.45, 1.05, 0.85, 1.05, 1.05, 1.1); s.bezierCurveTo(1.1, 0.2, 0.85, -0.7, 0, -1.3); s.bezierCurveTo(-0.85, -0.7, -1.1, 0.2, -1.05, 1.1); s.bezierCurveTo(-0.85, 1.05, -0.45, 1.05, 0, 1.25);
  const borde = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.07, bevelSegments: 5, curveSegments: 40 }), oro()); borde.geometry.center();
  const cara = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2, curveSegments: 40 }), plano(0x17305E, { roughness: 0.3, clearcoat: 1 })); cara.geometry.center(); cara.scale.set(0.86, 0.86, 1); cara.position.z = 0.17;
  const g = new THREE.Group(); g.add(borde, cara); scene.add(g);
  let cinco = null, anos = null;
  texto3d('5', { tam: 1.1, mats: [oro()], fondo: 0.22, bisel: 0.04 }).then((x) => { cinco = x; x.position.set(0, -0.2, 0.25); g.add(x); });
  texto3d('AÑOS', { tam: 0.26, mats: [perla()], fondo: 0.06, bisel: 0.01 }).then((x) => { anos = x; x.position.set(0, -0.62, 0.25); g.add(x); });
  const halo = sprite('halo'); halo.position.z = -0.6; scene.add(halo); const fl = sprite('destello'); scene.add(fl);
  const dist = encuadre(3.2, 3.4);
  return (t) => {
    const e = C.rebote(k(t, 0, 0.55)); g.scale.setScalar(Math.max(0.001, e)); g.rotation.y = (1 - C.salidaExpo(k(t, 0, 0.9))) * -Math.PI * 1.5 + Math.sin(t * 1.3) * 0.14;
    if (cinco) { const x = C.reboteFuerte(k(t, 0.35, 0.75)); cinco.scale.setScalar(Math.max(0.001, x)); }
    if (anos) { const x = C.salidaExpo(k(t, 0.55, 0.9)); anos.scale.setScalar(Math.max(0.001, x)); }
    halo.visible = true; halo.material.opacity = 0.75 * Math.min(1, e); halo.scale.setScalar(5.2);
    const b = k(t, 0.9, 1.5); fl.visible = b > 0 && b < 1; if (fl.visible) { const s2 = Math.sin(b * Math.PI); fl.material.opacity = s2; fl.scale.setScalar(lerp(1.5, 4, s2)); fl.position.set(lerp(-1.3, 1.3, b), lerp(1.1, -0.4, b), 0.8); }
    const R = dist * lerp(1.05, 0.96, t / D); camara.position.set(0, 0.1, R); camara.lookAt(0, 0, 0);
  };
