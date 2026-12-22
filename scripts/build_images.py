"""Genera public/img a partir de source-images. Uso, desde la raíz del repo: python3 scripts/build_images.py (requiere Pillow y numpy)."""
from PIL import Image
import os
import numpy as np
from concurrent.futures import ThreadPoolExecutor
R='public/img';os.makedirs(R,exist_ok=True)
src=Image.open('source-images/HeroUpscaled.png').convert('RGB')
from PIL import ImageEnhance
def gam(im,g):
    # lift mids, keep blacks: gamma, then a gentle S-curve; nudge the violet cast of the glass back to neutral
    def f(i,k): v=(i/255)**g*k; v=min(v,1); return int(255*(v*.7+.3*(v*v*(3-2*v))))
    return ImageEnhance.Color(im.point([f(i,1.03) for i in range(256)]+[f(i,1.03) for i in range(256)]+[f(i,.985) for i in range(256)])).enhance(1.06)
W=src.width
hero=src.crop((int(W*.14),0,W,int(W*.86))).resize((3000,3000),Image.LANCZOS)
hero=gam(hero,.6)
jobs=[]
def out(im,name,ws,q=(56,82)):
    for w in ws:
        r=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
        jobs.append((r,f'{R}/{name}-{w}.webp',q[1]))
out(hero,'fachada',(800,1400,2000,3000))
# Retratos: recorte sobre el mismo estudio azul de los renders. Arriba de y=404 no se ve el bordado de la bata.
def studio(w,h,cx=.5,cy=.34):
    y,x=np.mgrid[0:h,0:w]; r=np.sqrt(((x/w-cx)/.78)**2+((y/h-cy)/.72)**2).clip(0,1); t=(1-r)**1.5
    c=np.array([5,15,24])*(1-t[...,None])+np.array([88,146,186])*t[...,None]
    return Image.fromarray((c+np.random.default_rng(1).normal(0,1.6,(h,w,1))).clip(0,255).astype('uint8'))
for n,(k,cx) in {'mendoza':(1,262),'herrera':(2,318),'guzman':(3,318)}.items():
    cut=Image.open(f'source-images/doctor-{k}-cut.png').crop((cx-190,0,cx+190,404)).resize((1140,1212),Image.LANCZOS)
    al=cut.getchannel('A').point(lambda v:max(0,min(255,int((v-28)*1.13))))
    rgb=cut.convert('RGB').point([int(255*(i/255)**1.12*.96) for i in range(256)]*2+[int(255*(i/255)**1.06*.98) for i in range(256)])
    bg=studio(1140,1425); bg.paste(rgb,(0,1425-1212),al); out(bg,'dr-'+n,(570,1140),(62,86))
with ThreadPoolExecutor(4) as ex: list(ex.map(lambda j:j[0].save(j[1],quality=j[2]),jobs))
D=Image.open('source-images/Logo.png').crop((16,10,1580,334)); D.resize((720,149),Image.LANCZOS).save(R+'/logo-light.webp',quality=92)
