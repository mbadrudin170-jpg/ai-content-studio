import math,random,subprocess,sys
from functools import lru_cache
from PIL import Image,ImageDraw,ImageFont
W,H,FPS=1080,1920,24
AUDIO=sys.argv[1] if len(sys.argv)>1 and sys.argv[1].lower().endswith((".wav",".mp3",".m4a")) else "audio.wav"
def cari_font():
    for n in ("DejaVuSans-Bold.ttf","arialbd.ttf","Arial Bold.ttf","Roboto-Bold.ttf"):
        try: ImageFont.truetype(n,20); return n
        except OSError: pass
    sys.exit("Font tidak ditemukan. Taruh DejaVuSans-Bold.ttf di folder yang sama.")
B=cari_font()
F=lru_cache(None)(lambda s:ImageFont.truetype(B,s))
INK=(52,28,20);CREAM=(255,246,222);GOLD=(255,190,45);HONEY=(232,140,16);RED=(218,58,52);GREEN=(52,160,96);BLUE=(70,160,230);SAND=(225,170,90)
def sprite(w,h,fn):
    im=Image.new("RGBA",(w*2,h*2),(0,0,0,0)); d=ImageDraw.Draw(im)
    class P:
        def e(s,x0,y0,x1,y1,c,o=INK,wd=7): d.ellipse([x0*2,y0*2,x1*2,y1*2],fill=c,outline=o if wd else None,width=wd*2)
        def r(s,x0,y0,x1,y1,c,rad=20,o=INK,wd=7): d.rounded_rectangle([x0*2,y0*2,x1*2,y1*2],rad*2,fill=c,outline=o if wd else None,width=wd*2)
        def p(s,pts,c,o=INK,wd=7):
            q=[(x*2,y*2) for x,y in pts]; d.polygon(q,fill=c)
            if wd: d.line(q+q[:2],fill=o,width=wd*2,joint="curve")
        def l(s,pts,c=INK,wd=8): d.line([(x*2,y*2) for x,y in pts],fill=c,width=wd*2,joint="curve")
        def a(s,box,a0,a1,c=INK,wd=8): d.arc([v*2 for v in box],a0,a1,fill=c,width=wd*2)
        def t(s,x,y,txt,sz,c=INK,sw=0,sc=CREAM): d.text((x*2,y*2),txt,font=F(sz*2),fill=c,anchor="mm",align="center",stroke_width=sw*2,stroke_fill=sc)
    fn(P()); return im.resize((w,h),Image.LANCZOS)
def jar(level=1.0,lid=True,label="MADU"):
    def f(p):
        p.r(40,100,460,600,(255,236,190),90)
        if level>0:
            top=580-440*level; p.r(58,top,442,582,HONEY,70,wd=0); p.e(58,top-22,442,top+24,GOLD,wd=0)
        p.a([40,100,460,600],0,0)
        p.l([(90,190),(85,480)],(255,255,240),18)
        if label: p.r(125,300,375,430,CREAM,18); p.t(250,365,label,52)
        p.r(95,70,405,125,(255,236,190),14)
        if lid: p.r(75,15,425,90,(150,80,40),18); [p.l([(x,28),(x,78)],(110,55,28),6) for x in range(110,420,42)]
    return sprite(500,620,f)
def microbe(c,happy=False):
    def f(p):
        for i in range(10):
            a=i*math.tau/10; x,y=100+86*math.cos(a),100+86*math.sin(a); p.l([(100,100),(x,y)],INK,8); p.e(x-9,y-9,x+9,y+9,c,wd=5)
        p.e(38,38,162,162,c)
        for x in (76,124): p.e(x-17,70,x+17,104,(255,255,255),wd=4); p.e(x-7,82,x+7,96,INK,wd=0)
        p.a([72,108,128,148] if happy else [72,122,128,160],*((10,170) if happy else (195,345)))
    return sprite(200,200,f)
def bee(wing):
    def f(p):
        p.e(60,10+wing,125,95,(220,242,255),wd=5); p.e(100,20+wing,165,100,(220,242,255),wd=5)
        p.p([(40,120),(8,132),(40,145)],INK)
        p.e(30,70,190,180,GOLD)
        for x in (75,115): p.l([(x,76),(x,174)],INK,18)
        p.e(150,95,172,120,(255,255,255),wd=4); p.e(158,103,170,116,INK,wd=0); p.a([135,110,180,152],30,110,wd=6)
    return sprite(200,190,f)
def bubble(txt,w,h,c,tc=CREAM,sz=60,rad=40):
    return sprite(w,h,lambda p:(p.r(6,6,w-6,h-6,c,rad),p.t(w/2,h/2,txt,sz,tc)))
