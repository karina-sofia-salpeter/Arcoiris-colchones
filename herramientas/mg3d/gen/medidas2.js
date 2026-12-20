  const w = 8, h = w * 325 / 824;
  const tex = new THREE.TextureLoader().load('colchon.png'); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const foto = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }));
  const tp = (x, y, z = 0.03) => new THREE.Vector3((x / 824 - 0.5) * w, (0.5 - y / 325) * h, z);
  const g = new THREE.Group(); scene.add(g);
  // sombra de apoyo
  const sc = document.createElement('canvas'); sc.width = 512; sc.height = 512; const sx = sc.getContext('2d');
  const rg = sx.createRadialGradient(256, 256, 0, 256, 256, 250); rg.addColorStop(0, 'rgba(0,0,0,.45)'); rg.addColorStop(0.6, 'rgba(0,0,0,.15)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); sx.fillStyle = rg; sx.fillRect(0, 0, 512, 512);
  const st = new THREE.CanvasTexture(sc); const sombra = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.1, 0.8), new THREE.MeshBasicMaterial({ map: st, transparent: true, depthWrite: false, toneMapped: false }));
  sombra.position.copy(tp(420, 300, -0.02)); g.add(sombra, foto);
  // barrido de luz sobre el colchón
  const bc = document.createElement('canvas'); bc.width = 256; bc.height = 16; const bx = bc.getContext('2d'); const lg = bx.createLinearGradient(0, 0, 256, 0);
  lg.addColorStop(0, 'rgba(255,240,210,0)'); lg.addColorStop(0.5, 'rgba(255,246,225,.32)'); lg.addColorStop(1, 'rgba(255,240,210,0)'); bx.fillStyle = lg; bx.fillRect(0, 0, 256, 16);
  const barridoMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(bc), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, alphaMap: tex });
  // el barrido sólo se ve sobre el colchón: se usa la foto como máscara moviendo el UV del gradiente
  const barrido = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { map: { value: tex }, p: { value: -1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: 'uniform sampler2D map; uniform float p; varying vec2 vUv; void main(){ float a=texture2D(map,vUv).a; float d=(vUv.x*0.85+ (1.0-vUv.y)*0.35)-p; float b=exp(-d*d/0.004); gl_FragColor=vec4(vec3(1.0,0.93,0.78)*b*0.55*a, b*0.55*a); }' }));
  barrido.position.z = 0.01; g.add(barrido);
  // línea fina (sin brillo) para guías
  const guia = (a, b) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(a, b), 8, 0.007, 6, false), new THREE.MeshBasicMaterial({ color: 0xFFE2A0, transparent: true, opacity: 0, toneMapped: false, depthWrite: false })); g.add(m); return m; };
  // cota: guías desde las esquinas + línea dorada que crece desde el centro + topes en los extremos
  const cota = (A, B, gA, gB) => {
    const a = tp(...A), b = tp(...B), mid = a.clone().lerp(b, 0.5);
    const l1 = lineaLuz([mid.clone(), a.clone()], { radio: 0.014, tension: 0, cabeza: 0.35 }), l2 = lineaLuz([mid.clone(), b.clone()], { radio: 0.014, tension: 0, cabeza: 0.35 });
    g.add(l1, l2);
    const gs = [guia(tp(...gA[0]), tp(...gA[1])), guia(tp(...gB[0]), tp(...gB[1]))];
    const dir = b.clone().sub(a).normalize(), nrm = new THREE.Vector3(-dir.y, dir.x, 0);
    const topes = [a, b].map((p) => { const t = lineaLuz([p.clone().addScaledVector(nrm, -0.09), p.clone().addScaledVector(nrm, 0.09)], { radio: 0.014, tension: 0, seg: 8 }); g.add(t); return t; });
    const flares = [a, b].map((p) => { const s = sprite('destello'); s.position.copy(p); s.position.z = 0.06; g.add(s); return s; });
    return (t, t0) => {
      const pg = C.salidaExpo(k(t, t0 - 0.1, t0 + 0.25)); gs.forEach((m) => { m.material.opacity = 0.55 * pg; });
      const p = C.entradaSalidaQuint(k(t, t0, t0 + 0.42)); l1.dibuja(p); l2.dibuja(p);
      const q = k(t, t0 + 0.38, t0 + 0.55); topes.forEach((x) => x.dibuja(C.salidaExpo(q)));
      const f = k(t, t0 + 0.38, t0 + 0.75); flares.forEach((s) => { s.visible = f > 0 && f < 1; s.scale.setScalar(0.55 * Math.sin(Math.PI * f)); s.material.opacity = Math.sin(Math.PI * f); });
    };
  };
  const largo = cota([12, 262], [600, 322], [[12, 236], [12, 272]], [[600, 296], [600, 332]]);
  const ancho = cota([616, 316], [822, 155], [[603, 298], [622, 323]], [[808, 137], [827, 162]]);
  const alto = cota([-16, 110], [-16, 232], [[8, 110], [-26, 110]], [[8, 232], [-26, 232]]);
  const dist = encuadre(w * 1.14, h * 1.5);
  return (t) => {
    const e = C.salidaExpo(k(t, 0, 0.5)); g.scale.setScalar(lerp(0.88, 1, e)); foto.material.opacity = e; sombra.material.opacity = e;
    g.rotation.y = lerp(-0.22, 0.04, C.salidaExpo(k(t, 0, D))); g.rotation.x = 0.06; g.position.y = lerp(-0.15, 0, e);
    barrido.material.uniforms.p.value = lerp(-0.2, 1.3, C.entradaSalidaQuint(k(t, 0.25, 1.0)));
    largo(t, 0.45); ancho(t, 0.8); alto(t, 1.12);
    const R = dist * lerp(1.03, 0.97, t / D); camara.position.set(0, 0.25, R); camara.lookAt(0, 0, 0);
  };
