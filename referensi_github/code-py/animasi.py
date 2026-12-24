import math,random,subprocess,sys
import numpy as np, cv2
from PIL import Image,ImageDraw,ImageFont,ImageFilter
W,H,FPS,DUR=1080,1920,24,94.61
def cari_font():
    for n in ("DejaVuSans-Bold.ttf","arialbd.ttf","Arial Bold.ttf","Roboto-Bold.ttf"):
        try: ImageFont.truetype(n,20); return n
        except OSError: pass
    sys.exit("Font tidak ditemukan. Taruh DejaVuSans-Bold.ttf di folder yang sama.")
FB=cari_font()
F=lambda s:ImageFont.truetype(FB,s)
pi=math.pi; sin=math.sin; cos=math.cos

# ---------- sprite (premultiplied) ----------
def spr(im,ax=0,ay=0):
    a=np.array(im).astype(np.float32); a[...,:3]*=a[...,3:]/255
    return (a.astype(np.uint8),ax,ay)
def canvas(w,h): return Image.new("RGBA",(w,h),(0,0,0,0))
def shade(im,poly,col,mode="cyl",outline=True):
    """isi poligon dengan warna bervolume (silinder / bola)"""
    xs=[p[0] for p in poly]; ys=[p[1] for p in poly]
    x0,y0,x1,y1=int(min(xs))-2,int(min(ys))-2,int(max(xs))+3,int(max(ys))+3
    w,h=x1-x0,y1-y0; S=3
    m=Image.new("L",(w*S,h*S),0); ImageDraw.Draw(m).polygon([((x-x0)*S,(y-y0)*S) for x,y in poly],fill=255)
    m=m.resize((w,h),Image.LANCZOS)
    u=np.linspace(-1,1,w)[None,:].repeat(h,0); v=np.linspace(-1,1,h)[:,None].repeat(w,1)
    if mode=="cyl": L=.62+.55*np.clip(1-(u+.35)**2*.75,0,1)+.22*np.exp(-((u+.42)/.13)**2)
    elif mode=="hcyl": L=.62+.55*np.clip(1-(v+.35)**2*.75,0,1)+.22*np.exp(-((v+.42)/.15)**2)
    else: L=.6+.62*np.clip(1-((u+.35)**2+(v+.4)**2)*.45,0,1)
    rgb=np.clip(np.array(col)[None,None,:]*L[...,None],0,255).astype(np.uint8)
    t=Image.fromarray(rgb).convert("RGBA"); t.putalpha(m); im.alpha_composite(t,(x0,y0)) if x0>=0 and y0>=0 else im.paste(t,(x0,y0),t)
def ell(cx,cy,rx,ry,n=48): return [(cx+rx*cos(i*2*pi/n),cy+ry*sin(i*2*pi/n)) for i in range(n)]
def rect(x0,y0,x1,y1): return [(x0,y0),(x1,y0),(x1,y1),(x0,y1)]
def cap(x0,y0,x1,y1,r):
    dx,dy=x1-x0,y1-y0; a=math.atan2(dy,dx)
    return [(x1+r*cos(a-pi/2+i*pi/10),y1+r*sin(a-pi/2+i*pi/10)) for i in range(11)]+[(x0+r*cos(a+pi/2+i*pi/10),y0+r*sin(a+pi/2+i*pi/10)) for i in range(11)]

BAMBU=(196,150,82); BAMBU2=(168,122,62); ROTAN=(92,56,30)
def knot(d,x,y,w=20,h=26):
    for k in range(4): d.line([(x-w,y-h/2+k*h/3),(x+w,y-h/2+k*h/3+5)],fill=ROTAN,width=6)
def angk_frame():
    im=canvas(520,660)
    for x in (50,262,470): shade(im,rect(x-12,55,x+12,590),BAMBU2)
    shade(im,cap(30,72,490,72,17),BAMBU,"hcyl")
    d=ImageDraw.Draw(im)
    for x in (50,262,470): knot(d,x,72)
    return spr(im,260,72)
def angk_base():
    im=canvas(540,110)
    shade(im,cap(36,55,504,55,34),BAMBU,"hcyl")
    d=ImageDraw.Draw(im)
    for x in (60,272,480): knot(d,x,55,16,58)
    for x in (165,372): d.ellipse([x-48,22,x+48,42],fill=(70,42,22,255))
    return spr(im,270,55)
