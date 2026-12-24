from animasi import *
im=BG["cerah"].copy(); put(im,GLOW,540,900,1.6,al=.45)
daun(im,540,1130,1.0,.06)
droplet(im,540,1100,290)
for x,y,r in ((250,850,80),(850,1420,105),(820,800,55)): droplet(im,x,y,r)
put(im,title("KENAPA AIR",150,(255,255,255)),540,210); put(im,title("TAK MENEMPEL?",140,(255,218,70)),540,390)
put(im,pill("Rahasia daun talas",62,(255,208,60,255),(25,50,35)),540,1720)
Image.fromarray(im).save("thumbnail.png")
print("Selesai: thumbnail.png")
