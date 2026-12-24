"""Musik ambience, hujan, angin, dan efek tetesan (disintesis, tanpa file luar)."""
import numpy as np,soundfile as sf,cv2
def buat_latar(out="latar.wav",D=78.18):
    SR=48000; N=int(SR*D); r=np.random.default_rng(2)
    t=np.arange(N)/SR;r=np.random.default_rng(2)
    env=lambda a,b,f=.5:np.clip(np.minimum((t-a)/f,(b-t)/f),0,1)
    # musik ambience lembut, mulai setelah hook
    mus=np.zeros(N)
    ch=[(261.6,329.6,392,493.9),(220,261.6,329.6,392),(174.6,220,261.6,329.6),(196,246.9,293.7,440)]
    for i in range(int(D/6)+1):
        e=env(i*6-1,i*6+7,2)
        for f in ch[i%4]: mus+=e*(np.sin(2*np.pi*f/2*t)+.3*np.sin(2*np.pi*f*1.003*t))
    mus*=env(3.8,D,2.5)*.009
    hujan=cv2.GaussianBlur(r.standard_normal(N).astype(np.float32).reshape(-1,1),(1,9),1.5).ravel()
    hujan-=cv2.GaussianBlur(hujan.reshape(-1,1),(1,101),20).ravel()
    wind=cv2.GaussianBlur(r.standard_normal(N).astype(np.float32).reshape(-1,1),(1,801),120).ravel()
    mix=mus+hujan*(env(0,15.6)*.028)+wind*(.5+.5*np.sin(t*.6))*(env(0,15.6)+env(57.8,D))*.08
    def add(at,x,v):
        i=int(at*SR);n=min(len(x),N-i);mix[i:i+n]+=x[:n]*v
    def plink(f,d=.18):
        u=np.arange(int(d*SR))/SR
        return np.sin(2*np.pi*(f*u+f*2.2*u*u))*np.exp(-u*22)*np.minimum(1,u*200)
    def swish(d):
        n=int(d*SR); x=cv2.GaussianBlur(r.standard_normal(n).astype(np.float32).reshape(-1,1),(1,31),5).ravel()
        return x*np.sin(np.linspace(0,np.pi,n))**2
    for a,f in ((.45,520),(.7,610),(.9,700),(1.05,480),(1.2,800),(5.9,500),(7.2,660),(9.4,560),(11.8,720),(41.0,430),(46.0,500),(54.05,520),(55.05,600),(56.05,680),(68,560),(70.6,640),(73.3,500)): add(a,plink(f),.09)
    for a in (3.75,15.3,25.8,37.9,49.35,57.65,65.85): add(a,swish(.6),.10)
    for a in (58.6,59.4,60.2,61.0,62.0,63.0): add(a,swish(.25),.09)
    sf.write(out,mix*env(0,D,.4),SR)