def tube(w,h):
    im=canvas(w+20,h+20); l,r,b=10,10+w,h
    cut=10+h*.46
    shade(im,[(l,b),(l,cut+40),(l+w*.42,cut),(l+w*.45,30),(l+w*.62,10),(r,22),(r,b)]+[(r-w/2+w/2*cos(i*pi/10),b+9*sin(i*pi/10)) for i in range(11)],(214,170,96))
    d=ImageDraw.Draw(im)
    d.polygon([(l+2,cut+40),(l+w*.42,cut),(r-4,cut+22),(r-4,cut+34),(l+w*.45,cut+20)],fill=(118,78,40,255))
    for y in (h*.2,h*.8):
        x=l+w*.45 if y<cut else l
        d.arc([x,y-12,r,y+8],10,170,fill=(128,86,44,255),width=7)
    rnd=random.Random(w)
    for _ in range(26):
        x=rnd.uniform(l+w*.5,r-6); y=rnd.uniform(40,h-50); d.line([(x,y),(x,y+rnd.uniform(10,34))],fill=(150,105,52,150),width=2)
    return spr(im,(w+20)//2,h)
FRAME,BASE,T1,T2=angk_frame(),angk_base(),tube(112,440),tube(84,330)

def M(x=0,y=0,s=1,a=0):
    c,n=cos(a)*s,sin(a)*s
    return np.array([[c,-n,x],[n,c,y],[0,0,1]],np.float64)
def draw(dst,sp,m,alpha=1.0):
    a,ax,ay=sp; h,w=a.shape[:2]
    m=m@M(-ax,-ay)
    pts=(m@np.array([[0,w,w,0],[0,0,h,h],[1,1,1,1]]))[:2]
    x0,y0=np.floor(pts.min(1)).astype(int); x1,y1=np.ceil(pts.max(1)).astype(int)
    x0,y0=max(x0,0),max(y0,0); x1,y1=min(x1,W),min(y1,H)
    if x1<=x0 or y1<=y0 or alpha<=0: return
    mm=m[:2].copy(); mm[0,2]-=x0; mm[1,2]-=y0
    p=cv2.warpAffine(a,mm,(int(x1-x0),int(y1-y0)),flags=cv2.INTER_LINEAR)
    if alpha<1: p=cv2.convertScaleAbs(p,alpha=alpha)
    roi=dst[y0:y1,x0:x1]
    ia=cv2.cvtColor(255-p[...,3],cv2.COLOR_GRAY2RGB)
    cv2.add(cv2.multiply(roi,ia,scale=1/255),p[...,:3],dst=roi)

def angklung(dst,cam,x,y,s,ang,vib=0):
    """x,y = titik tengah tabung dasar; rangka berayun dari puncak"""
    base=cam@M(x,y,s)@M(0,-500)@M(a=ang)@M(0,500)
    draw(dst,FRAME,base@M(0,-500))
    draw(dst,T1,base@M(-105+vib*11,-12))
    draw(dst,T2,base@M(105-vib*15,-12))
    draw(dst,BASE,base)
    return base
def goyang(t,on=1.0,f=2.0,amp=.085):
    return on*amp*sin(2*pi*f*t), on*sin(2*pi*9*t)*.8

# ---------- figur miniatur ----------
SKIN=(226,170,122)
def hand():
    im=canvas(90,80); shade(im,ell(45,40,32,28),SKIN,"bola")
    d=ImageDraw.Draw(im)
    for k in range(3): d.arc([20+k*14,22,40+k*14,58],300,60,fill=(160,105,70,255),width=3)
    return spr(im,45,40)
HAND=hand()
def person(col,hair=(48,32,26),hat=False,back=False):
    im=canvas(360,560)
    shade(im,cap(140,440,130,520,28),(70,52,44)); shade(im,cap(220,440,230,520,28),(70,52,44))
    shade(im,[(125,235),(235,235),(285,455),(75,455)],col)
    shade(im,ell(180,235,62,34),col,"bola")
    shade(im,ell(180,140,86,90),hair if back else SKIN,"bola")
    d=ImageDraw.Draw(im)
    if not back:
        shade(im,[(93,135),(100,80),(140,48),(200,44),(250,72),(268,135),(230,105),(180,98),(125,110)],hair,"bola")
        for x in (150,210): d.ellipse([x-8,140,x+8,158],fill=(45,28,20,255))
        d.arc([155,158,205,195],20,160,fill=(140,70,55,255),width=6)
    if hat:
        shade(im,[(55,100),(180,18),(305,100),(180,122)],(214,176,100),"bola")
    return spr(im,180,520)
COLS=[(172,82,58),(62,112,90),(214,166,70),(84,86,128),(150,70,90),(92,128,64)]
P=[person(c,hat=(i%3==2)) for i,c in enumerate(COLS)]
BACK=person((110,92,70),back=True)
def player(dst,cam,x,y,s,i,t,on=1.0,sp=None):
    """y = kaki"""
    bob=sin(t*4+i)*4*on
    draw(dst,sp or P[i%6],cam@M(x,y+bob,s))
    ang,vib=goyang(t,on)
    ax,ay,k=x,y-s*75,s*.42
    b=angklung(dst,cam,ax,ay,k,ang,vib)
    sh=cam@M(x,y+bob,s)
    Rk=np.linalg.inv(cam)
    for side,(lx,ly) in ((-1,(-210,-440)),(1,(235,0))):
        h=(Rk@b@np.array([lx,ly,1]))[:2]
        sx,sy=x+side*62*s,y+bob-s*270
        a=(cam@np.array([sx,sy,1]))[:2]; z=(cam@np.array([h[0],h[1],1]))[:2]
        th=int(34*s*cam[0,0])
        col=tuple(int(c) for c in COLS[i%6])
        cv2.line(dst,tuple(a.astype(int)),tuple(z.astype(int)),tuple(int(c*.8) for c in col),max(th,2),cv2.LINE_AA)
        draw(dst,HAND,cam@M(h[0],h[1],s*.8))

# ---------- latar ----------
def grad(stops):
    ys=[s[0]*H for s in stops]; y=np.arange(H)
    g=np.stack([np.interp(y,ys,[s[1][c] for s in stops]) for c in range(3)],1)
    return np.repeat(g[:,None,:],W,1).astype(np.uint8)
PAD=120
def layer(fn,blur=0):
    im=canvas(W+2*PAD,H+2*PAD)
    fn(im,ImageDraw.Draw(im))
    if blur:
        im=im.convert("RGBa").filter(ImageFilter.GaussianBlur(blur)).convert("RGBA")
    bb=im.getbbox(); return spr(im.crop(bb),PAD-bb[0],PAD-bb[1])
def O(pts): return [(x+PAD,y+PAD) for x,y in pts]
def hills(base,col,amp,seed):
    def f(im,d):
        r=random.Random(seed); ph=r.random()*6
        pts=[(x,base+amp*sin(x/190+ph)+amp*.4*sin(x/71+ph*2)) for x in range(-PAD,W+PAD+20,20)]
        d.polygon(O(pts+[(W+PAD,H+PAD),(-PAD,H+PAD)]),fill=col)
    return f
def leaf(d,x,y,a,L,col):
    pts=[(x,y),(x+cos(a-.22)*L*.5,y+sin(a-.22)*L*.5),(x+cos(a)*L,y+sin(a)*L),(x+cos(a+.22)*L*.5,y+sin(a+.22)*L*.5)]
    d.polygon(O(pts),fill=col)
def grove(xs,top,bot,seed,sc=1.0):
    def f(im,d):
        r=random.Random(seed)
        for x in xs:
            t=top+r.randint(-80,120); w=int(20*sc)
            shade(im,O(rect(x-w,t,x+w,bot)),(112,142,62))
            for y in range(t+90,bot,130): d.line(O([(x-w-4,y),(x+w+4,y)]),fill=(72,96,40,255),width=8)
            for _ in range(26):
                yy=r.uniform(t,t+420); leaf(d,x,yy,r.choice([r.uniform(-.2,.9),r.uniform(2.2,3.4)]),r.uniform(80,170)*sc,(r.randint(60,110),r.randint(125,165),55,255))
    return f
def corners(seed=5):
    def f(im,d):
        r=random.Random(seed)
        for cx,cy,a0 in ((-60,40,.6),(1140,0,2.5),(-70,1780,-.6),(1150,1820,3.8)):
            for _ in range(18): leaf(d,cx+r.uniform(-30,30),cy+r.uniform(-60,60),a0+r.uniform(-.7,.7),r.uniform(160,330),(r.randint(35,70),r.randint(90,125),40,255))
    return layer(f,9)
def table(y,col=(128,84,48)):
    def f(im,d):
        d.rectangle(O([(-PAD,y),(W+PAD,H+PAD)]),fill=col)
        r=random.Random(3)
        for k in range(9):
            yy=y+24+k*k*13; d.line(O([(-PAD,yy),(W+PAD,yy)]),fill=(92,58,32,255),width=4+k//2)
        for _ in range(240):
            x=r.uniform(-PAD,W); yy=r.uniform(y+8,H); d.line(O([(x,yy),(x+r.uniform(20,90),yy)]),fill=(152,104,62,255),width=3)
    return layer(f)
def panggung(y):
    def f(im,d):
        d.ellipse(O([(-20,y-110),(1100,y+110)]),fill=(150,100,58,255))
        d.rectangle(O([(-20,y),(1100,y+90)]),fill=(96,60,36,255))
        d.ellipse(O([(-20,y-20),(1100,y+200)]),fill=(96,60,36,255))
        d.ellipse(O([(-20,y-110),(1100,y+110)]),fill=(160,108,62,255))
    return layer(f)
def house(x,y,s):
    def f(im,d):
        for k in (-150,0,150): shade(im,O(rect(x+(k-10)*s,y-90*s,x+(k+10)*s,y)),(110,72,42))
        shade(im,O(rect(x-180*s,y-270*s,x+180*s,y-80*s)),(196,152,100))
        for k in range(-160,180,40): d.line(O([(x+k*s,y-265*s),(x+k*s,y-85*s)]),fill=(146,106,66,255),width=3)
        d.rectangle(O([(x-45*s,y-210*s),(x+25*s,y-82*s)]),fill=(92,58,36,255))
        for k in (-140,75): d.rectangle(O([(x+k*s,y-215*s),(x+(k+60)*s,y-150*s)]),fill=(250,214,130,255))
        shade(im,O([(x-235*s,y-255*s),(x-90*s,y-420*s),(x+90*s,y-420*s),(x+235*s,y-255*s)]),(86,62,50),"hcyl")
    return layer(f,1.5)
def paddy(y0,y1,col,seed,sp=62):
    def f(im,d):
        r=random.Random(seed); y=y0
        while y<y1:
            k=.45+(y-y0)/(y1-y0)
            for x in range(-PAD,W+PAD,int(sp*k)):
                xx=x+r.uniform(-12,12)
                for a in (-.55,-.2,.15,.5):
                    d.line(O([(xx,y),(xx+sin(a)*52*k,y-cos(a)*60*k)]),fill=col,width=max(2,int(6*k)))
            y+=int(52*k)
    return layer(f)
def stalks(seed,n,y,h,gold):
    def f(im,d):
        r=random.Random(seed)
        for _ in range(n):
            x=r.uniform(-60,1140); hh=r.uniform(h*.5,h); b=r.uniform(-90,90)
            pts=[(x+b*(k/10)**2,y-hh*(k/10)) for k in range(11)]
            d.line(O(pts),fill=(168,140,50,255) if gold else (84,130,48,255),width=7)
            if gold:
                tx,ty=pts[-1]
                for j in range(9):
                    gx=tx+(1 if b>0 else -1)*j*7+(j%2)*12-6; gy=ty+j*j*1.4
                    d.ellipse(O([(gx-8,gy-12),(gx+8,gy+12)]),fill=(236,190,66,255))
    return layer(f,2)
def farmer(col):
    im=canvas(360,480)
    shade(im,cap(150,330,130,440,26),(70,52,44)); shade(im,cap(200,330,230,440,26),(70,52,44))
    shade(im,cap(185,310,120,230,62),col)
    shade(im,cap(130,240,70,390,20),col); shade(im,ell(68,400,22,20),SKIN,"bola")
    shade(im,ell(96,170,54,56),SKIN,"bola")
    shade(im,[(0,160),(96,72),(196,160),(96,186)],(214,176,100),"bola")
    d=ImageDraw.Draw(im)
    for a in (-.4,0,.4): d.line([(68,400),(68+sin(a)*55,400-cos(a)*70)],fill=(70,150,50,255),width=9)
    return spr(im,180,440)
FARM=[farmer(COLS[0]),farmer(COLS[1]),farmer(COLS[2])]
def glow(r,col,al=180):
    y,x=np.mgrid[-r:r,-r:r]; a=np.clip(1-np.sqrt(x*x+y*y)/r,0,1)**1.6*al
    im=np.zeros((2*r,2*r,4),np.uint8); im[...,:3]=col; im[...,3]=a.astype(np.uint8)
    return spr(Image.fromarray(im),r,r)
GLOW=glow(420,(255,226,150)); SPOT=glow(330,(255,240,190),210); DOT=glow(16,(255,240,190),230)
def shadow():
    im=canvas(600,120); ImageDraw.Draw(im).ellipse([60,30,540,90],fill=(20,10,5,120))
    return spr(im.filter(ImageFilter.GaussianBlur(14)),300,60)
SHD=shadow()
def dewi():
    im=canvas(520,800); d=ImageDraw.Draw(im); c=(255,240,196,215)
    d.ellipse([205,70,315,200],fill=c); d.ellipse([228,30,292,95],fill=c)
    d.polygon([(225,190),(295,190),(330,300),(350,430),(440,780),(80,780),(170,430),(190,300)],fill=c)
    d.polygon([(195,230),(130,420),(235,480),(262,420),(190,400),(230,300)],fill=c)
    d.polygon([(325,230),(390,420),(285,480),(258,420),(330,400),(290,300)],fill=c)
    a=np.array(im.filter(ImageFilter.GaussianBlur(9)))
    a[...,3]=(a[...,3]*np.clip((800-np.arange(800))/420,0,1)[:,None]).astype(np.uint8)
    return spr(Image.fromarray(a),260,400)
DEWI=dewi()
def peta():
    im=canvas(1080,420); d=ImageDraw.Draw(im); c=(255,214,120,150)
    for poly in ([(30,70),(90,80),(170,150),(230,240),(250,300),(200,290),(120,210),(60,130)],  # Sumatra
                 [(255,320),(330,315),(450,335),(520,350),(505,368),(400,355),(270,340)],        # Jawa
                 [(330,110),(420,90),(500,60),(530,130),(505,230),(440,260),(360,230),(320,170)], # Kalimantan
                 [(590,100),(700,90),(695,115),(625,125),(625,170),(690,165),(690,190),(625,195),(665,280),(635,285),(600,215),(590,290),(565,285),(575,190)], # Sulawesi
                 [(850,160),(920,140),(975,185),(1050,205),(1050,330),(985,300),(940,235),(880,215)]): # Papua
        d.polygon(poly,fill=c)
    for x,y,r in ((545,357,15),(590,365,18),(640,368,24),(710,378,16),(745,160,20),(790,235,22),(735,240,13),(285,180,11)): d.ellipse([x-r*1.4,y-r*.7,x+r*1.4,y+r*.7],fill=c)
    return spr(im,540,210)
PETA=peta()

# ---------- adegan: latar berlapis (sprite, kedalaman) ----------
LC={}
def L(i):
    if i in LC: return LC[i]
    day=grad([(0,(150,205,214)),(.38,(250,226,172)),(1,(214,166,100))])
    if i in (0,2,3):
        cols={0:((246,206,130),(255,235,190),(150,110,70)),2:((88,62,46),(170,122,78),(80,52,34)),3:((40,66,58),(110,128,86),(60,44,30))}[i]
        bg=grad([(0,cols[0]),(.45,cols[1]),(1,cols[2])])
        lay=[(layer(grove([70,190,900,1030,330,760],60,1100,i+1),12 if i else 7),.25),(table(985),.75)]
        fg=corners(i+2)
    elif i in (1,5,9):
        bg=day
        lay=[(layer(hills(640,(128,164,120),70,i),5),.15),(layer(hills(760,(100,146,78),50,i+3),2),.3)]
        if i==1: lay+=[(layer(grove([60,150,960,1050],300,950,8,.8),3),.45),(house(330,900,1.15),.55),(layer(hills(900,(128,150,70),14,4)),.7),(paddy(1200,1900,(84,132,46,255),2),.95)]
        else: lay+=[(layer(hills(850,(120,152,68),12,7)),.55),(paddy(880,1000,(72,128,44,255),3,46),.6),(paddy(1060,1950,(70,124,40,255),4),1.0)]
        fg=corners(i)
    elif i==4:
        bg=grad([(0,(96,48,42)),(.45,(190,116,66)),(1,(80,44,30))])
        def tirai(im,d):
            for x in range(-PAD,W+PAD,110): shade(im,O(rect(x,-PAD,x+100,860)),(150,62,48))
        lay=[(layer(tirai,6),.25),(panggung(940),.75)]; fg=corners(4)
    elif i==6:
        bg=grad([(0,(206,116,62)),(.4,(255,206,110)),(1,(140,96,30))])
        lay=[(layer(hills(700,(166,130,54),60,9),5),.2),(stalks(1,200,1050,330,True),.5),(stalks(2,80,1960,640,True),1.15)]; fg=None
    elif i==7:
        bg=grad([(0,(62,42,36)),(.45,(150,108,70)),(1,(54,36,28))])
        def rak(im,d):
            for y in (340,620):
                shade(im,O(rect(-PAD,y,W+PAD,y+26)),(110,72,42),"hcyl")
        lay=[(layer(rak,4),.3),(table(985,(112,74,44)),.75)]; fg=None
    else:
        bg=grad([(0,(30,28,52)),(.45,(140,88,62)),(1,(54,34,28))])
        lay=[(panggung(940),.75)]; fg=corners(9)
    LC[i]=(bg,lay,fg); return LC[i]

# ---------- kamera & adegan ----------
ST=[0,5.43,10.35,17.95,23.15,30.5,52.6,60.2,77.6,DUR]   # indeks 9 = potongan pemain adegan 6
SCN=[(0,0,0),(0,1,1),(1,2,2),(2,3,3),(3,4,4),(4,5,5),(5,39.45,9)]
ORDER=[(0,0),(5.43,1),(10.35,2),(17.95,3),(23.15,4),(30.5,5),(39.45,9),(52.6,6),(60.2,7),(77.6,8),(DUR,8)]
def ease(u): u=min(1,max(0,u)); return u*u*(3-2*u)
def camm(z,px,py,depth):
    s=1+(z-1)*(.35+.65*depth)
    return M(540+px*depth,760+py*depth)@M(s=s)@M(-540,-760)
def render(i,t,dur):
    bg,lay,fg=L(i); im=bg.copy(); u=ease(t/dur)
    z,px,py={0:(1+.13*u,0,0),1:(1.04+.14*u,90-180*u,0),2:(1.22-.18*u,0,30*(1-u)),3:(1.08,46*sin((u-.5)*pi),0),4:(1.14-.11*u,0,-25+55*u),
             5:(1.02+.08*u,45-90*u,0),9:(1.1+.06*u,-35+70*u,0),6:(1.02+.13*u,25*sin(u*3),45*u),7:(1.03+.12*u,0,0),8:(1.55-.55*ease(t/8),0,0)}[i]
    for sp,d in lay: draw(im,sp,camm(z,px,py,d))
    C=camm(z,px,py,.8)
    if i==0:
        draw(im,GLOW,C@M(540,620),.7)
        cut=4.0
        if t<cut:
            draw(im,SHD,C@M(540,1010,1.2))
            a,v=goyang(t,ease(t/.4),1.6); angklung(im,C,540,975,1.2,a,v)
        else:
            k=ease((t-cut)/.5)
            for j,(x,y,s) in enumerate([(300,870,.72),(780,870,.72),(540,1030,.86)]):
                draw(im,SHD,C@M(x,y,.6*s)); player(im,C,x,y+(1-k)*60,s,j,t,0)
    elif i==1:
        draw(im,SHD,C@M(640,1045,1.0))
        a,v=goyang(t,.35,1.4); angklung(im,camm(z,px,py,.9),640,1015,.72,a,v)
    elif i==2:
        draw(im,SHD,C@M(540,1030,1.3))
        on=ease((t-1.2)/.8); a,v=goyang(t,on,1.9); lift=45*ease(t/1.4)
        b=angklung(im,C,540,1000-lift,1.2,a,v)
        for lx,ly,side in ((-210,-440,-1),(225,0,1)):
            h=(np.linalg.inv(C)@b@np.array([lx,ly,1]))[:2]
            e=(h[0]+side*330,h[1]+170)
            p0=(C@np.array([h[0],h[1],1]))[:2]; p1=(C@np.array([e[0],e[1],1]))[:2]
            cv2.line(im,tuple(p1.astype(int)),tuple(p0.astype(int)),(150,104,74),88,cv2.LINE_AA)
            cv2.line(im,tuple(p1.astype(int)),tuple(((p0+p1*2)/3).astype(int)),(62,112,90),108,cv2.LINE_AA)
            draw(im,HAND,C@M(h[0],h[1],2.1))
    elif i==3:
        pos=[(210,.60),(540,.74),(870,.52)]
        k=min(2,int(t/(dur/3))); tt=t-k*dur/3
        draw(im,SPOT,C@M(pos[k][0],750,1.1),ease(tt/.3)*.85)
        for j,(x,s) in enumerate(pos):
            draw(im,SHD,C@M(x,1005,.65*s/.6))
            on=ease(tt/.25) if j==k else 0; a,v=goyang(t,on)
            angklung(im,C,x,980,s,a,v)
            if on:
                c=(C@np.array([x,980-320*s,1]))[:2].astype(int)
                for r in range(3):
                    q=(tt*1.1+r/3)%1; rad=int(190*s+q*130)
                    ov=im.copy()
                    for a0 in (150,-30): cv2.ellipse(ov,tuple(c),(rad,rad),0,a0,a0+60,(255,232,160),9,cv2.LINE_AA)
                    cv2.addWeighted(ov,1-q,im,q,0,dst=im)
    elif i==4:
        for j,(x,y,s) in enumerate([(190,850,.62),(540,830,.62),(890,850,.62),(355,1015,.78),(725,1015,.78)]):
            act=ease((sin(t*2*pi/2.0-j*1.25)+.35)*2.2)
            if t>dur-2: act=1
            draw(im,SHD,C@M(x,y,.55*s)); player(im,C,x,y,s,j,t,act)
    elif i==5:
        for j,(x,y,s) in enumerate([(230,960,.62),(540,1040,.82),(860,940,.55)]):
            dip=max(0,sin(t*1.6+j*2.1))**2
            draw(im,FARM[j],C@M(x,y,s,-.13*dip))
    elif i==9:
        draw(im,SHD,C@M(540,1045,2))
        for j,(x,y,s) in enumerate([(250,940,.72),(820,940,.72),(540,1040,.9)]):
            player(im,C,x,y,s,j+2,t,.8)
    elif i==6:
        draw(im,GLOW,C@M(540,520,1.25),.9)
        draw(im,DEWI,C@M(540,560+10*sin(t),1.05),.8*ease((t-1)/2))
        r=random.Random(4)
        for k in range(45):
            x=r.uniform(100,980); y=(r.uniform(100,1100)-t*r.uniform(12,35))%1100
            draw(im,DOT,C@M(x,y,r.uniform(.4,1)),.5+.5*sin(t*3+k))
        draw(im,SHD,C@M(540,1045,1))
        a,v=goyang(t,.25,1.2); angklung(im,C,540,1025,.68,a,v)
    elif i==7:
        draw(im,GLOW,C@M(540,650),.55)
        start=t-(73.59-60.2)
        if t<4.0:
            on=ease((t-.5)/.5)*.6; a,v=goyang(t,on)
            draw(im,SHD,C@M(540,1010,1.2)); angklung(im,C,540,975,1.1,a,v)
        else:
            for j in range(8):                     # satu set, muncul satu per satu
                k=ease((t-4.0-j*.35)/.5)
                if k<=0: continue
                x=190+(j%4)*233; y=640 if j<4 else 850
                a,v=goyang(t+j*.13,.7 if start>0 else 0)
                angklung(im,C,x,y+(1-k)*80,.40-.018*(j%4),a,v)
            draw(im,BACK,C@M(120,1110,.72))
            for j,x in enumerate((420,650,880)): player(im,C,x,1060,.5,j+1,t,ease(start/1) if start>0 else 0)
    else:
        k=ease((t-2.5)/4)
        draw(im,PETA,C@M(540,360,1.0),.85*ease((t-4)/4))
        draw(im,GLOW,C@M(540,680,1.2),.65)
        lift=40*ease((t-7.8)/1.5)
        for j,(x,y,s) in enumerate([(135,800,.52),(405,780,.52),(675,780,.52),(945,800,.52),(220,930,.62),(860,930,.62)]):
            player(im,C,x,y-lift,s,j,t,ease((t-6)/2))
        draw(im,SHD,C@M(540,1050,1.0))
        a,v=goyang(t,.6,1.6); angklung(im,C,540,1025-lift,.75,a,v)
    if fg: draw(im,fg,M(8*sin(t*1.1),5*sin(t*.8))@camm(z,px,py,1.35))
    return im

# ---------- teks ----------
def pill(txt,sz,bg,fc,maxw=1000):
    while F(sz).getlength(txt)>maxw-70: sz-=2
    w=int(F(sz).getlength(txt))+70; h=int(sz*1.9)
    im=canvas(w+20,h+20); s=canvas(w+20,h+20)
    ImageDraw.Draw(s).rounded_rectangle([10,16,w+10,h+16],h//2,fill=(0,0,0,100))
    im.alpha_composite(s.filter(ImageFilter.GaussianBlur(6)))
    d=ImageDraw.Draw(im); d.rounded_rectangle([10,10,w+10,h+10],h//2,fill=bg)
    d.text((w/2+10,h/2+10),txt,font=F(sz),fill=fc,anchor="mm")
    return spr(im,(w+20)//2,(h+20)//2)
# (mulai, selesai, teks) per kalimat; "/" = batas caption (maks 4 kata)
NAS=[(0.05,2.2,"Satu angklung berbunyi sendiri."),(2.23,5.4,"Tapi akor dan melodi / butuh beberapa pemain."),
(5.46,10.3,"Alat musik itu berasal / dari tanah Sunda / dan merupakan warisan / budaya Indonesia."),
(10.45,14.2,"Terbuat dari bambu, / angklung memiliki / cara bermain yang unik."),
(14.38,17.9,"Setiap angklung terdiri dari / dua atau lebih / tabung bambu."),
(18.02,23.15,"Saat digoyang, / bagian bawahnya bergetar / dan tabung-tabung itu / menghasilkan satu nada."),
(23.21,30.1,"Karena itu, / beberapa pemain harus / bekerja sama agar / nada-nada dari berbagai / angklung membentuk akor / dan melodi yang indah."),
(30.88,33.95,"Namun, angklung bukan sekadar / alat musik untuk hiburan."),
(33.96,39.45,"Sejak dahulu, / angklung memiliki hubungan erat / dengan kehidupan masyarakat, / khususnya tradisi pertanian."),
(39.58,45.35,"Di beberapa daerah, / angklung dimainkan dalam / upacara menanam padi / dan merayakan panen."),
(45.42,52.4,"Masyarakat Baduy, / yang dianggap sebagai / sisa-sisa masyarakat / Sunda asli, / memainkannya dalam ritual / awal penanaman padi."),
(52.71,59.85,"Bagi masyarakat Sunda, / tradisi ini juga / berkaitan dengan penghormatan / kepada Dewi Sri, / yang dikenal sebagai / Dewi Padi."),
(60.54,64.1,"Seiring perkembangan zaman, / angklung terus mengalami perubahan."),
(64.25,73.5,"Sekitar tahun 1938, / muncul variasi angklung / dengan tangga nada / diatonis (laras Barat) / yang dikenal sebagai / angklung padaeng,"),
(73.59,77.4,"sehingga alat musik ini / bisa memainkan lebih / banyak jenis lagu."),
(77.75,85.0,"Hingga akhirnya, / pada tahun 2010, / UNESCO menetapkan angklung / sebagai Warisan Budaya / Takbenda Kemanusiaan."),
(85.35,90.65,"Dari sebatang bambu sederhana, / lahirlah alat musik / yang mengajarkan kita / satu hal penting:"),
(90.75,94.5,"untuk menghasilkan harmoni, / setiap orang harus / saling bekerja sama.")]
CAP=[]
KEY=("angklung","bambu","sunda","nada","akor","melodi","padi","panen","baduy","sri","1938","2010","unesco","harmoni","sama","padaeng","diatonis")
for a,b,s in NAS:
    ps=[p.strip() for p in s.split("/")]; n=[len(p)+(6 if p[-1] in ",.:" else 0) for p in ps]; x=a
    for p,k in zip(ps,n):
        e=x+(b-a)*k/sum(n); assert len(p.split())<=4,p
        hot=any(w.strip(",.:()").lower() in KEY for w in p.split())
        CAP.append((x,e,pill(p,62,(38,22,14,235),(255,214,110) if hot else (255,248,232)))); x=e
def info(t,s=42): return pill(t,s,(255,240,205,240),(70,40,20))
TXT=[(64.4,73.5,pill("1938 — Angklung diatonis",60,(224,160,50,255),(45,25,10)),270),
     (78.3,85.2,pill("Diakui UNESCO, 2010",64,(224,160,50,255),(45,25,10)),180),
     (91.0,DUR,pill("Harmoni lahir dari kerja sama",54,(224,160,50,255),(45,25,10)),180),
     (30.9,52.5,info("Ilustrasi budaya",34),170),(52.9,60.0,info("Ilustrasi budaya",34),170),(60.4,77.5,info("Ilustrasi sejarah",34),170)]
def shot(g,k):
    s,i=ORDER[k]; return render(i,g-s,ORDER[k+1][0]-s)
def frame(g):
    k=max(j for j in range(len(ORDER)-1) if ORDER[j][0]<=g)
    im=shot(g,k); t=g-ORDER[k][0]
    if k and t<.35:
        s,i=ORDER[k-1]; prev=render(i,ORDER[k][0]-s,ORDER[k][0]-s)
        u=ease(t/.35); im=cv2.addWeighted(im,u,prev,1-u,0)
    for a,b,sp,y in TXT:
        if a<=g<b: draw(im,sp,M(540,y,.92+.08*ease((g-a)/.25)),min(1,(g-a)/.25,max(0,(b-g)/.25) if b<DUR else 1))
    for a,b,sp in CAP:
        if a<=g<b: draw(im,sp,M(540,1140,.92+.08*ease((g-a)/.12)))
    cv2.rectangle(im,(0,0),(int(W*g/DUR),10),(255,214,110),-1)
    f=min(1,(DUR-g)/1.0)
    return cv2.convertScaleAbs(im,alpha=max(0,f)) if f<1 else im

if __name__=="__main__":
    cv2.setNumThreads(1)
    if sys.argv[1]=="contoh":
        ts=[2,4.8,8,13,19.5,27,36,43,57,62,72,93]
        sh=Image.new("RGB",(1620,2160))
        for n,g in enumerate(ts): sh.paste(Image.fromarray(frame(g)).resize((405,720)),((n%4)*405,(n//4)*720))
        sh.save("contoh.jpg",quality=85)
    else:
        p=subprocess.Popen(["ffmpeg","-loglevel","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-",
          "-i",sys.argv[1],"-c:v","libx264","-preset","veryfast","-crf","21","-pix_fmt","yuv420p",
          "-c:a","aac","-b:a","160k","-shortest","-movflags","+faststart","video.mp4"],stdin=subprocess.PIPE)
        total=int(DUR*FPS)
        for n in range(total):
            p.stdin.write(frame(n/FPS).tobytes())
            if n%240==0: print(f"Merender {n*100//total}%",flush=True)
        p.stdin.close(); p.wait(); print("Selesai: video.mp4")
