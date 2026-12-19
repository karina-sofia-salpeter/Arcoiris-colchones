# atlas.py <seqdir> <out.webp> <ancho|nat> [escala] → json fw,fh,n,cols,cx,cy,wnat,hnat
import sys,glob,json,numpy as np
from PIL import Image
d,out,anc=sys.argv[1],sys.argv[2],sys.argv[3]; esc=float(sys.argv[4]) if len(sys.argv)>4 else 1
fs=sorted(glob.glob(d+'/f*.png'))
A=[np.array(Image.open(f)) for f in fs]
fondo=np.min(np.stack([a[...,3] for a in A[::max(1,len(A)//20)]+[A[0],A[-1]]]),axis=0).astype(np.float32)  # rayas fijas del fondo
def limpia(a):
  al=a[...,3].astype(np.float32); al=np.clip((al-fondo)/np.maximum(1,255-fondo)*255,0,255); al[al<6]=0
  o=a.copy(); o[...,3]=al.astype(np.uint8); return o
L=[limpia(a) for a in A]; bb=None
for a in L:
  ys,xs=np.where(a[...,3]>30)
  if len(xs): b=(xs.min(),ys.min(),xs.max()+1,ys.max()+1); bb=b if bb is None else (min(bb[0],b[0]),min(bb[1],b[1]),max(bb[2],b[2]),max(bb[3],b[3]))
pad=20; bb=(max(0,bb[0]-pad),max(0,bb[1]-pad),min(1080,bb[2]+pad),min(1920,bb[3]+pad))
w0,h0=bb[2]-bb[0],bb[3]-bb[1]
W=round(w0*esc) if anc=='nat' else int(anc); W=min(W,1000); H=round(h0*W/w0)
cols=min(8,len(fs)); rows=(len(fs)+cols-1)//cols
while rows*H>16000 or cols*W>16000: W=int(W*0.9);H=round(h0*W/w0)
at=Image.new('RGBA',(cols*W,rows*H))
for i,a in enumerate(L): at.paste(Image.fromarray(a).crop(bb).resize((W,H),Image.LANCZOS),((i%cols)*W,(i//cols)*H))
at.save(out,'WEBP',quality=90,method=4)
print(json.dumps({'fw':W,'fh':H,'n':len(fs),'cols':cols,'cx':float(bb[0]+bb[2])/2,'cy':float(bb[1]+bb[3])/2,'wnat':int(w0),'hnat':int(h0)}))
