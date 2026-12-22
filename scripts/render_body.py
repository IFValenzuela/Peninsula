"""Render del cuerpo de cristal: seis imágenes fijas y los 101 cuadros del recorrido de la portada.

Modelo anatómico: BodyParts3D, (c) The Database Center for Life Science, CC BY 4.0 (la atribución vive en el pie del sitio).
  1. python3.13 -m venv bl && bl/bin/pip install bpy pillow
  2. Descarga de https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/ : partof_BP3D_4.0_obj_99.zip (descomprimir en
     $OC_RENDER/bones/obj) y partof_element_parts.txt (en $OC_RENDER/bones)
  3. OC_RENDER=/ruta bl/bin/python scripts/render_body.py build | still | frames | export
Tarda cerca de una hora en 4 núcleos. Las paradas de cámara están en STOPS y deben seguir el orden de src/data/joints.js.
"""
import re
import bpy,sys,os,math,csv,collections
from mathutils import Vector,Matrix
P=os.environ.get('OC_RENDER','render').rstrip('/')+'/'
B=P+'bones/'
def elements(names):
    m=collections.defaultdict(set)
    for f in('partof_element_parts.txt',):
        for r in csv.reader(open(B+f),delimiter='\t'):
            if len(r)>2: m[r[1]].add(r[2])
    out=set()
    for n in names: out|=m[n]
    return out
paths={f[:-4]:os.path.join(d,f) for d,_,fs in os.walk(B+'obj') for f in fs if f.endswith('.obj')}
def load(ids,mat,smooth=8,sub=1):
    obs=[]
    for i in sorted(ids):
        if i not in paths: continue
        bpy.ops.wm.obj_import(filepath=paths[i],forward_axis='Y',up_axis='Z')
        o=bpy.context.selected_objects[0]; o.data.transform(o.matrix_world); o.matrix_world=Matrix()
        o.data.transform(Matrix.Scale(.01,4)); o.name=i
        o.data.materials.clear(); o.data.materials.append(mat)
        w=o.modifiers.new('w','WELD'); w.merge_threshold=.0005
        if smooth:
            s=o.modifiers.new('s','LAPLACIANSMOOTH'); s.iterations=smooth; s.lambda_factor=.3; s.use_volume_preserve=True
        if sub:
            u=o.modifiers.new('u','SUBSURF'); u.levels=sub; u.render_levels=sub
        for p in o.data.polygons: p.use_smooth=True
        obs.append(o)
    return obs
def mat(name,col,rough=.4,sss=.0,trans=0,coat=0,alpha=1):
    m=bpy.data.materials.new(name); m.use_nodes=True
    b=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough
    b.inputs['Subsurface Weight'].default_value=sss; b.inputs['Subsurface Radius'].default_value=(.10,.06,.04); b.inputs['Subsurface Scale'].default_value=1
    b.inputs['Transmission Weight'].default_value=trans; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.25; b.inputs['Alpha'].default_value=alpha
    return m
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.use_denoising=True; s.cycles.denoiser='OPENIMAGEDENOISE'
    s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'
    return s
def bounds(obs):
    dg=bpy.context.evaluated_depsgraph_get(); lo=Vector((1e9,)*3); hi=-lo
    for o in obs:
        for c in o.bound_box:
            for k in range(3): lo[k]=min(lo[k],c[k]); hi[k]=max(hi[k],c[k])
    return lo,hi
def area(loc,target,size,power,col=(1,1,1)):
    l=bpy.data.lights.new('a','AREA'); l.size=size; l.energy=power; l.color=col
    o=bpy.data.objects.new('a',l); o.location=loc; bpy.context.collection.objects.link(o)
    o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def camera(loc,target,lens=70,fstop=None):
    c=bpy.data.cameras.new('c'); c.lens=lens; o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o)
    o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    c.clip_end=1000
    if fstop: c.dof.use_dof=True; c.dof.aperture_fstop=fstop; c.dof.focus_distance=(Vector(target)-Vector(loc)).length
    bpy.context.scene.camera=o; return o
def world(col,strength=1):
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True
    bg=next(n for n in w.node_tree.nodes if n.type=='BACKGROUND'); bg.inputs[0].default_value=(*col,1); bg.inputs[1].default_value=strength