def circle(txt,s,c,tc=CREAM,sz=70):
    return sprite(s,s,lambda p:(p.e(6,6,s-6,s-6,c),p.t(s/2,s/2,txt,sz,tc)))
def drop(s=120):
    return sprite(s,int(s*1.4),lambda p:(p.p([(s/2,6),(s*.88,s*.8),(s*.12,s*.8)],BLUE),p.e(s*.08,s*.45,s*.92,s*1.32,BLUE),p.r(s*.2,s*.55,s*.8,s*.95,BLUE,10,wd=0),p.e(s*.25,s*.75,s*.4,s*.98,(200,235,255),wd=0)))
def pyramid(w,h):
    return sprite(w,h,lambda p:(p.p([(w/2,8),(w-8,h-8),(8,h-8)],SAND),p.p([(w/2,8),(w-8,h-8),(w*.62,h-8)],(185,128,62)),[p.l([(w/2-(w/2)*k,h*k),(w*.5+w*.12*k,h*k)],(185,128,62),5) for k in (.35,.55,.75)]))
def pharaoh():
    def f(p):
        p.p([(150,20),(265,80),(290,330),(215,300),(85,300),(10,330),(35,80)],GOLD)
        for y in range(90,290,36): p.l([(42,y),(88,y+10)],(40,70,140),14); p.l([(258,y),(212,y+10)],(40,70,140),14)
        p.e(80,70,220,270,(215,150,95)); p.r(78,62,222,110,GOLD,14)
        for x in (118,182): p.l([(x-24,160),(x+24,160)],INK,10); p.e(x-9,150,x+9,170,INK,wd=0)
        p.a([120,180,180,232],30,150); p.r(132,262,168,350,(40,70,140),10)
    return sprite(300,360,f)
def baby():
    def f(p):
        p.e(30,170,90,250,(255,205,170)); p.e(370,170,430,250,(255,205,170)); p.e(60,50,400,390,(255,218,185))
        p.a([195,15,265,95],90,360,wd=10)
        for x in (160,300): p.e(x-24,185,x+24,235,INK,wd=0); p.e(x-4,192,x+14,210,(255,255,255),wd=0)
        for x in (110,350): p.e(x-35,245,x+35,290,(255,160,150),wd=0)
        p.e(195,270,265,330,(170,60,60))
    return sprite(460,410,f)
def bottle():
    def f(p):
        p.r(130,10,230,80,(90,60,40),12); p.r(145,70,215,160,(200,235,210),8); p.r(50,140,310,500,(200,235,210),90); p.r(66,250,294,484,(215,205,90),70,wd=0)
        p.r(80,290,280,420,CREAM,16); p.t(180,355,"MINYAK\nJARAK",40)
    return sprite(360,510,f)
def spoon():
    return sprite(140,480,lambda p:(p.r(55,140,85,470,(205,212,220),14),p.e(15,10,125,180,(225,232,238)),p.l([(45,50),(40,110)],(255,255,255),12)))
def magnifier():
    return sprite(330,330,lambda p:(p.l([(195,195),(300,300)],(110,60,35),38),p.e(20,20,230,230,(205,235,255)),p.t(125,128,"?",120)))
S={k:v for k,v in dict(jar=jar(),open=jar(.8,False),empty=jar(.07,False,"BERKUALITAS\nBAIK" if False else ""),
 m1=microbe((140,200,90)),m2=microbe((185,125,220)),m3=microbe((240,120,120)),yeast=microbe((250,200,120),True),b0=bee(0),b1=bee(22),
 drop=drop(),py=pyramid(620,460),py2=pyramid(380,280),ph=pharaoh(),baby=baby(),bottle=bottle(),spoon=spoon(),mag=magnifier()).items()}
def put(im,sp,x,y,s=1,rot=0):
    if s<=.02: return
    if abs(s-1)>.005: sp=sp.resize((max(1,int(sp.width*s)),max(1,int(sp.height*s))),Image.BILINEAR)
    if rot: sp=sp.rotate(rot,Image.BICUBIC,expand=True)
    im.paste(sp,(int(x-sp.width/2),int(y-sp.height/2)),sp)
def pop(t,d=0):
    u=min(1,max(0,(t-d)/.45))
    return 0 if u==0 else 1+2.7*(u-1)**3+1.7*(u-1)**2
