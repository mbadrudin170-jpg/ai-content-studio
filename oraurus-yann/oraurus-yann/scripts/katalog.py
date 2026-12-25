#!/usr/bin/env python3
"""Makes the catalog images (hair, faces, characters, items, vehicles).  python3 katalog.py outdir"""
import sys,json,base64,pathlib
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFont
HERE=pathlib.Path(__file__).resolve().parent;OUT=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else 'katalog');OUT.mkdir(exist_ok=True,parents=True)
FB=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',s)
FR=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',s)
G=['bob','ponytail','twin_tail','ombak','kepang','cepol','pixie','hime','hijab'];B=['acak','undercut','ikal','cepak','man_bun','belah_tengah','gondrong','jabrik']
CH=['LIA','NABILA','KIRANA','MAYA','GALIH','DIMAS','BIMA','ARYA']
FACES=['SARI','DEWI','YUNA','RINI','TARI','MIRA','OMA','NANDA','BUDI','REZA','AGUS','HADI','JOKO','KEVIN','KAKEK','DODI']
FBASE={'SARI':('LIA','ponytail','#2a1a17','#e3b08a'),'DEWI':('MAYA','cepol','#1c1c28','#c98d66'),'YUNA':('KIRANA','twin_tail','#5a2a2a','#f0c29c'),'RINI':('LIA','hime','#2a1a17','#d99a70'),'TARI':('NABILA','hijab','#d98fa8','#e5b48c'),'MIRA':('MAYA','kepang','#3a2420','#9c6a47'),'OMA':('LIA','cepol','#bfbfc4','#e5b48c'),'NANDA':('KIRANA','pixie','#241a18','#dba57c'),'BUDI':('GALIH','cepak','#241a18','#c98d66'),'REZA':('DIMAS','undercut','#1c1514','#dba57c'),'AGUS':('BIMA','ikal','#1c1514','#9c6a47'),'HADI':('ARYA','cepak','#3a2420','#e5b48c'),'JOKO':('GALIH','gondrong','#2a1a17','#c98d66'),'KEVIN':('DIMAS','jabrik','#4a3322','#f0c29c'),'KAKEK':('ARYA','belah_tengah','#cfcfd4','#d99a70'),'DODI':('BIMA','acak','#241a18','#9c6a47')}
ITEMS=[('LIA','tas_belanja','#e0453a'),('GALIH','buku','#3a6fb5'),('MAYA','gelas',None),('BIMA','kardus',None),('KIRANA','bunga','#e8527a'),('DIMAS','bola','#e8a02f'),('NABILA','hp',None),('ARYA','helm','#2f6fb5')]
def sheet(items,cols,fn,title,crop,tile,labels):
    rows=(len(items)+cols-1)//cols;c=Image.new('RGB',(cols*tile[0],rows*(tile[1]+50)+110),'#eef1f5');d=ImageDraw.Draw(c);d.text((30,30),title,font=FB(44),fill='#222')
    for i,(im,l) in enumerate(zip(items,labels)):
        x=(i%cols)*tile[0];y=110+(i//cols)*(tile[1]+50);c.paste(im.crop(crop).resize(tile),(x,y));d.text((x+16,y+tile[1]+8),l,font=FB(26),fill='#222')
    c.save(fn,quality=92)
def main():
    from io import BytesIO
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)));pg.goto((HERE/'style3d.html').as_uri());pg.evaluate("document.fonts.load('100px Os').then(()=>1)")
        pg.evaluate("setup({adegan:[{durasi:1}],karakter:{}})")
        def shot(o):return Image.open(BytesIO(base64.b64decode(pg.evaluate("o=>studio(o)",o).split(',')[1])))
        head=dict(e=[0,2.4,7.5],c=[0,2.05,0],fv=24);body=dict(e=[0,1.55,11.5],c=[0,1.35,0],fv=21)
        hair=[]
        for i,h in enumerate(G):hair.append(shot({**head,'cast':[{'name':'LIA','over':{'hair':h,'hairColor':'#5a2a2a' if h!='hijab' else '#8fb0d8'},'yaw':.4,'open':i%3==0}]}))
        for i,h in enumerate(B):hair.append(shot({**head,'cast':[{'name':'GALIH','over':{'hair':h,'hairColor':['#3a2420','#241a18','#1c1514','#4a3322'][i%4]},'yaw':.4,'open':i%3==1}]}))
        sheet(hair,5,OUT/'rambut.jpg','17 MODEL RAMBUT',(140,440,940,1240),(300,300),[h.replace('_',' ').upper() for h in G+B])
        fa=[]
        for n in FACES:
            bs,hr,hc,sk=FBASE[n];fa.append(shot({**head,'cast':[{'name':bs,'wajah':n,'over':{'hair':hr,'hairColor':hc,'skin':sk},'yaw':.12,'open':n in('SARI','YUNA','NANDA','KEVIN')}]}))
        sheet(fa,4,OUT/'wajah.jpg','16 WAJAH',(190,490,890,1190),(360,360),FACES)
        ch=[shot({**body,'cast':[{'name':n,'yaw':.25,'open':n in('LIA','KIRANA','DIMAS')}]}) for n in CH]
        sheet(ch,4,OUT/'karakter.jpg','8 KARAKTER',(140,260,940,1660),(400,700),CH)
        it=[shot({**body,'cast':[{'name':n,'barang':bg,'warna_barang':col,'yaw':.5,'open':i%2==0}]}) for i,(n,bg,col) in enumerate(ITEMS)]
        sheet(it,4,OUT/'barang.jpg','MEMEGANG BARANG',(140,260,940,1660),(400,700),[x[1].upper().replace('_',' ') for x in ITEMS])
        mv=[]
        for kd,n in[('matic_retro','LIA'),('matic_sport','GALIH'),('matic_bulat','NABILA'),('bebek','DIMAS')]:
            mv.append(shot({'cast':[{'name':n,'veh':kd,'rot':1.15,'yaw':0,'helm':'#d9382f'}],'e':[0,2.3,13],'c':[0,1.5,0],'fv':26}))
        sheet(mv,2,OUT/'motor.jpg','MOTOR',(0,390,1080,1560),(540,585),['MATIC RETRO','MATIC SPORT','MATIC BULAT','BEBEK'])
        vv=[shot({'cast':[{'veh':'mobil','warna':'#c8262c','rot':.75,'x':-1},{'name':'GALIH','x':5.2,'z':2.2,'yaw':-.6}],'e':[0,4.5,34],'c':[1.6,2.0,0],'fv':36}),
            shot({'cast':[{'veh':'angkot','warna':'#2f6fb5','rot':.75,'x':-1},{'name':'LIA','x':5.2,'z':2.4,'yaw':-.6}],'e':[0,5,36],'c':[1.6,2.4,0],'fv':36}),
            shot({'cast':[{'veh':'bus','warna':'#2f8f5a','rot':.85,'x':-2},{'name':'DIMAS','x':8.5,'z':6,'yaw':-.6}],'e':[0,8,60],'c':[1,3.2,0],'fv':36}),
            shot({'cast':[{'veh':'speda','warna':'#f0c030','name':'KIRANA','rot':1.1,'open':True,'keranjang':True}],'e':[0,2.6,23],'c':[0,1.6,0],'fv':26})]
        crops=[(0,560,1080,1360)]*4
        vv=[im.crop(c_) for im,c_ in zip(vv,crops)]
        sheet(vv,2,OUT/'kendaraan.jpg','KENDARAAN',(0,0,1080,min(v.height for v in vv)),(540,400),['MOBIL','ANGKOT','BUS','SPEDA'])
        print(errs);b.close()
main()
