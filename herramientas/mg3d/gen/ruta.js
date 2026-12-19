  const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const gx = cv.getContext('2d');
  const rg = gx.createRadialGradient(512, 512, 100, 512, 512, 512); rg.addColorStop(0, 'rgba(18,34,66,.95)'); rg.addColorStop(1, 'rgba(18,34,66,0)'); gx.fillStyle = rg; gx.fillRect(0, 0, 1024, 1024);
  gx.strokeStyle = 'rgba(120,170,255,.28)'; gx.lineWidth = 3; for (let i = 0; i <= 1024; i += 85) { gx.beginPath(); gx.moveTo(i, 0); gx.lineTo(i, 1024); gx.stroke(); gx.beginPath(); gx.moveTo(0, i); gx.lineTo(1024, i); gx.stroke(); }
  gx.fillStyle = 'rgba(60,90,150,.25)'; for (let x = 0; x < 1024; x += 85) for (let y = 0; y < 1024; y += 85) if ((x * 7 + y * 3) % 5 < 3) gx.fillRect(x + 10, y + 10, 65, 65);
  gx.globalCompositeOperation = 'destination-in'; const mk = gx.createRadialGradient(512, 512, 250, 512, 512, 510); mk.addColorStop(0, 'rgba(0,0,0,1)'); mk.addColorStop(1, 'rgba(0,0,0,0)'); gx.fillStyle = mk; gx.fillRect(0, 0, 1024, 1024); gx.globalCompositeOperation = 'source-over';
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const mapa = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false, depthWrite: false })); mapa.rotation.x = -Math.PI / 2; scene.add(mapa);
  const u = 8 / 1024 * 85; const Q = (i, j) => new THREE.Vector3((i - 6) * u, 0.03, (j - 6) * u);
  const ruta = lineaLuz([Q(2, 9), Q(4, 9), Q(4, 7), Q(7, 7), Q(7, 5), Q(9, 5), Q(9, 3)], { radio: 0.04, tension: 0 }); scene.add(ruta);
  const pin = new THREE.Group(); const cab = new THREE.Mesh(new THREE.SphereGeometry(0.28, 32, 24), oro()); cab.position.y = 0.75; const pun = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.5, 32), oro()); pun.rotation.x = Math.PI; pun.position.y = 0.4; const ojo = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), plano(0x17305E)); ojo.position.set(0, 0.75, 0.22); pin.add(cab, pun, ojo); pin.position.copy(Q(9, 3)); scene.add(pin);
  const anillo = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.26, 48), new THREE.MeshBasicMaterial({ color: 0xFFD27A, transparent: true, toneMapped: false, side: THREE.DoubleSide })); anillo.rotation.x = -Math.PI / 2; anillo.position.copy(Q(9, 3)); scene.add(anillo);
  const origen = sprite('punto'); origen.position.copy(Q(2, 9)); origen.position.y = 0.1; scene.add(origen);
  return (t) => {
    const e = C.salidaExpo(k(t, 0, 0.4)); mapa.material.opacity = e; mapa.scale.setScalar(lerp(0.8, 1, e));
    origen.visible = e > 0; origen.scale.setScalar(0.9 + 0.2 * Math.sin(t * 8)); origen.material.opacity = e;
    ruta.dibuja(C.entradaSalidaQuint(k(t, 0.2, 1.1)));
    const pp = C.reboteFuerte(k(t, 1.0, 1.35)); pin.visible = pp > 0.001; pin.scale.setScalar(Math.max(0.001, pp)); pin.position.y = (1 - Math.min(1, pp)) * 1.2; pin.rotation.y = t * 1.5;
    const a = k(t, 1.2, 1.8); anillo.visible = a > 0 && a < 1; anillo.scale.setScalar(1 + a * 4); anillo.material.opacity = 1 - a;
    const ang = lerp(-14, 6, t / D) * Math.PI / 180, R = lerp(19, 17.8, t / D); camara.position.set(Math.sin(ang) * R * 0.7, R * 0.72, Math.cos(ang) * R * 0.7); camara.lookAt(0, 0.2, 0);
  };
