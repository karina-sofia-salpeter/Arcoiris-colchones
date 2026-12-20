# mezcla.py <video> <lista.json> <out> : mezcla los SFX sobre el audio original
import json,subprocess,sys
V,L,O=sys.argv[1:4]; S='/tmp/claude-0/s/727723271211/scratchpad/sfx/n/'
sfx=json.load(open(L)); args=['ffmpeg','-v','error','-y','-i',V]; f=[]
for i,s in enumerate(sfx):
  args+=['-i',S+s['_k']+'.mp3']; ms=int(s['a']*1000)
  f.append(f"[{i+1}:a]aresample=48000,volume={s['vol']},adelay={ms}|{ms}[s{i}]")
f.append('[0:a]aresample=48000[v0]'); f.append('[v0]'+''.join(f'[s{i}]' for i in range(len(sfx)))+f'amix=inputs={len(sfx)+1}:normalize=0:duration=first,alimiter=limit=0.84:level=0[a]')
args+=['-filter_complex',';'.join(f),'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','320k','-ar','48000','-movflags','+faststart',O]
subprocess.run(args,check=True); print('ok')