L=lru_cache(None)
@L
def chip(txt,c,tc=CREAM,sz=60):
    w=int(max(F(sz).getlength(l) for l in txt.split("\n")))+90
    return bubble(txt,min(w,1040),int(sz*1.35*len(txt.split("\n")))+60,c,tc,sz)
@L
def ball(txt,s,c,sz=70): return circle(txt,s,c,CREAM,sz)
@L
def bg(top,bot):
    g=Image.new("RGB",(1,H))
    for y in range(H): g.putpixel((0,y),tuple(int(a+(b-a)*y/H) for a,b in zip(top,bot)))
    im=g.resize((W,H)); o=Image.new("RGBA",(W,H),(0,0,0,0)); d=ImageDraw.Draw(o)
    for row in range(14):
        for col in range(8):
            cx=col*150+(75 if row%2 else 0); cy=row*130
            d.polygon([(cx+70*math.cos(math.pi/6+i*math.pi/3),cy+70*math.sin(math.pi/6+i*math.pi/3)) for i in range(6)],outline=(255,255,255,26),width=4)
    im.paste(o,(0,0),o); return im
T=[0,5.54,18.62,26.96,37.42,52.67,55.9,70.25,77.64,83.64,90.84,94.95]
BG=[((255,170,60),(120,50,40)),((250,180,40),(190,95,15)),((45,140,140),(20,55,85)),((95,90,185),(35,35,90)),((80,150,200),(35,65,110)),((60,35,100),(200,100,60)),
((55,40,85),(25,18,40)),((60,130,105),(25,60,55)),((190,110,60),(80,40,30)),((230,110,120),(130,40,70)),((255,185,50),(175,80,20))]
C="""Konon, madu yang ditemukan di makam|Mesir Kuno masih bisa dimakan|setelah ribuan tahun.
Benarkah? Madu memang dikenal|sangat tahan lama.|Rahasianya ada pada kandungan|gula yang tinggi dan sedikitnya air|yang tersedia bagi mikroba.|Kondisi ini membuat banyak|mikroorganisme sulit berkembang.
Selain itu, madu memiliki sifat asam|dan beberapa senyawa yang dapat|menghambat pertumbuhan mikroba.|Salah satunya adalah|hidrogen peroksida.
Senyawa ini dapat dihasilkan|oleh enzim glukosa oksidase|ketika madu diencerkan.|Jadi, madu memiliki beberapa|mekanisme alami yang membuatnya|lebih tahan terhadap kerusakan.
Namun, bukan berarti madu|tidak bisa rusak.|Jika kadar airnya meningkat,|ragi yang tahan terhadap gula|dapat berkembang dan memicu fermentasi.|Karena itu, madu sebaiknya disimpan|dalam wadah tertutup|dan diambil menggunakan sendok|yang bersih serta kering.
Lalu bagaimana dengan madu|dari makam Mesir?
Di makam Tutankhamun,|ditemukan dua wadah yang diberi|keterangan “madu berkualitas baik”.|Namun, wadah tersebut hampir kosong|dan hanya menyisakan bahan kering.|Pengujian kimia tidak berhasil|memastikan bahwa sisa tersebut|masih merupakan madu.
Sementara itu, cairan yang ditemukan|di makam Yuya dan Tuya|ternyata diidentifikasi|sebagai minyak jarak, bukan madu.
Jadi, belum ada bukti bahwa|madu dari makam Mesir|masih layak dimakan|setelah ribuan tahun.
Dan satu hal penting, jangan berikan|madu kepada bayi di bawah usia|satu tahun karena risiko botulisme.
Madu memang sangat tahan lama,|tetapi bukan berarti|tidak bisa rusak.""".split("\n")
CAP=[]
for i,line in enumerate(C):
    ps=line.split("|"); n=[len(p)+(8 if p[-1] in ".?" else 0) for p in ps]; a=T[i]+(.25 if i else 0); span=T[i+1]-.2-a
    for p,k in zip(ps,n):
        e=a+span*k/sum(n)
        words=p.split()
        if words:
            wtotal=sum(len(w) for w in words) or len(words)
            for w in words:
                we=a+(e-a)*len(w)/wtotal
                CAP.append((a,we,w)); a=we
        else:
            CAP.append((a,e,p)); a=e
def at(i,phrase):
    for a,e,p in CAP:
        if phrase in p and a>=T[i]-.1: return a-T[i]
    return 0
@L
def caption(txt):
    words=txt.split(); lines=[""]
    for w in words:
        s=(lines[-1]+" "+w).strip()
        if F(58).getlength(s)>900 and lines[-1]: lines.append(w)
        else: lines[-1]=s
    h=80*len(lines)+50
    return sprite(1000,h,lambda p:(p.r(4,4,996,h-4,(35,20,18),36,wd=0),[p.t(500,65+80*j,l,58,(255,255,255)) for j,l in enumerate(lines)]))