def sm(o,it=6,sub=2):
    if o.modifiers: return
    w=o.modifiers.new('w','WELD'); w.merge_threshold=.0006
    u=o.modifiers.new('u','SUBSURF'); u.render_levels=sub; u.levels=0
    q=o.modifiers.new('s','LAPLACIANSMOOTH'); q.iterations=it; q.lambda_factor=.4; q.use_volume_preserve=True
    for p in o.data.polygons: p.use_smooth=True
def bone_mat(col=(.80,.755,.68)):
    m=bpy.data.materials['bone']; b=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'); nt=m.node_tree
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=.46; b.inputs['Subsurface Weight'].default_value=.5
    b.inputs['Subsurface Radius'].default_value=(.09,.05,.03); b.inputs['Coat Weight'].default_value=.12
    tc=nt.nodes.new('ShaderNodeTexCoord'); n1=nt.nodes.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value=26; n1.inputs['Detail'].default_value=8; n1.inputs['Roughness'].default_value=.65
    bu=nt.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=.10; bu.inputs['Distance'].default_value=.02
    nt.links.new(tc.outputs['Object'],n1.inputs['Vector']); nt.links.new(n1.outputs['Fac'] if 'Fac' in n1.outputs else n1.outputs[0],bu.inputs['Height']); nt.links.new(bu.outputs[0],b.inputs['Normal'])
def skin(box=None,col=(.75,.88,1),power=3.0,strength=.85):
    m=bpy.data.materials.new('skin'); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear()
    out=nt.nodes.new('ShaderNodeOutputMaterial'); mix=nt.nodes.new('ShaderNodeMixShader'); tr=nt.nodes.new('ShaderNodeBsdfTransparent')
    g=nt.nodes.new('ShaderNodeBsdfPrincipled'); g.inputs['Base Color'].default_value=(*col,1); g.inputs['Roughness'].default_value=.22; g.inputs['Coat Weight'].default_value=.6; g.inputs['Coat Roughness'].default_value=.08
    lw=nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value=.5
    pw=nt.nodes.new('ShaderNodeMath'); pw.operation='POWER'; pw.inputs[1].default_value=power
    mu=nt.nodes.new('ShaderNodeMath'); mu.operation='MULTIPLY_ADD'; mu.inputs[1].default_value=strength; mu.inputs[2].default_value=.035
    nt.links.new(lw.outputs['Facing'],pw.inputs[0]); nt.links.new(pw.outputs[0],mu.inputs[0]); nt.links.new(mu.outputs[0],mix.inputs[0]); nt.links.new(tr.outputs[0],mix.inputs[1]); nt.links.new(g.outputs[0],mix.inputs[2]); nt.links.new(mix.outputs[0],out.inputs[0])
    import bmesh
    obs=load(elements(['skin']),m,0,0)
    for o in obs:
        bm=bmesh.new(); bm.from_mesh(o.data)
        if box:
            lo,hi=box; bmesh.ops.delete(bm,geom=[v for v in bm.verts if not all(lo[k]<v.co[k]<hi[k] for k in range(3))],context='VERTS')
        bm.to_mesh(o.data); bm.free(); print('SKIN',o.name,len(o.data.vertices))
        q=o.modifiers.new('s','LAPLACIANSMOOTH'); q.iterations=8; q.lambda_factor=.6; q.use_volume_preserve=True
    return obs
def backdrop(cam,target,inner,outer,dist=14,r=.55,cx=.5,cy=.5):
    # degradado radial detrás del sujeto, siempre de frente a la cámara
    m=bpy.data.materials.new('bg'); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear()
    out=nt.nodes.new('ShaderNodeOutputMaterial'); e=nt.nodes.new('ShaderNodeEmission'); tc=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); gr=nt.nodes.new('ShaderNodeTexGradient'); gr.gradient_type='SPHERICAL'; cr=nt.nodes.new('ShaderNodeValToRGB')
    mp.inputs['Location'].default_value=(-cx/r,-cy/r,0); mp.inputs['Scale'].default_value=(1/r,1/r,0)
    cr.color_ramp.interpolation='EASE'; cr.color_ramp.elements[0].color=(*outer,1); cr.color_ramp.elements[1].color=(*inner,1)
    nt.links.new(tc.outputs['Window'],mp.inputs[0]); nt.links.new(mp.outputs[0],gr.inputs[0]); nt.links.new(gr.outputs[0],cr.inputs[0]); nt.links.new(cr.outputs[0],e.inputs[0]); nt.links.new(e.outputs[0],out.inputs[0])
    d=(Vector(target)-cam.location).normalized(); bpy.ops.mesh.primitive_plane_add(size=120,location=Vector(target)+d*dist,rotation=cam.rotation_euler); o=bpy.context.object; o.data.materials.append(m); o.visible_diffuse=False; o.visible_glossy=False; o.visible_shadow=False; o.visible_transmission=False; return o
