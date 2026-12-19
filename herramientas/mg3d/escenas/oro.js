// Base común Arcoiris · materiales dorados, brillo cálido y destellos (para todas las escenas Pacific)
import { THREE } from '../motor/piezas3d.js';
export const ORO = 0xD99A1E;
export const oro = (o = {}) => new THREE.MeshPhysicalMaterial({ color: ORO, metalness: 0.95, roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 2.0, emissive: 0x3A2200, emissiveIntensity: 0.3, ...o });
export const perla = (o = {}) => new THREE.MeshPhysicalMaterial({ color: 0xFFF6E6, metalness: 0.1, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.1, sheen: 1, sheenColor: 0xFFE2A8, envMapIntensity: 1.4, ...o });
export const vidrio = (o = {}) => new THREE.MeshPhysicalMaterial({ color: 0xFFFFFF, metalness: 0, roughness: 0.08, transmission: 0.9, thickness: 0.4, ior: 1.4, clearcoat: 1, envMapIntensity: 1.6, transparent: true, ...o });
export const plano = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.2, envMapIntensity: 1.2, ...o });
// luces cálidas de estudio
export function lucesOro(scene, luces) {
  luces.clave.intensity = 2.4; luces.clave.color.set(0xFFE2A8); luces.clave.position.set(4, 6, 8);
  const rim = new THREE.DirectionalLight(0xFFF4D6, 2.5); rim.position.set(-5, 4, -3); scene.add(rim);
  const fr = new THREE.DirectionalLight(0xFFFFFF, 1.4); fr.position.set(0, 1, 10); scene.add(fr);
  return { rim, fr };
}
// textura de brillo radial y de destello anamórfico
const cache = {};
function tex(tipo) {
  if (cache[tipo]) return cache[tipo];
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const g = cv.getContext('2d');
  const rg = g.createRadialGradient(256, 256, 0, 256, 256, 256);
  if (tipo === 'halo') { rg.addColorStop(0, 'rgba(255,214,120,.55)'); rg.addColorStop(0.35, 'rgba(255,180,60,.18)'); rg.addColorStop(1, 'rgba(255,170,40,0)'); g.fillStyle = rg; g.fillRect(0, 0, 512, 512); }
  else if (tipo === 'punto') { rg.addColorStop(0, 'rgba(255,252,240,1)'); rg.addColorStop(0.12, 'rgba(255,225,150,.9)'); rg.addColorStop(0.4, 'rgba(255,190,80,.15)'); rg.addColorStop(1, 'rgba(255,190,80,0)'); g.fillStyle = rg; g.fillRect(0, 0, 512, 512); }
  else { rg.addColorStop(0, 'rgba(255,250,235,1)'); rg.addColorStop(0.08, 'rgba(255,230,170,.85)'); rg.addColorStop(0.3, 'rgba(255,200,90,.18)'); rg.addColorStop(1, 'rgba(255,200,90,0)'); g.fillStyle = rg; g.fillRect(0, 0, 512, 512);
    const raya = (w, h) => { const l = g.createLinearGradient(256 - w, 0, 256 + w, 0); l.addColorStop(0, 'rgba(255,225,160,0)'); l.addColorStop(.5, 'rgba(255,248,230,.95)'); l.addColorStop(1, 'rgba(255,225,160,0)'); g.fillStyle = l; g.fillRect(256 - w, 256 - h, 2 * w, 2 * h); };
    raya(256, 2.5); g.save(); g.translate(256, 256); g.rotate(Math.PI / 2); g.translate(-256, -256); raya(110, 2); g.restore(); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return (cache[tipo] = t);
}
export function sprite(tipo = 'destello') {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(tipo), transparent: true, depthTest: false, depthWrite: false, toneMapped: false }));
  s.visible = false; return s;
}
// línea de luz (tubo emisivo dorado que se dibuja): puntos → { grupo, dibuja(p 0..1) }
export function lineaLuz(puntos, o = {}) {
  const curva = new THREE.CatmullRomCurve3(puntos, false, 'catmullrom', o.tension ?? 0.2);
  const n = o.seg ?? 400, r = o.radio ?? 0.035;
  const g = new THREE.Group();
  const nucleo = new THREE.Mesh(new THREE.TubeGeometry(curva, n, r, 10, false), new THREE.MeshBasicMaterial({ color: o.color ?? 0xFFE6A6, toneMapped: false }));
  const glow1 = new THREE.Mesh(new THREE.TubeGeometry(curva, n, r * 3.2, 10, false), new THREE.MeshBasicMaterial({ color: 0xFFB632, transparent: true, opacity: 0.28, toneMapped: false, depthWrite: false }));
  const glow2 = new THREE.Mesh(new THREE.TubeGeometry(curva, n, r * 7, 10, false), new THREE.MeshBasicMaterial({ color: 0xFF9A1A, transparent: true, opacity: 0.09, toneMapped: false, depthWrite: false }));
  g.add(glow2, glow1, nucleo);
  const cab = sprite('punto'); g.add(cab);
  const total = nucleo.geometry.index.count;
  g.dibuja = (p) => { p = Math.max(0, Math.min(1, p)); const c = Math.floor(total * p / 6) * 6;
    [nucleo, glow1, glow2].forEach((m) => m.geometry.setDrawRange(0, c)); g.visible = p > 0;
    cab.visible = p > 0 && p < 1; if (cab.visible) { cab.position.copy(curva.getPointAt(p)); cab.scale.setScalar(o.cabeza ?? 0.6); } };
  g.curva = curva; return g;
}
// estrella facetada (punta central elevada, como trofeo)
export function estrellaFacetada(r = 1, ri = 0.45, alto = 0.35, mat) {
  const pts = []; for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * ri : r; pts.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
  const v = []; const tri = (a, b, c) => v.push(...a, ...b, ...c);
  const F = [0, 0, alto], B = [0, 0, -alto * 0.5];
  for (let i = 0; i < 10; i++) { const a = [...pts[i], 0], b = [...pts[(i + 1) % 10], 0]; tri(F, a, b); tri(B, b, a); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat); m.castShadow = true; return m;
}
// estrella de 5 puntas extruida
export function estrella(r = 1, ri = 0.45, prof = 0.3, mat) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * ri : r; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; i ? s.lineTo(x, y) : s.moveTo(x, y); }
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: prof, bevelEnabled: true, bevelThickness: prof * 0.35, bevelSize: r * 0.06, bevelSegments: 4 });
  geo.center(); const m = new THREE.Mesh(geo, mat); m.castShadow = true; return m;
}
export { THREE };