def scene(im,i,t,g):
    bob=math.sin(g*2.4)*16; cx=540
    def C_(txt,c,y,d,sz=60,tc=CREAM): put(im,chip(txt,c,tc,sz),cx,y,pop(t,d))
    if i==0:
        put(im,S["py2"],190,1210); put(im,S["py2"],900,1230,.85); put(im,S["py"],540,1160)
        put(im,S["jar"],cx,900+bob,pop(t,.3),math.sin(g*2)*4)
        C_("MADU BERUMUR",RED,270,.1,80); C_("RIBUAN TAHUN?",INK,420,.5,80,GOLD)
    elif i==1:
        C_("Rahasia tahan lama",INK,250,.2)
        put(im,S["jar"],cx,800+bob,pop(t))
        d=at(i,"gula")
        put(im,ball("GULA\nTINGGI",300,RED,62),230,500+bob,pop(t,d)); put(im,ball("AIR\nSEDIKIT",300,BLUE,58),850,500-bob,pop(t,at(i,"sedikitnya")+1))
        for k,(x,m) in enumerate([(170,"m1"),(540,"m2"),(910,"m3")]):
            put(im,S[m],x+math.sin(g*3+k)*25,1270+abs(math.sin(g*2+k))*-40,pop(t,at(i,"mikroba")+k*.3))
        if t>at(i,"Kondisi"): C_("Mikroba sulit berkembang",RED,1420,at(i,"Kondisi"),52)
    elif i==2:
        put(im,S["jar"],cx,760+bob,.9*pop(t))
        C_("Sifatnya ASAM",(215,190,30),270,.6,70,INK)
        r=470+math.sin(g*4)*14
        if t>at(i,"menghambat"):
            ImageDraw.Draw(im).ellipse([cx-r,780-r,cx+r,780+r],outline=(150,255,220),width=16)
        for k,(x,y,m) in enumerate([(100,520,"m1"),(975,640,"m2"),(130,1150,"m3"),(950,1130,"m1")]):
            push=max(0,t-at(i,"menghambat"))
            put(im,S[m],x+(x-cx)*.05*math.sin(g*5+k),y+math.cos(g*3+k)*20,pop(t,.3+k*.2)*max(.65,1-push*.08))
        if t>at(i,"hidrogen"): C_("Hidrogen peroksida\nH₂O₂",GREEN,1340,at(i,"hidrogen"),62)
    elif i==3:
        C_("Saat madu diencerkan…",INK,250,.2)
        put(im,S["jar"],cx,950,.8*pop(t))
        for k in range(3):
            u=(t*.7+k/3)%1; put(im,S["drop"],430+k*110,430+u*280,.8)
        C_("Enzim glukosa oksidase",RED,1330,at(i,"enzim"),56)
        if t>at(i,"enzim")+1:
            for k in range(6):
                a=g*.7+k*math.tau/6
                put(im,ball("H₂O₂",170,GREEN,42),cx+390*math.cos(a),930+330*math.sin(a),pop(t,at(i,"enzim")+1+k*.2))
    elif i==4:
        s=at(i,"Karena itu")
        if t<s:
            C_("Bisa rusak juga!",RED,260,.2,78)
            put(im,S["open"],cx,900,pop(t),math.sin(g*9)*(3 if t>at(i,"ragi") else 0))
            for k in range(5):
                u=(t*.6+k*.2)%1; put(im,S["drop"],300+k*120,380+u*230,.6)
            r=at(i,"ragi")
            for k,(x,y) in enumerate([(160,800),(920,720),(190,1180),(890,1160)]):
                put(im,S["yeast"],x,y+math.sin(g*4+k)*30,pop(t,r+k*.35))
            d=ImageDraw.Draw(im)
            if t>at(i,"dapat"):
                for k in range(16):
                    u=(t*.5+k*.137)%1; x=390+(k*67)%300; y=1130-u*400; q=10+(k%4)*6; d.ellipse([x-q,y-q,x+q,y+q],outline=CREAM,width=5)
            C_("Kadar air naik → ragi → fermentasi",INK,1400,at(i,"dapat"),44)
        else:
            C_("Cara menyimpan",GREEN,260,s,76)
            put(im,S["jar"],400,860+bob,pop(t,s))
            put(im,S["spoon"],860,880-bob,pop(t,at(i,"sendok")),-18)
            C_("✓ Wadah tertutup",CREAM,1260,at(i,"dalam"),58,INK); C_("✓ Sendok bersih & kering",CREAM,1410,at(i,"yang bersih"),54,INK)
    elif i==5:
        put(im,S["py"],cx,1100,1.4*pop(t))
        put(im,ball("?",400,GOLD,260),cx,560+bob*2,pop(t,.3),math.sin(g*4)*10)
        C_("Madu dari makam Mesir?",INK,250,.1,58)
    elif i==6:
        C_("Makam Tutankhamun",GOLD,240,.2,70,INK)
        put(im,S["ph"],cx,540+bob,pop(t,.3))
        for k,x in enumerate((300,780)): put(im,S["empty"],x,1000,.8*pop(t,at(i,"ditemukan")+k*.3))
        if t<at(i,"Pengujian"):
            C_("“Madu berkualitas baik”",CREAM,1320,at(i,"keterangan"),54,INK)
            C_("…tapi hampir kosong",RED,1450,at(i,"Namun"),54)
        else:
            u=t-at(i,"Pengujian"); put(im,S["mag"],540+math.sin(u*1.6)*270,1030+math.cos(u*2.2)*80,pop(t,at(i,"Pengujian")))
            C_("Uji kimia: belum bisa\ndipastikan sebagai madu",RED,1400,at(i,"memastikan"),52)
    elif i==7:
        C_("Makam Yuya & Tuya",GOLD,260,.2,70,INK)
        put(im,S["bottle"],cx,830+bob,1.35*pop(t,.4))
        C_("BUKAN MADU!",RED,1360,at(i,"sebagai"),90)
    elif i==8:
        put(im,S["py2"],250,1150); put(im,S["py2"],830,1180,.8)
        put(im,S["jar"],cx,760+bob,pop(t))
        u=pop(t,at(i,"masih"))
        if u: put(im,chip("BELUM TERBUKTI",RED,CREAM,86),cx,790,2-min(u,1),12)
        C_("Layak dimakan setelah\nribuan tahun?",INK,300,.2,60)
    elif i==9:
        C_("PENTING!",GOLD,240,.1,100,RED)
        put(im,S["baby"],cx,720+bob*.5,1.25*pop(t,.3))
        u=pop(t,at(i,"madu kepada"))
        put(im,S["jar"],830,1090,.42*u)
        if u>.9:
            d=ImageDraw.Draw(im); d.ellipse([685,945,975,1235],outline=RED,width=26); d.line([730,990,930,1190],fill=RED,width=26)
        C_("Bayi < 1 tahun:\nJANGAN beri madu",RED,1350,at(i,"madu kepada"),64)
        C_("Risiko botulisme",INK,1530,at(i,"satu tahun"),48)
    else:
        put(im,S["jar"],cx,830+bob,pop(t))
        C_("Tahan lama,",CREAM,270,.1,84,INK); C_("bukan abadi!",RED,430,.8,84)
    x=cx+430*math.sin(g*.55); y=140+40*math.sin(g*3)
    bee_=S["b0" if int(g*14)%2 else "b1"]
    if math.cos(g*.55)<0: bee_=bee_.transpose(Image.FLIP_LEFT_RIGHT)
    put(im,bee_,x,y,.7)
