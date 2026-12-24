import math,random,sys,subprocess
import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
W,H,FPS,DUR=1080,1920,24,78.18
pi,sin,cos=math.pi,math.sin,math.cos
def cari_font():
    for n in ("DejaVuSans-Bold.ttf","arialbd.ttf","Arial Bold.ttf","Roboto-Bold.ttf"):
        try: ImageFont.truetype(n,20); return n
        except OSError: pass
    sys.exit("Font tidak ditemukan. Taruh DejaVuSans-Bold.ttf di folder skrip.")
FB=cari_font(); F=lambda s:ImageFont.truetype(FB,s)
def ease(u): u=min(1,max(0,u)); return u*u*(3-2*u)
def lerp(a,b,u): return a+(b-a)*u
rng=np.random.default_rng(7)
def noise(h,w,c): return cv2.resize(rng.random((c,int(c*w/h)+1)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC)

# sprite = RGBA premultiplied uint8
def pm(rgb,a):
    a=np.clip(a,0,1)[...,None]
    return np.dstack([np.clip(rgb,0,255)*a,a*255]).astype(np.uint8)
def pil(im):
    a=np.array(im).astype(np.float32); return pm(a[...,:3],a[...,3]/255)
def put(dst,sp,x,y,s=1.0,ang=0,al=1.0,sy=None):
    h,w=sp.shape[:2]; sy=s if sy is None else sy
    c,n=cos(ang),sin(ang)
    m=np.float32([[c*s,-n*sy,0],[n*s,c*sy,0]]); m[:,2]=[x,y]; m[:,2]-=m[:,:2]@[w/2,h/2]
    p=m[:,:2]@np.float32([[0,w,w,0],[0,0,h,h]])+m[:,2:]
    x0,y0=max(int(p[0].min()),0),max(int(p[1].min()),0); x1,y1=min(int(p[0].max())+2,W),min(int(p[1].max())+2,H)
    if x1<=x0 or y1<=y0 or al<=0: return
    m[0,2]-=x0; m[1,2]-=y0
    q=cv2.warpAffine(sp,m,(x1-x0,y1-y0),flags=cv2.INTER_LINEAR)
    if al<1: q=cv2.convertScaleAbs(q,alpha=al)
    r=dst[y0:y1,x0:x1]
    cv2.add(cv2.multiply(r,cv2.cvtColor(255-q[...,3],cv2.COLOR_GRAY2RGB),scale=1/255),q[...,:3],dst=r)

# ---- daun talas 3D (height map + pencahayaan) ----
def leaf():
    w,h=1300,1600
    pts=[(650,430),(760,250),(900,150),(1060,190),(1180,360),(1225,600),(1150,900),(980,1180),(780,1420),(650,1560),
         (520,1420),(320,1180),(150,900),(75,600),(120,360),(240,190),(400,150),(540,250)]
    P=np.array(pts,float); n=len(P); sm=[]
    for i in range(n):
        p0,p1,p2,p3=(P[(i+k)%n] for k in (-1,0,1,2))
        for t in np.linspace(0,1,14,endpoint=False):
            if i in (n-1,): sm.append(p1+(p2-p1)*t)
            else: sm.append(.5*(2*p1+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t**3))
    sm=np.int32(sm)
    m=np.zeros((h,w),np.uint8); cv2.fillPoly(m,[sm],255,cv2.LINE_AA)
    c=(650,620); v=np.zeros((h,w),np.float32)
    def vein(p,q,th,bend):
        t=np.linspace(0,1,40)[:,None]; mid=(np.array(p)+q)/2+bend
        k=(1-t)**2*p+2*t*(1-t)*mid+t*t*np.array(q)
        for i in range(39): cv2.line(v,tuple(k[i].astype(int)),tuple(k[i+1].astype(int)),float(1-i/55),max(1,int(th*(1-i/42))),cv2.LINE_AA)
        return k
    for q,b in (((650,1530),(0,0)),((1130,840),(40,-70)),((170,840),(-40,-70)),((1070,260),(60,40)),((230,260),(-60,40))):
        k=vein(c,q,24,b)
        for j in (10,18,26):
            a=math.atan2(q[1]-c[1],q[0]-c[0])
            for sg in (-1,1):
                e=k[j]+230*(1-j/45)*np.array([cos(a+sg*.85),sin(a+sg*.85)])
                vein(tuple(k[j]),tuple(e),9,(sg*15,15))
    v1=cv2.GaussianBlur(v,(0,0),5)
    yy,xx=np.mgrid[0:h,0:w].astype(np.float32)
    r=np.hypot((xx-650)/600,(yy-750)/800)
    ripple=np.sin(np.arctan2(yy-620,xx-650)*9)*np.clip(r-.45,0,1)*40
    z=170*np.clip(1-r*r,0,1)+ripple+v1*16+noise(h,w,90)*5
    gy,gx=np.gradient(cv2.GaussianBlur(z,(0,0),3))
    N=np.dstack([-gx,-gy,np.ones_like(z)*.9]); N/=np.linalg.norm(N,axis=2,keepdims=True)
    Lv=np.array([-.5,-.6,.62]); Lv/=np.linalg.norm(Lv)
    d=np.clip(N@Lv,0,1); Hv=Lv+[0,0,1]; Hv/=np.linalg.norm(Hv)
    sp=np.clip(N@Hv,0,1)**30
    base=np.array([38,128,62],np.float32)+(noise(h,w,14)-.5)[...,None]*[30,40,10]+np.clip(1-r,0,1)[...,None]*[24,40,0]
    col=base*(.38+.85*d)[...,None]+sp[...,None]*[110,140,150]+v1[...,None]*[95,110,35]
    edge=cv2.distanceTransform(m,cv2.DIST_L2,5)
    col=col+np.clip(1-edge/14,0,1)[...,None]*[60,80,10]
    return pm(col,m/255.)
LEAF=leaf()
def shadow_of(sp,bl=35,al=.45):
    a=cv2.GaussianBlur(cv2.copyMakeBorder(sp[...,3],80,80,80,80,0),(0,0),bl)/255.
    return pm(np.zeros(a.shape+(3,)),a*al)
LSH=shadow_of(LEAF)

# ---- tetesan kaca ----
def drop(R=200):
    s=R+20; y,x=np.mgrid[-s:s,-s:s].astype(np.float32)/R
    r=np.hypot(x,y); z=np.sqrt(np.clip(1-r*r,0,1))
    a=np.clip((1-r)*R/1.5,0,1)
    low=np.exp(-(((x-.18)/.45)**2+((y-.5)/.25)**2))
    col=np.array([150,215,235],np.float32)*(.55+.35*np.clip(y+.5,0,1))[...,None]+low[...,None]*[130,110,40]
    rim=np.clip((r-.72)/.28,0,1)**2
    col=col*(1-.55*rim)[...,None]
    spec=np.exp(-(((x+.38)/.17)**2+((y+.42)/.11)**2))+.8*np.exp(-(((x+.12)/.06)**2+((y+.6)/.05)**2))+.5*np.exp(-((r-.9)/.05)**2)*np.clip(y,0,1)
    col=col*(1-np.clip(spec,0,1))[...,None]+255*np.clip(spec,0,1)[...,None]
    al=a*np.clip(.42+.55*rim+spec+low*.45,0,1)
    return pm(col,al)
DR=drop()
def dshadow():
    y,x=np.mgrid[-100:100,-260:260].astype(np.float32)
    a=np.clip(1-np.hypot(x/240,y/90),0,1)**.8
    return pm(np.zeros(a.shape+(3,))+[0,30,10],a*.6)
DSH=dshadow()
CAU=pm(np.zeros((200,520,3))+[215,255,170],np.clip(1-np.hypot((np.arange(520)-260)/150,(np.arange(200)[:,None]-100)/42),0,1)*.75)
def droplet(im,x,y,r,sq=0,al=1.0,sh=True):
    """x,y = titik pusat; r = jari-jari"""
    s=r/200
    if sh:
        put(im,DSH,x+r*.25,y+r*.82,s*1.05,al=al); put(im,CAU,x+r*.2,y+r*.95,s,al=al)
    put(im,DR,x,y+r*sq,s*(1+sq),al=al,sy=s*(1-sq))

def dot(r,col,soft=1.6):
    y,x=np.mgrid[-r:r,-r:r].astype(np.float32)
    return pm(np.zeros((2*r,2*r,3))+col,np.clip(1-np.hypot(x,y)/r,0,1)**soft)
GLOW=dot(600,[255,236,160],1.8); BOK=dot(60,[225,255,180],.35); SPK=dot(14,[255,255,230],1.2)
def dirt(seed):
    r=random.Random(seed); im=Image.new("RGBA",(60,60)); d=ImageDraw.Draw(im)
    p=[(30+cos(i*pi/4)*r.uniform(12,27),30+sin(i*pi/4)*r.uniform(12,27)) for i in range(8)]
    d.polygon(p,fill=(128,86,44,255)); d.polygon([(30,30)]+p[4:7],fill=(178,132,78,255))
    return pil(im)
DIRT=[dirt(i) for i in range(5)]

def grad(st):
    y=np.linspace(0,1,H)
    g=np.stack([np.interp(y,[s[0] for s in st],[s[1][c] for s in st]) for c in range(3)],1)
    return np.repeat(g[:,None],W,1).astype(np.uint8)
def garden(c,seed,bright=1.0):
    im=grad(c); r=random.Random(seed)
    for _ in range(38):
        put(im,LEAF,r.uniform(-80,1160),r.uniform(-50,1950),r.uniform(.14,.4),r.uniform(-pi,pi),al=r.uniform(.6,.95))
    im=cv2.GaussianBlur(im,(0,0),22)
    for _ in range(45): put(im,BOK,r.uniform(0,W),r.uniform(0,H),r.uniform(.3,1.4),al=r.uniform(.1,.35))
    put(im,GLOW,900,80,1.3,al=.7*bright)
    y,x=np.mgrid[0:H,0:W]
    vg=1-.5*np.clip(np.hypot((x-540)/760,(y-850)/1250)-.35,0,1)
    return (im*vg[...,None]).astype(np.uint8)
BG={"hujan":garden([(0,(110,160,165)),(.5,(70,125,100)),(1,(18,55,42))],3,.45),
    "cerah":garden([(0,(255,220,140)),(.45,(150,190,110)),(1,(30,80,45))],9,1.0),
    "lab":grad([(0,(8,20,45)),(.5,(18,55,90)),(1,(5,14,32))]),
    "peta":grad([(0,(12,40,48)),(.5,(30,90,82)),(1,(8,30,30))]),
    "bersih":grad([(0,(215,240,250)),(.55,(150,205,230)),(1,(40,90,130))])}
for k in ("lab","peta"):
    for _ in range(60): put(BG[k],BOK,random.uniform(0,W),random.uniform(0,H),random.uniform(.05,.5),al=random.uniform(.1,.3))

def rain(im,t,n=70):
    o=im.copy(); r=random.Random(1)
    for i in range(n):
        x=r.uniform(0,1200); v=r.uniform(1500,2400); y=(r.uniform(0,2100)+t*v)%2100-100
        cv2.line(o,(int(x),int(y)),(int(x-12),int(y+r.uniform(40,95))),(210,238,245),2,cv2.LINE_AA)
    cv2.addWeighted(o,.45,im,.55,0,dst=im)
def motes(im,t):
    r=random.Random(5)
    for i in range(30):
        put(im,SPK,(r.uniform(0,W)+30*sin(t*.5+i))%W,(r.uniform(0,H)-t*r.uniform(15,40))%H,r.uniform(.4,1),al=.45+.4*sin(t*2+i))
def daun(im,x,y,s,a=0,sy=None):
    put(im,LSH,x+35,y+60,s,a,sy=sy); put(im,LEAF,x,y,s,a,sy=sy)

# ---- teks ----
def pill(txt,sz=60,bg=(8,38,28,225),fc=(255,255,255),key=()):
    f=F(sz)
    while f.getlength(txt)>940: sz-=2; f=F(sz)
    w=int(f.getlength(txt))+70; h=int(sz*1.75)
    im=Image.new("RGBA",(w,h)); d=ImageDraw.Draw(im)
    d.rounded_rectangle([0,0,w-1,h-1],h//2,fill=bg)
    x=35
    for word in txt.split():
        hot=word.strip('.,?!"…').lower() in key
        d.text((x,h/2),word,font=f,fill=(255,218,70) if hot else fc,anchor="lm"); x+=f.getlength(word+" ")
    return pil(im)
def title(txt,sz,col,out=(6,40,30)):
    f=F(sz)
    while f.getlength(txt)>960: sz-=4; f=F(sz)
    im=Image.new("RGBA",(1080,int(sz*1.8))); d=ImageDraw.Draw(im)
    d.text((540,sz*.9+8),txt,font=f,fill=(0,0,0,110),anchor="mm",stroke_width=12,stroke_fill=(0,0,0,110))
    d.text((540,sz*.9),txt,font=f,fill=col,anchor="mm",stroke_width=10,stroke_fill=out)
    return pil(im)
TC={}
def lab(im,txt,x,y,sz=44,al=1.0,bg=(255,250,230,240),fc=(20,60,45)):
    k=(txt,sz,bg)
    if k not in TC: TC[k]=pill(txt,sz,bg,fc)
    put(im,TC[k],x,y,lerp(.85,1,al),al=al)

# ---- globe 3D ----
def tex():
    im=Image.new("RGB",(1440,720),(44,128,168)); d=ImageDraw.Draw(im)
    X=lambda p:[((lo+180)*4,(90-la)*4) for lo,la in p]
    land=[[(-10,36),(0,50),(10,55),(30,70),(70,73),(110,75),(160,70),(178,66),(160,60),(140,52),(130,42),(122,39),(122,30),(110,21),(106,19),(109,12),(105,9),(100,13),(103,2),(99,8),(97,17),(90,22),(86,20),(80,15),(77,8),(73,17),(68,23),(57,25),(48,30),(56,24),(52,17),(43,13),(35,28),(30,31),(26,40),(10,44),(-9,44)],
      [(-17,15),(-5,36),(11,37),(32,31),(43,12),(51,11),(40,-5),(35,-25),(19,-35),(12,-17),(8,4),(-8,5)],
      [(114,-22),(130,-12),(142,-11),(153,-28),(145,-39),(130,-32),(115,-34)],
      [(95,6),(106,-6),(102,-5),(96,3)],[(105,-6),(115,-8),(105,-7.5)],[(109,1),(117,7),(119,1),(115,-4),(110,-3)],
      [(119,1),(125,1),(121,-2),(123,-5),(120,-5)],[(131,-1),(141,-3),(150,-10),(138,-8)],[(120,18),(122,18),(126,7),(122,13)],[(80,9),(82,7),(80,6)],[(130,31),(141,35),(142,44),(132,35)]]
    for p in land: d.polygon(X(p),fill=(126,176,96))
    a=np.array(im)
    masks=[]
    for p in ([(73,17),(80,17),(81,14),(77,8),(75,11)],[(92,24),(108,22),(110,12),(119,6),(127,9),(130,0),(141,-3),(138,-9),(105,-8),(95,6),(97,17)]):
        m=Image.new("L",im.size); ImageDraw.Draw(m).polygon(X(p),fill=255)
        masks.append((np.array(m)>0)&(a[...,1]>150))
    return a,masks
TEX,MK=tex()
GR=400
yy,xx=np.mgrid[-GR:GR,-GR:GR].astype(np.float32)/GR
ZZ=np.sqrt(np.clip(1-xx*xx-yy*yy,0,1)); GA=np.clip((1-np.hypot(xx,yy))*GR/1.5,0,1)
GL=(.35+.75*np.clip(-.45*xx-.5*yy+.75*ZZ,0,1))
def globe(lon0,lat0,hi):
    t=TEX.copy().astype(np.float32)
    for m,h in zip(MK,hi): t[m]=t[m]*(1-h)+np.array([255,196,50])*h
    p=math.radians(lat0); Y=-yy
    y2=Y*cos(p)+ZZ*sin(p); z2=-Y*sin(p)+ZZ*cos(p)
    lat=np.degrees(np.arcsin(np.clip(y2,-1,1))); lon=lon0+np.degrees(np.arctan2(xx,z2))
    c=cv2.remap(t,(((lon+180)%360)*4).astype(np.float32),((90-lat)*4).astype(np.float32),cv2.INTER_LINEAR)
    c=c*GL[...,None]+((1-ZZ)**2*130)[...,None]*[.4,.9,1]
    return pm(c,GA)
def gpos(lon,lat,lon0,lat0,cy,s):
    a,b,p=math.radians(lon-lon0),math.radians(lat),math.radians(lat0)
    x=cos(b)*sin(a); y=sin(b); z=cos(b)*cos(a)
    y,z=y*cos(p)-z*sin(p),y*sin(p)+z*cos(p)
    return int(540+x*GR*s),int(cy-y*GR*s)

# ---- struktur mikro 3D ----
def proj(p,yaw,sc,cx,cy,tilt=.95):
    x,y,z=p[...,0],p[...,1],p[...,2]
    X=x*cos(yaw)-y*sin(yaw); Y=x*sin(yaw)+y*cos(yaw)
    d=Y*cos(tilt)-z*sin(tilt); up=Y*sin(tilt)+z*cos(tilt)
    k=1800/(1800+up*0+Y*cos(tilt)*.9)
    return np.stack([cx+X*sc*k,cy-(Y*cos(tilt)+z*sin(tilt))*sc*k],-1),Y
def prism(im,cx0,cy0,rad,h0,h1,col,n,yaw,sc,scx,scy,fill=True):
    ang=np.arange(n)*2*pi/n+pi/6
    base=np.stack([cx0+rad*np.cos(ang),cy0+rad*np.sin(ang)],1)
    bot,_=proj(np.c_[base,np.full(n,h0)],yaw,sc,scx,scy); top,_=proj(np.c_[base,np.full(n,h1)],yaw,sc,scx,scy)
    col=np.array(col)
    for i in range(n):
        j=(i+1)%n; a=ang[i]+pi/n+yaw
        if sin(a)>0.05: continue
        L=.42+.4*max(0,cos(a-4))
        cv2.fillConvexPoly(im,np.int32([bot[i],bot[j],top[j],top[i]]),(col*L).tolist(),cv2.LINE_AA)
    cv2.fillConvexPoly(im,np.int32(top),(col*.98).tolist(),cv2.LINE_AA)
    cv2.polylines(im,[np.int32(top)],True,np.minimum(col*1.3,255).tolist(),2,cv2.LINE_AA)
def comb(im,yaw,sc,cx,cy,R=105,n=3):
    cells=[]
    for q in range(-n,n+1):
        for r in range(-n,n+1):
            if abs(q+r)<=n: cells.append((R*1.732*(q+r/2),R*1.5*r))
    cells.sort(key=lambda c:-(c[0]*sin(yaw)+c[1]*cos(yaw)))
    ang=np.arange(7)*pi/3+pi/6
    for x,y in cells:
        ring=np.stack([x+R*np.cos(ang),y+R*np.sin(ang)],1); inr=np.stack([x+R*.76*np.cos(ang),y+R*.76*np.sin(ang)],1)
        P=lambda a,z:proj(np.c_[a,np.full(7,z)],yaw,sc,cx,cy)[0]
        ob,ot,it,ib=P(ring,0),P(ring,80),P(inr,80),P(inr,12)
        cv2.fillConvexPoly(im,np.int32(ib),(30,82,104),cv2.LINE_AA)
        for i in range(6):
            a=ang[i]+pi/6+yaw
            if sin(a)>0: cv2.fillConvexPoly(im,np.int32([ib[i],ib[i+1],it[i+1],it[i]]),(np.array((80,160,160))*(.55+.3*max(0,cos(a-1)))).tolist(),cv2.LINE_AA)
            else: cv2.fillConvexPoly(im,np.int32([ob[i],ob[i+1],ot[i+1],ot[i]]),(np.array((90,175,165))*(.5+.35*max(0,cos(a-4)))).tolist(),cv2.LINE_AA)
            cv2.fillConvexPoly(im,np.int32([ot[i],ot[i+1],it[i+1],it[i]]),(150+i*4,228,210),cv2.LINE_AA)
        for i in range(6):   # tingkat kedua: tonjolan kecil
            prism(im,x+R*.88*cos(ang[i]),y+R*.88*sin(ang[i]),R*.11,80,108,(205,245,232),8,yaw,sc,cx,cy)
def pillars(im,yaw,sc,cx,cy):
    cells=[((i+(j%2)*.5)*125-280,j*115-170) for i in range(5) for j in range(4)]
    cells.sort(key=lambda c:-(c[0]*sin(yaw)+c[1]*cos(yaw)))
    for x,y in cells: prism(im,x,y,34,0,150,(120,200,120),12,yaw,sc,cx,cy)

# ---- adegan ----
ST=[0,3.85,15.4,25.9,38.0,49.45,57.75,65.95,DUR]
def s1(t,d):
    im=BG["hujan"].copy(); z=1+.1*ease(t/d)
    daun(im,540,830,.93*z,.08)
    for x,y,r,ph in ((420,560,88,0),(700,800,120,.9),(350,870,58,1.7),(780,520,44,2.4),(560,400,36,3)):
        k=ease((t-ph*.25)/.45)
        if k>0: droplet(im,540+(x-540)*z+22*t,830+(y-830)*z-(1-k)*500+7*t,r*z*(1+.04*sin(t*3+ph)),.12*max(0,sin((t-ph*.25-.45)*14))*math.exp(-max(0,t-ph*.25-.45)*4),al=min(1,k*2))
    rain(im,t); return im
def s2(t,d):
    im=BG["hujan"].copy(); z=1.2-.22*ease(t/4)
    daun(im,540,830,.93*z,.08+.04*sin(t*.6))
    for k,(x,y,r,t0,v) in enumerate(((330,470,78,0,1),(700,430,100,1.8,1.1),(400,640,60,4,1.25),(760,600,70,6.5,1.15))):
        u=max(0,(t-t0)/4.2)%1.25
        px=x+(560-x)*u**1.5+40*sin(u*3+k); py=y+620*u**1.7*v
        a=ease((t-t0)/.4)*(1-ease((u-1)/.2))
        droplet(im,px,py,r*z,.05*sin(t*9+k),al=a)
        for j in range(1,5):
            uu=u-j*.05
            if uu>0: put(im,SPK,x+(560-x)*uu**1.5+40*sin(uu*3+k),y+620*uu**1.7*v,1.2,al=a*(1-j/5))
    rain(im,t,35)
    if t>8.3: lab(im,"Kenapa tidak basah?",540,230,62,ease((t-8.3)/.4),(255,208,60,245),(25,50,35))
    return im
def s3(t,d):
    im=BG["peta"].copy(); u=ease(t/3.5)
    lon0=lerp(5,96,u); s=.9+.3*ease((t-2)/6)
    h=(ease((t-2.2)/.6),ease((t-3.9)/.6))
    put(im,GLOW,540,620,.9,al=.35)
    put(im,globe(lon0,lerp(0,10,u),h),540,620,s)
    for lon,la,txt,dx,dy,k in ((77,12,"India Selatan",-170,230,h[0]),(110,4,"Asia Tenggara",170,330,h[1])):
        if k>0:
            p=gpos(lon,la,lon0,lerp(0,10,u),620,s)
            cv2.line(im,p,(p[0]+dx//2,p[1]+int(dy*.8)),(255,240,190),4,cv2.LINE_AA); cv2.circle(im,p,11,(255,255,255),-1,cv2.LINE_AA)
            lab(im,txt,p[0]+dx//2,p[1]+int(dy*.8),40,k)
    k=ease((t-6.8)/.7)
    if k>0: daun(im,540,1420+400*(1-k),.33*k,.1*sin(t)); droplet(im,520,1350+400*(1-k),55*k,sh=False)
    lab(im,"Peta konsep",540,130,30,1,(0,0,0,140),(255,255,255))
    return im
def s4(t,d):
    im=BG["lab"].copy(); u=ease(t/3.5)
    k=ease((t-6.4)/.8)
    put(im,GLOW,540,560,1,al=.25)
    comb(im,.25+t*.045,lerp(2.1,1.0,u)*lerp(1,.93,k),540,lerp(820,640,k))
    lab(im,"TALAS: sarang lebah, 2 tingkat",540,210,46,ease((t-1.5)/.4))
    if k>0:
        pillars(im,.35-t*.04,.9,540,1520+600*(1-k))
        lab(im,"TERATAI: pilar",540,1280,46,k,(160,230,150,245))
    lab(im,"Ilustrasi mikroskopik",540,1800,30,1,(0,0,0,140),(255,255,255))
    return im
def s5(t,d):
    im=BG["lab"].copy(); sc=1.35+.1*ease(t/d)
    put(im,GLOW,540,500,1.1,al=.3)
    comb(im,.3+.02*t,sc,540,1080,105,3)
    fall=ease(t/1.3)
    hop=0
    if t>8: q=(t-8)/1.1; hop=190*abs(sin(q*pi))*math.exp(-q*.45)
    cy=lerp(-250,645,fall)-hop
    droplet(im,540,cy,270,.04*sin(t*5)*math.exp(-max(0,t-1.3)*.5),sh=False)
    if 2<t<7:
        w=lerp(120,960,(t-2)/3 if t<5 else 1)
        o=im.copy(); cv2.ellipse(o,(540,1070),(int(w/2),int(w/5)),0,0,360,(255,235,130),10,cv2.LINE_AA); cv2.addWeighted(o,.6,im,.4,0,dst=im)
    lab(im,"Lapisan lilin alami",540,230,48,ease((t-2)/.4)*(1-ease((t-5)/.4)),(255,225,110,245))
    if t>4.8 and hop<10:
        for x in (440,540,640):
            put(im,SPK,x,905,2.4,al=.6+.4*sin(t*8+x))
        lab(im,"Hanya ujungnya yang tersentuh",540,230,48,ease((t-5.2)/.4))
    return im
def s6(t,d):
    im=BG["bersih"].copy(); R=250; base=930
    cv2.rectangle(im,(0,base),(W,base+46),(44,140,70),-1); cv2.rectangle(im,(0,base+46),(W,H),(30,100,55),-1)
    cv2.line(im,(0,base),(W,base),(170,230,150),6,cv2.LINE_AA)
    hop=0
    if t>4.6: q=(t-4.6)/1.0; hop=220*abs(sin(q*pi))*math.exp(-q*.3)
    land=math.exp(-((hop)/25)**2) if t>4.7 else 0
    cy=base-.866*R-hop
    old=im[base:].copy(); droplet(im,540,cy,R,.07*land,sh=False)
    im[base:]=old
    k=ease((t-.5)/2.2)
    if t<4.6:
        cx=int(540-R*.5); al=1-ease((t-4.1)/.5)
        o=im.copy(); th=math.radians(150*k)
        cv2.ellipse(o,(cx,base),(105,105),0,-150*k,0,(235,110,30),12,cv2.LINE_AA)
        cv2.line(o,(cx,base),(cx+230,base),(20,45,60),8,cv2.LINE_AA)
        cv2.line(o,(cx,base),(int(cx+240*cos(th)),int(base-240*sin(th))),(235,110,30),9,cv2.LINE_AA)
        cv2.circle(o,(cx,base),13,(20,45,60),-1,cv2.LINE_AA)
        cv2.addWeighted(o,al,im,1-al,0,dst=im)
        lab(im,f"Sudut kontak ≈ {int(150*k)}°",540,300,66,al,(20,55,85,240),(255,255,255))
    else:
        lab(im,"Bahkan MEMANTUL!",540,150,70,ease((t-4.6)/.3),(255,208,60,245),(25,50,35))
    lab(im,"Diagram ilustrasi",540,1800,30,1,(0,0,0,140),(255,255,255))
    return im
def s7(t,d):
    im=BG["cerah"].copy()
    daun(im,540,880,1.0,-.12)
    u=ease((t-.3)/6.2)
    pos=lambda u:(lerp(270,790,u),lerp(400,1000,u**1.25)+50*sin(u*5))
    x,y=pos(u); R=125
    r=random.Random(8); got=[]
    for i in range(16):
        ui=.08+i*.056; px,py=pos(ui); px+=r.uniform(-45,45); py+=r.uniform(20,80)
        if u<ui: put(im,DIRT[i%5],px,py,r.uniform(.7,1.1),i)
        else: got.append((i,ease((u-ui)/.1)))
    droplet(im,x,y,R+len(got)*1.5,.03*sin(t*9))
    for i,k in got:
        a=i*2.4+u*11; rr=(.25+.5*((i*7)%10)/10)*R*k
        put(im,DIRT[i%5],x+rr*cos(a),y+rr*sin(a),.6,a,al=.9)
    for i in range(12):
        uu=u*(i+1)/13-.06
        if uu>0: px,py=pos(uu); put(im,SPK,px+30*sin(i*3),py+20*cos(i*5),1.4,al=.5+.5*sin(t*6+i))
    motes(im,t); lab(im,"Membersihkan diri sendiri",540,210,48,ease((t-1.5)/.4))
    return im
def s8(t,d):
    im=BG["cerah"].copy(); put(im,GLOW,540,700,1.4,al=.25)
    z=1.12-.14*ease(t/d)
    daun(im,540,830,.95*z,.05+.025*sin(t*.8))
    for k,(x,y,r,t0) in enumerate(((400,520,90,.3),(690,640,75,2.6),(520,450,105,5.5))):
        u=max(0,(t-t0)/4.0)
        droplet(im,x+(200 if k%2==0 else -120)*u+520*u**3,y+230*u+1100*u**2.4,r*z,.04*sin(t*8+k),al=ease((t-t0+.3)/.4))
    motes(im,t)
    lab(im,"Bukan ditolak...",540,190,58,ease((t-.8)/.4)*(1-ease((t-7)/.4)))
    lab(im,"Tak ada tempat menempel!",540,190,56,ease((t-7.2)/.4),(255,208,60,245),(25,50,35))
    return im
SC=[s1,s2,s3,s4,s5,s6,s7,s8]

# ---- caption (mulai, selesai, teks) ----
C="""0.05 1.2 Pernah perhatikan...
1.23 2.3 daun talas yang
2.3 3.7 baru saja disiram hujan?
3.98 5.55 Airnya tidak menempel.
5.83 6.9 Tetesan-tetesan air
6.9 8.2 justru membulat
8.31 9.6 dan menggelinding
9.6 10.5 seperti mutiara kecil
10.5 11.8 di atas permukaan daun...
12.3 13.4 lalu mengapa air
13.4 15.2 tidak bisa membasahinya?
15.57 16.8 Talas sendiri berasal
16.8 18.8 dari India Selatan
18.9 20.1 dan Asia Tenggara,
20.1 21.1 dan sudah lama
21.1 22.4 dibudidayakan di berbagai wilayah
22.48 23.2 tropis. Tapi,
23.27 24.3 apakah asalnya yang
24.3 25.7 membuat daunnya istimewa?
26.07 27.2 Permukaan daun talas
27.2 28.2 ternyata memiliki struktur
28.2 30.2 mikro berbentuk sarang lebah,
30.36 31.15 dua tingkat,
31.2 32.3 bukan sekadar halus,
32.33 33.5 berbeda dengan daun
33.5 35.3 teratai yang berstruktur pilar.
35.65 36.7 Bagaimana struktur kecil
36.7 38.0 ini bisa menolak air?
38.29 39.5 Struktur ini bekerja
39.5 40.9 bersama lapisan lilin
40.9 42.0 alami pada daun,
42.0 43.0 sehingga air hampir
43.0 44.1 hanya menyentuh ujung-ujung
44.1 45.5 struktur tersebut.
45.99 47.3 Lalu, apa yang
47.3 49.3 terjadi pada tetesan air?
49.53 50.3 Hasilnya?
50.3 51.4 Tetesan air membentuk
51.4 52.3 sudut kontak sekitar
52.3 53.5 150 derajat...
53.76 54.9 dan pada kecepatan
54.9 56.0 tumbukan tertentu, tetesan
56.0 57.6 itu bahkan memantul!
57.95 59.1 Dan ketika tetesan
59.1 60.1 air menggelinding,
60.1 61.9 partikel kotoran ikut terbawa...
62.24 63.2 bukankah ini yang
63.2 64.4 membuat daun talas
64.4 65.7 tetap tampak bersih setelah
65.7 66.2 hujan?
66.3 67.0 Jadi,
67.0 68.2 air tidak "ditolak"
68.2 69.6 oleh daun talas,
69.82 70.9 ia hanya tidak
70.9 71.8 menemukan tempat
71.8 73.0 untuk menempel.
73.2 74.9 Dan inilah alasan sederhana...
75.27 76.3 mengapa daun talas
76.3 77.3 tetap tampak bersih
77.3 78.18 setelah hujan."""
KEY=("membulat","mutiara","menempel","membasahinya","india","selatan","asia","tenggara","sarang","lebah","tingkat","pilar","lilin","ujung-ujung","150","derajat","memantul","kotoran","bersih")
CAP=[]
for ln in C.split("\n"):
    a,b,s=ln.split(" ",2); w=s.split()
    parts=[s] if len(w)<=4 else [" ".join(w[:3])," ".join(w[3:])]
    a,b=float(a),float(b)
    for i,p in enumerate(parts):
        n=len(parts); CAP.append((a+(b-a)*i/n,a+(b-a)*(i+1)/n,pill(p,58,key=KEY)))
HOOK=[title("KENAPA AIR",104,(255,255,255)),title("TAK MENEMPEL?",112,(255,218,70))]
def scene(k,g): return SC[k](g-ST[k],ST[k+1]-ST[k])
def frame(g):
    k=max(j for j in range(8) if ST[j]<=g); im=scene(k,g); t=g-ST[k]
    if k and t<.4:
        prev=scene(k-1,ST[k]-.001); u=ease(t/.4)
        if k==2:
            x=int(W*u); prev[:,:x]=im[:,:x]; cv2.line(prev,(x,0),(x,H),(255,255,255),10); im=prev
        else: im=cv2.addWeighted(im,u,prev,1-u,0)
    if g<3.85:
        al=1-ease((g-3.4)/.4)
        put(im,HOOK[0],540,185,al=al); put(im,HOOK[1],540,305,al=al)
    for a,b,sp in CAP:
        if a<=g<b: put(im,sp,540,1110,lerp(.9,1,ease((g-a)/.12)))
    f=min(1,(DUR-g)/.8)
    return cv2.convertScaleAbs(im,alpha=max(0,f)) if f<1 else im
def contoh():
    n=len(ST)-1; sh=Image.new("RGB",(1620,720*((n+3)//4)))
    for i in range(n):
        g=ST[i]+(ST[i+1]-ST[i])*.75
        sh.paste(Image.fromarray(frame(g)).resize((405,720)),((i%4)*405,(i//4)*720))
    sh.save("contoh.jpg",quality=85); print("Periksa contoh.jpg")

def render(audio,out="video.mp4"):
    from suara import buat_latar
    buat_latar("latar.wav",DUR)
    p=subprocess.Popen(["ffmpeg","-loglevel","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-",
        "-i",audio,"-i","latar.wav","-filter_complex",
        "[1:a]aresample=48000[n];[n][2:a]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95[a]",
        "-map","0:v","-map","[a]","-c:v","libx264","-preset","veryfast","-crf","20","-pix_fmt","yuv420p",
        "-c:a","aac","-b:a","192k","-movflags","+faststart",out],stdin=subprocess.PIPE)
    total=int(DUR*FPS)
    for n in range(total):
        p.stdin.write(frame(n/FPS).tobytes())
        if n%240==0: print(f"Merender {n*100//total}%",flush=True)
    p.stdin.close()
    if p.wait(): sys.exit("FFmpeg gagal")
    print("Selesai:",out)

if __name__=="__main__":
    if len(sys.argv)!=2: sys.exit("Pakai: python animasi.py contoh | python animasi.py narasi.wav")
    contoh() if sys.argv[1]=="contoh" else render(sys.argv[1])