def open_():
    bpy.ops.wm.open_mainfile(filepath=P+'skel.blend'); return bpy.context.scene

def build():
    names=set(r[1] for r in csv.reader(open(B+'partof_element_parts.txt'),delimiter='\t') if len(r)>2)
    rx=re.compile(r'^(right|left) (femur|patella|tibia|fibula|humerus|radius|ulna|talus|calcaneus|cuboid bone|navicular bone.*|.*cuneiform.*|.*metatarsal.*|.*metacarpal.*|.*phalanx.*|scaphoid|lunate|triquetral|pisiform|trapezium|trapezoid|capitate|hamate|clavicle|.*sesamoid.*)$')
    limb=[n for n in names if rx.match(n) and not re.search('artery|vein|nerve|muscle|ligament',n)]
    s=reset(); m=mat('bone',(.82,.79,.74),.42,.25,0,.15); d=mat('disc',(.32,.55,.72),.3,.4,0,.4)
    disc=elements([n for n in names if 'intervertebral disk of' in n or 'intervertebral symphysis' in n])
    bone=elements(['skeleton (in vivo)']+limb)-disc
    obs=load(bone,m,0,0)+load(disc,d,0,0)
    idx={}
    for n in limb+[x for x in names if re.search(r'vertebra$|scapula$|hip bone$|sacrum$|rib$|costal cartilage$|sternum|manubrium|skull|mandible|cranium',x)]:
        for i in elements([n]):
            if i in bpy.data.objects: idx.setdefault(i,n)
    for o in obs: o['part']=idx.get(o.name,'disc' if o.name in disc else '?')
    for n in('right femur','right patella','right tibia','right humerus','right clavicle','right hip bone','third lumbar vertebra','right talus','right calcaneus','right radius'):
        e=[o for o in obs if o['part']==n]
        if e: a,b=bounds(e); print(n,len(e),sum(len(o.data.vertices) for o in e),[round(x,2) for x in a],[round(x,2) for x in b])
        else: print(n,'MISSING',[r for r in elements([n])])
    print('unnamed',sum(o['part']=='?' for o in obs),len(obs),bounds(obs))
    bpy.ops.wm.save_as_mainfile(filepath=P+'skel.blend')
# stop: objetivo, cámara (azimut° 0=frente, 90=su derecha, 180=espalda; elevación°, distancia), lente
STOPS=[('inicio',(-.1,-.5,11.9),158,5,14.2,58),
 ('hombro',(-1.55,-.75,12.75),128,14,8.0,58),
 ('columna',(0,-.75,9.6),166,3,8.4,58),
 ('cadera',(-.95,-.75,8.1),112,5,8.2,58),
 ('rodilla',(-.75,-.85,3.75),40,6,8.0,58),
 ('tobillo',(-.68,-1.0,0.05),64,10,6.4,58)]
def pos(t,az,el,d):
    a=math.radians(az); e=math.radians(el); return Vector(t)+Vector((-math.sin(a)*math.cos(e),-math.cos(a)*math.cos(e),math.sin(e)))*d
