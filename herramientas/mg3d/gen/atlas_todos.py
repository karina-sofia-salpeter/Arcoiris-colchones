import json,subprocess,os,sys
plan=json.load(open('gen/plan.json')); meta=json.load(open('atl/meta.json')) if os.path.exists('atl/meta.json') else {}
for n,nom,a,b,s,y in plan:
  if n in meta or not os.path.exists(f'seq/{n}') : continue
  if not any(l.startswith(n+' ') and '✓' in l for l in open('seq.log')) and n!='50': continue
  if isinstance(s,str): r=subprocess.run(['python3','gen/atlas.py',f'seq/{n}',f'atl/{n}.webp',s[1:]],capture_output=True,text=True)
  else: r=subprocess.run(['python3','gen/atlas.py',f'seq/{n}',f'atl/{n}.webp','nat',str(s)],capture_output=True,text=True)
  meta[n]=json.loads(r.stdout); print(n,meta[n])
json.dump(meta,open('atl/meta.json','w'))