def frame(g):
    i=max(k for k in range(11) if T[k]<=g); t=g-T[i]
    im=bg(*BG[i]).copy(); scene(im,i,t,g)
    for a,e,p in CAP:
        if a<=g<e: put(im,caption(p),540,1700,.9+.1*min(1,(g-a)/.12))
    if i and t<.3:
        prev=bg(*BG[i-1]).copy(); scene(prev,i-1,T[i]-T[i-1]-.01,g)
        u=t/.3; u=u*u*(3-2*u); prev.paste(im,(int(W*(1-u)),0)); im=prev
    ImageDraw.Draw(im).rectangle([0,0,W*g/T[-1],14],fill=CREAM)
    return im
if __name__=="__main__":
    cmd=["ffmpeg","-loglevel","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-",
         "-i",AUDIO,"-c:v","libx264","-preset","veryfast","-crf","21","-pix_fmt","yuv420p",
         "-c:a","aac","-b:a","160k","-movflags","+faststart","madu_animasi.mp4"]
    p=subprocess.Popen(cmd,stdin=subprocess.PIPE)
    total=int(T[-1]*FPS)
    for n in range(total):
        p.stdin.write(frame(n/FPS).tobytes())
        if n%240==0: print(f"Merender {n*100//total}%")
    p.stdin.close(); p.wait()
    print("Selesai: madu_animasi.mp4")
