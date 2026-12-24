from animasi import *

def teks(im,txt,y,sz,warna,garis=(38,22,14)):
    l=canvas(W,sz*2); d=ImageDraw.Draw(l)
    while F(sz).getlength(txt)>980: sz-=4
    d.text((W/2,l.height/2),txt,font=F(sz),fill=warna,anchor="mm",stroke_width=14,stroke_fill=garis)
    draw(im,spr(l,W//2,l.height//2),M(540,y))

im=grad([(0,(255,196,92)),(.5,(226,120,52)),(1,(74,38,26))])
draw(im,layer(grove([40,170,920,1050],120,1500,2),7),M())
draw(im,table(1450),M())
draw(im,GLOW,M(540,950,1.7))
draw(im,SHD,M(540,1515,1.9))
angklung(im,M(),540,1460,1.75,-.07,.6)
for x,y,s,i in ((135,1780,.75,0),(945,1780,.75,2)):
    player(im,M(),x,y,s,i,.1,0)
draw(im,corners(2),M())
teks(im,"1 ANGKLUNG",170,130,(255,248,232))
teks(im,"CUMA 1 NADA?",340,140,(255,214,80))
draw(im,pill("Rahasianya: kerja sama",56,(200,58,46,255),(255,248,232)),M(540,1730))
Image.fromarray(im).save("thumbnail.png")
print("Selesai: thumbnail.png")
