  const w = 8, h = w * 325 / 824; const tex = new THREE.TextureLoader().load('colchon.png'); tex.colorSpace = THREE.SRGBColorSpace;
  const foto = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false })); scene.add(foto);
  const tp = ([x, y]) => new THREE.Vector3(((x - 88) / 824 - 0.5) * w, (0.5 - (y - 380) / 325) * h, 0.03);
  const PIL = [[100,488],[150,468],[200,458],[250,444],[300,430],[350,416],[400,402],[450,391],[500,391],[550,392],[600,392],[650,395],[700,397],[750,399],[800,400],[850,400],[880,405],[892,410],[896,427],[668,549],[600,541],[550,537],[500,533],[450,529],[400,524],[350,520],[300,517],[250,515],[200,512],[150,507],[104,505],[100,496]];
  const mitad = 19; const A1 = PIL.slice(0, mitad + 1).map(tp), A2 = [...PIL.slice(mitad), PIL[0]].map(tp).reverse();
  const l1 = lineaLuz(A1.reverse(), { radio: 0.05, tension: 0.1 }), l2 = lineaLuz(A2.reverse(), { radio: 0.05, tension: 0.1 }); scene.add(l1, l2);
  const g = new THREE.Group(); scene.add(g); g.add(foto, l1, l2);
  const dist = encuadre(w * 1.05, h * 1.6);
  return (t) => {
    const e = C.salidaExpo(k(t, 0, 0.45)); g.scale.setScalar(lerp(0.85, 1, e)); foto.material.opacity = e; g.rotation.y = lerp(-0.25, 0.06, t / D); g.rotation.x = 0.08;
    const p = C.entradaSalidaQuint(k(t, 0.25, 0.85)); l1.dibuja(p); l2.dibuja(p);
    const R = dist * lerp(1.03, 0.97, t / D); camara.position.set(0, 0.2, R); camara.lookAt(0, 0, 0);
  };
