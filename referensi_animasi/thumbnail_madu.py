from animasi_madu import *
im=bg((45,28,70),(215,110,30)).copy(); d=ImageDraw.Draw(im)
for i in range(18):
    a=i*math.tau/18
    d.polygon([(540,1110),(540+1700*math.cos(a),1110+1700*math.sin(a)),(540+1700*math.cos(a+.15),1110+1700*math.sin(a+.15))],fill=(235,135,35) if math.sin(a)>.2 else (140,75,75))
for x,y,s in ((170,1500,1.0),(940,1510,.9)): put(im,S["py2"],x,y,s*1.3)
put(im,S["py"],540,1500,1.25)
def text(y,t,sz,c):
    while F(sz).getlength(t)>980: sz-=4
    d.text((540,y),t,font=F(sz),fill=c,anchor="mm",stroke_width=16,stroke_fill=INK)
text(230,"MADU",260,GOLD)
text(445,"RIBUAN TAHUN",135,(255,255,255))
text(610,"MASIH BISA",130,(255,255,255))
text(775,"DIMAKAN?",170,GOLD)
put(im,S["jar"],440,1300,1.45,6)
put(im,S["ph"],865,1190,1.15,-8)
put(im,chip("FAKTA atau MITOS?",RED,CREAM,74),540,1740)
put(im,S["b0"],120,930,1.1,10)
im.save("thumbnail_madu.png")
