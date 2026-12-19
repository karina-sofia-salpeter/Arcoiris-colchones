import sys,json,os
# hacer.py <nombre> <duracion> <archivo-cuerpo.js> [mov]
n,dur,cuerpo=sys.argv[1],float(sys.argv[2]),open(sys.argv[3]).read()
mov=sys.argv[4] if len(sys.argv)>4 else '8'
html=f'''<!doctype html>
<html lang="es"><head><meta charset="utf-8">
<link rel="stylesheet" href="../motor/estilo.css">
<link rel="stylesheet" href="../motor/temas/noche-azul.css">
<script src="../motor/motor.js"></script>
<script type="importmap">{{ "imports": {{ "three": "../motor/vendor/three.module.min.js", "three/addons/": "../motor/vendor/addons/" }} }}</script>
</head><body>
<script id="params" type="application/json">{{ "formato": "9x16", "duracion": {dur}, "fondo": "transparente" }}</script>
<script type="module">
import {{ pieza3d }} from '../motor/piezas3d.js';
import {{ THREE, oro, perla, vidrio, plano, lucesOro, sprite, lineaLuz, estrella, estrellaFacetada, ORO }} from './oro.js';
pieza3d({{ duracion: {dur}, niebla: false, movimiento: {{ muestras: {mov}, obturador: 0.5 }} }}, (ctx) => {{
  const {{ P, W, H, MG, scene, camara, luces, texto3d, encuadre, obj }} = ctx; const {{ k, lerp, curvas: C }} = MG, D = P.duracion;
  lucesOro(scene, luces);
{cuerpo}
}});
</script></body></html>'''
open(f'/tmp/claude-0/s/727723271211/scratchpad/mgv/escenas/{n}.html','w').write(html)
