  const g = new THREE.Group(); scene.add(g);
  const cuerpo = obj.cajaRedonda(3.2, 1.5, 1.1, new THREE.MeshPhysicalMaterial({ color: 0xFFFFFF, transmission: 0, transparent: true, opacity: 0.16, roughness: 0.05, clearcoat: 1, envMapIntensity: 2.5, depthWrite: false }), 0.28); g.add(cuerpo);
  const marco = obj.cajaRedonda(3.34, 1.64, 1.0, oro({ transparent: true, opacity: 0.0 }), 0.3);
  const tapa = obj.cajaRedonda(0.28, 0.6, 0.6, oro(), 0.08); tapa.position.x = 1.78; g.add(tapa);
  const celdas = []; for (let i = 0; i < 4; i++) { const c = obj.cajaRedonda(0.6, 1.08, 0.7, plano(0x22C55E, { emissive: 0x22C55E, emissiveIntensity: 1.1, toneMapped: false }), 0.1); c.position.x = -1.1 + i * 0.73; g.add(c); celdas.push(c); }
  const halo = sprite('halo'); halo.position.z = -0.6; halo.visible = true; halo.scale.setScalar(6); scene.add(halo);
  const dist = encuadre(4.4, 2.4);
  const rojo = new THREE.Color(0xFF1E1E), verde = new THREE.Color(0x16C454), amar = new THREE.Color(0xFFB000);
  return (t) => {
    const e = C.reboteFuerte(k(t, 0, 0.22)); g.scale.setScalar(Math.max(0.001, e)); g.rotation.set(0.25 + Math.sin(t * 2) * 0.05, -0.45 + (1 - C.salidaExpo(k(t, 0, 0.3))) * -1.2 + t * 0.12, 0);
    const p = C.entradaSalidaQuint(k(t, 0.45, 1.15)), quedan = 4 - p * 3.7; // se vacía hasta casi nada
    celdas.forEach((c, i) => { const f = Math.max(0, Math.min(1, quedan - i)); c.scale.set(1, Math.max(0.001, f), 1); c.visible = f > 0.01; c.position.y = -(1 - f) * 0.54;
      const col = quedan > 2.5 ? verde : quedan > 1.4 ? amar : rojo; c.material.color.copy(col); c.material.emissive.copy(col).multiplyScalar(0.8); });
    if (quedan < 1.2) { const bl = 0.5 + 0.5 * Math.sin((t - 1.15) * 22); celdas[0].material.emissiveIntensity = 0.3 + bl * 1.2; }
    halo.material.opacity = 0.6 * e * (quedan < 1.2 ? 0.5 : 1); halo.material.color = new THREE.Color(quedan < 1.4 ? 0xFF6B5B : 0xFFFFFF);
    const R = dist * lerp(1.04, 0.96, t / D); camara.position.set(0, 0.2, R); camara.lookAt(0, 0, 0);
  };