class Stage:
    def __init__(self,rx,ry,spp,shift=-.15):
        s=self.s=open_(); bone_mat()
        for o in s.objects:
            if len(o.data.vertices)<6000: sm(o,5,1)
            else:
                for p in o.data.polygons: p.use_smooth=True
        self.sk=skin(((-9,-9,-9),(9,9,15.2)),power=2.6,strength=.7)
        
        for o in self.sk:   # maniquí neutro: la pelvis se alisa
            g=o.vertex_groups.new(name='p')
            ix=[v.index for v in o.data.vertices if abs(v.co.x)<.72 and 6.3<v.co.z<8.3 and v.co.y<-.6]
            g.add(ix,1,'REPLACE'); q=o.modifiers.new('n','SMOOTH'); q.factor=.9; q.iterations=900; q.vertex_group='p'; print('PELVIS',len(ix))
        T=Vector((0,0,0)); c=self.c=camera((0,-9,1),(0,0,0),58,2.4); c.data.shift_x=shift
        world((.02,.05,.09),1); self.bg=backdrop(c,T,(.085,.21,.32),(.004,.011,.019),r=.62,cx=.66,cy=.55); self.bg.parent=c; self.bg.matrix_parent_inverse=c.matrix_world.inverted()
        rig=self.rig=bpy.data.objects.new('rig',None); s.collection.objects.link(rig); self.L=[]
        for loc,size,pw,col in(((-3.6,3.0,3.8),2.2,215,(1,.93,.84)),((3.6,-4.2,2.4),2.2,820,(.42,.74,1)),((-4.6,-3.4,-1.5),1.5,300,(.55,.82,1)),((0,6,-3),4,30,(.5,.7,1))):
            l=area(loc,(0,0,0),size,pw,col); l.parent=rig; self.L.append((l,pw,Vector(loc),size))
        s.cycles.samples=spp; s.cycles.transparent_max_bounces=10; s.cycles.max_bounces=6; s.render.threads_mode='FIXED'; s.render.threads=4; s.render.resolution_x=rx; s.render.resolution_y=ry; s.render.use_persistent_data=True; s.view_settings.look='AgX - Medium High Contrast'
        s.render.image_settings.file_format='PNG'
    def set(self,t,az,el,d,lens,fstop=2.4):
        c=self.c; T=Vector(t); c.location=pos(t,az,el,d); q=(T-c.location).to_track_quat('-Z','Y'); c.rotation_euler=q.to_euler(); c.data.lens=lens; c.data.dof.focus_distance=d; c.data.dof.aperture_fstop=fstop
        k=d/8.2; self.rig.location=T; self.rig.rotation_euler=(0,0,-math.radians(az)+math.pi+math.pi)
        for l,pw,loc,size in self.L: l.location=Vector((loc.x,-loc.y,loc.z))*k; l.data.energy=pw*k*k; l.data.size=size*k; l.rotation_euler=(-l.location).to_track_quat('-Z','Y').to_euler()
    def render(self,path):
        self.s.render.filepath=path; bpy.ops.render.render(write_still=True)

import time,os
def interp(u):  # u en 0..5, spline monótona sencilla sobre las paradas
    i=min(int(u),len(STOPS)-2); f=u-i
    def v(k):
        g=lambda j: STOPS[max(0,min(len(STOPS)-1,j))]
        gv=lambda j:(list(g(j)[1])+[g(j)[2],g(j)[3],g(j)[4]])[k]
        p0,p1,p2,p3=gv(i-1),gv(i),gv(i+1),gv(i+2)
        def m(a,b,c): d1=b-a; d2=c-b; return 0 if d1*d2<=0 else 2*d1*d2/(d1+d2)
        m1=m(p0,p1,p2) if i>0 else (p2-p1); m2=m(p1,p2,p3) if i+2<len(STOPS) else (p2-p1)
        return (2*f**3-3*f*f+1)*p1+(f**3-2*f*f+f)*m1+(-2*f**3+3*f*f)*p2+(f**3-f*f)*m2
    x=[v(k) for k in range(6)]; return x[:3],x[3],x[4],x[5]
N=20
def export():
    from PIL import Image
    os.makedirs('public/journey',exist_ok=True)
    for z in [s[0] for s in STOPS]:
        im=Image.open(P+f'out/still/{z}.png').convert('RGB')
        for w in (900,1600,2400): im.resize((w,w*9//16),Image.LANCZOS).save(f'public/img/zona-{z}-{w}.webp',quality=84,method=5)
    for i in range(N*5+1): Image.open(P+f'out/frames/{i:03d}.png').convert('RGB').save(f'public/journey/{i:03d}.webp',quality=74,method=5)
if __name__=='__main__':
    kind=sys.argv[1]
    if kind in('build','export'): globals()[kind](); sys.exit()
    os.makedirs(P+'out/still',exist_ok=True); os.makedirs(P+'out/frames',exist_ok=True)
    if kind=='still': st=Stage(2400,1350,14); jobs=[(P+f'out/still/{s[0]}.png',float(i)) for i,s in enumerate(STOPS)]
    else: st=Stage(1200,675,6); jobs=[(P+f'out/frames/{i:03d}.png',i/N) for i in range(N*5+1)]
    for f,u in jobs:
        if os.path.exists(f): continue
        a=time.time(); t,az,el,d=interp(u); st.set(t,az,el,d,58); st.render(f); print('TT',os.path.basename(f),round(time.time()-a,1),flush=True)
