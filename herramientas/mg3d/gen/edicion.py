import json,sys,random,string
plan=json.load(open('gen/plan.json')); meta=json.load(open('atl/meta.json')); ids=json.load(open('atl/ids.json')) if len(sys.argv)>2 else {}
d=json.load(open('studio/proyectos/pacific-arcoiris/ediciones/v1.json'))
viejos=d['estado']['elems']; quedan=[e for e in viejos if 'Resortes' in e['nombre']]
nuevos=[]
for n,nom,a,b,s,y in plan:
  m=meta[n]; k=m['fw']/m['wnat']
  nuevos.append({'a':a,'assetId':ids.get(n,n),'b':b,'cols':m['cols'],'esc':round(m['fw']/1080,4),'est':{'anim':'ninguna'},'fh':m['fh'],'fila':0,'fps':30,'fw':m['fw'],
   'id':''.join(random.Random(n+str(a)).choices(string.ascii_lowercase+string.digits,k=7)),'kind':'elem','n':m['n'],'nombre':nom,'op':100,'t':nom,'tipo':'animacion',
   'x':round((540+(m['cx']-540)*k)/1080,4),'y':round(y+(m['cy']-960)*k/1920,4)})
d['estado']['elems']=sorted(quedan+nuevos,key=lambda e:e['a'])
json.dump(d,open(sys.argv[1],'w'),ensure_ascii=False)
for e in d['estado']['elems']: print(e['a'],e['b'],e['nombre'],e['x'],e['y'],e['esc'])
