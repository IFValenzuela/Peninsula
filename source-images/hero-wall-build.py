import numpy as np
from PIL import Image, ImageFilter
rng=np.random.default_rng(7)
K=3840/1400
# Run from source-images/: python3 hero-wall-build.py
a=np.asarray(Image.open('HeroUpscaled.png').convert('RGB').resize((3840,3840),Image.LANCZOS)).astype(np.float32)
def box(x,r,ax):
    p=[(0,0)]*x.ndim;p[ax]=(r+1,r)
    c=np.cumsum(np.pad(x,p,mode='edge'),axis=ax,dtype=np.float64)
    n=x.shape[ax]
    return ((np.take(c,np.arange(2*r+1,2*r+1+n),axis=ax)-np.take(c,np.arange(0,n),axis=ax))/(2*r+1)).astype(np.float32)
def blur(x,r):
    for _ in range(3):
        x=box(box(x,r,0),r,1)
    return x
def dil(m,r): return blur(m.astype(np.float32)[...,None],r)[...,0]>1e-3
def fill(x0,y0,x1,y1,thr,grow,keep):
    """Replace dark lettering on smooth glass with the surrounding tone + matching grain."""
    r=a[y0:y1,x0:x1].copy(); lum=r.mean(2)
    bg=np.quantile(lum,.7) if thr is None else None
    loc=blur(lum[...,None],60)[...,0]
    Y,X=np.mgrid[y0:y1,x0:x1]; k=keep(X,Y)
    if thr is None: m=(X<2128)&(Y>1594)&(Y<1720)&~k
    else: m=dil((lum<loc-thr)&~k,grow)&~k
    w=(~m&~k).astype(np.float32)[...,None]; out=np.zeros_like(r); done=np.zeros(m.shape+(1,),np.float32)
    for rad in (110,70,40,24):
        d=blur(w,rad); est=blur(r*w,rad)/np.maximum(d,1e-4); c=np.clip(d*6,0,1); out=out*(1-c)+est*c
    hp=(r-blur(r,4)); sd=min(hp[~m&~k].std(),.7)
    g=blur(rng.normal(0,1,m.shape+(1,)).astype(np.float32),1); g*=sd/g.std()
    soft=np.clip(blur(m.astype(np.float32)[...,None],4)*1.6,0,1)*(~k)[...,None]
    a[y0:y1,x0:x1]=r*(1-soft)+(out+g)*soft
R=lambda X,Y:np.hypot(X-1627,Y-1962)
fill(590,660,1290,1260,5,5,lambda X,Y:R(X,Y)<812)
fill(1795,1520,2180,1790,None,5,lambda X,Y:(X<1810)|(R(X,Y)>585)|(np.hypot(X-1801,Y-1699)<23))
# tape on the door edge: borrow the clean door edge just above it
y0,y1=1085,1300
h=y1-y0; f=np.clip(np.minimum(np.arange(h),np.arange(h)[::-1])/12,0,1)[:,None,None]
src=a[y0-h-5:y0-5,425:500]; tgt=a[y0:y1,425:500]
off=(a[y1:y1+15,425:500].mean(0)+a[y0-15:y0,425:500].mean(0))/2-src.mean(0)
a[y0:y1,425:500]=tgt*(1-f)+(src+off)*f
# wall extension
E=int(700*K); H=a.shape[0]; W=400
s=.055
yy=np.arange(H,dtype=np.float32)
def shear(col,dy): return np.stack([np.interp(yy+dy,yy,col[:,c]) for c in range(3)],1)
wall=a[:,:W]
desk=np.stack([shear(wall[:,x],-s*x) for x in range(W)],1)      # align shadow edge
prof=box(desk[:,4:60].mean(1),3,0)
resid=np.clip(desk-blur(desk,14),-7,7)*np.clip(np.abs(np.arange(a.shape[0])-2690)/60-2.6,0,1)[:,None,None]
xs=np.arange(-E,0)
ext=np.stack([shear(prof,s*x)-6*(1-np.exp(x/700)) for x in xs],1).astype(np.float32)
tex=np.zeros((H,E,3),np.float32); ww=np.zeros((1,E,1),np.float32)
pw=370;step=230;ramp=np.clip(np.minimum(np.arange(pw),np.arange(pw)[::-1])/140,0,1)[None,:,None]+1e-3
x=E-pw
while x>-pw:
    p=resid[:,12:12+pw]; p=p[:,::-1] if rng.random()<.6 else p
    p=np.roll(p,int(rng.integers(-90,90)),0)
    l=max(0,-x); tex[:,x+l:x+pw]+=(p*ramp)[:,l:]; ww[:,x+l:x+pw]+=(ramp**2)[:,l:]
    x-=step
tex/=np.sqrt(np.maximum(ww,1e-3))
T=np.stack([np.stack([np.interp(yy+s*x,yy,tex[:,i,c]) for c in range(3)],1) for i,x in enumerate(xs)],1)
low=blur(rng.normal(0,1,(H//16+1,E//16+1,1)).astype(np.float32),6); low/=low.std()
low=np.asarray(Image.fromarray(low[...,0]).resize((E,H),Image.BICUBIC))[...,None]*1.3
fade=np.clip(-xs/200,0,1)[None,:,None]
ext+=T+low*fade
full=np.concatenate([ext,a],1)
# blend the first 60px so there is no step at the join
d=(a[:,0:30].mean(1)-ext[:,-30:].mean(1)); d=box(d,20,0)
full[:,E-400:E]+=d[:,None]*np.linspace(0,1,400)[None,:,None]
im=lambda z:Image.fromarray(np.clip(z,0,255).astype(np.uint8))
k=lambda v:int(v*K)
im(full[k(165):k(1190)]).save('hero-wall-wide.png')
im(a[k(165):k(1266),k(500):]).save('hero-wall-tall.png')
