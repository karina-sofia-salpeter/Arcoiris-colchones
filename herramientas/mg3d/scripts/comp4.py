import cv2,numpy as np,subprocess,sys,json,os
from PIL import Image
V,SUBD,ED,OUT=sys.argv[1:5]; AD=sys.argv[5]
els=json.load(open(ED))['estado']['elems']; sheets={}
def sheet(a):
    if a not in sheets: sheets[a]=np.array(Image.open(f'{AD}/{a}.webp').convert('RGBA')).astype(np.float32)/255
    return sheets[a]
W,H=1080,1920; fps=30; MASKD=sys.argv[6] if len(sys.argv)>6 else ''
G=float(os.environ.get('GAMMA','1.2')); SAT=float(os.environ.get('SAT','1.06'))
_x=np.arange(256)/255; LUT=np.clip(np.power(_x,1/G)*255,0,255).astype(np.uint8)
dec=subprocess.Popen(['ffmpeg','-v','error','-t','28.95','-i',V,'-vf','fps=30','-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(fps),'-i','-','-i',V,'-map','0:v','-map','1:a','-c:v','libx264','-preset','slow','-tune','film','-b:v','24M','-maxrate','30M','-bufsize','48M','-profile:v','high','-level','4.2','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-g','30','-c:a','copy','-movflags','+faststart','-shortest',OUT],stdin=subprocess.PIPE)
def over(fr,rgba,x0,y0):
    h,w=rgba.shape[:2]; X0,Y0=max(x0,0),max(y0,0); X1,Y1=min(x0+w,W),min(y0+h,H)
    if X1<=X0 or Y1<=Y0: return
    s=rgba[Y0-y0:Y1-y0,X0-x0:X1-x0]; a=s[...,3:4]
    fr[Y0:Y1,X0:X1]=fr[Y0:Y1,X0:X1]*(1-a)+s[...,[2,1,0]]*255*a
i=0
while True:
    b=dec.stdout.read(W*H*3)
    if len(b)<W*H*3: break
    f=np.frombuffer(b,np.uint8).reshape(H,W,3)
    T=i/fps; fr=LUT[f].astype(np.float32); _l=fr.mean(2,keepdims=True); fr=np.clip(_l+(fr-_l)*SAT,0,255); base=fr.copy()
    mp=f'{MASKD}/f{i:05d}.png'; M=None
    if os.path.exists(mp):
        m=cv2.imread(mp,0).astype(np.float32); m=np.clip((m-30)*1.6,0,255).astype(np.uint8); m=cv2.erode(m,np.ones((5,5),np.uint8)); M=(cv2.GaussianBlur(m,(0,0),0.8).astype(np.float32)/255)[...,None]
    for e in sorted(els,key=lambda e:not e.get('detras')):
        if e['a']<=T<e['b']:
            j=min(max(int((T-e['a'])*e['fps']),0),e['n']-1); sh=sheet(e['assetId'])
            c=sh[(j//e['cols'])*e['fh']:(j//e['cols']+1)*e['fh'],(j%e['cols'])*e['fw']:(j%e['cols']+1)*e['fw']]
            w=int(round(e['esc']*W)); h=int(round(w*e['fh']/e['fw'])); op=e.get('op',100)/100
            rs=cv2.resize(c,(w,h),interpolation=cv2.INTER_CUBIC); rs[...,3]=np.clip(rs[...,3],0,1)*op; rs[...,:3]=np.clip(rs[...,:3],0,1)
            over(fr,rs,int(e['x']*W-w/2),int(e['y']*H-h/2))
            if e.get('detras') and M is not None: fr=fr*(1-M)+base*M
    p=f'{SUBD}/f{i:05d}.png'
    if os.path.exists(p):
        s=cv2.imread(p,cv2.IMREAD_UNCHANGED).astype(np.float32)/255; a=s[...,3:4]; fr=fr*(1-a)+s[...,:3]*255*a
    enc.stdin.write(np.clip(fr,0,255).astype(np.uint8).tobytes()); i+=1
enc.stdin.close(); enc.wait(); print('frames',i)
