#!/usr/bin/env python3
"""Oraurus-Yann renderer.  Usage:
  python3 render.py cerita.json out.mp4 [--jobs N] [--stills 0.5,2.0]
Frames are rendered by headless Chromium (WebGL, software GL), audio is synthesized (no voices), ffmpeg muxes."""
import math,sys,os,json,base64,pathlib,subprocess,wave,argparse,tempfile
from multiprocessing import Pool
import numpy as np
HERE=pathlib.Path(__file__).resolve().parent
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']

def render_chunk(a):
    cfg,frames,outdir=a
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b=p.chromium.launch(args=ARGS);pg=b.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto((HERE/'style3d.html').as_uri());pg.evaluate("document.fonts.load('100px Os').then(()=>1)")
        pg.evaluate("c=>setup(c)",cfg)
        for f in frames:
            d=pg.evaluate(f"render({f})");pathlib.Path(outdir,f"{f:05d}.jpg").write_bytes(base64.b64decode(d.split(',')[1]))
        b.close()
    return errs

def audio(cfg,total,path,sr=44100):
    n=int(sr*total);a=np.zeros(n);r=np.random.default_rng(7);
    def put(t,x,g=1.0):
        i=int(t*sr)
        if i<0 or i>=n:return
        m=min(len(x),n-i);a[i:i+m]+=g*x[:m]
    for sc in cfg['adegan']:
        s,d=sc['start'],sc['durasi'];i0,i1=int(s*sr),min(n,int((s+d)*sr));L=i1-i0;tt=np.arange(L)/sr
        hujan=sc.get('cuaca')=='hujan';ak=sc.get('aktor',[]);loc=sc.get('lokasi','sawah')
        if hujan:
            w=r.standard_normal(L);a[i0:i1]+=.07*(w-np.convolve(w,np.ones(6)/6,'same'))+.09*np.convolve(w,np.ones(30)/30,'same')
        else:
            w=r.standard_normal(L);a[i0:i1]+=.03*np.convolve(w,np.ones(400)/400,'same')*(1+np.sin(tt*.7))
            if loc=='sawah':
                for k in range(int(d*1.6)):
                    t=s+r.uniform(0,d);x=np.arange(int(.12*sr))/sr;f0=r.uniform(2400,3800)
                    put(t,.05*np.sin(2*np.pi*(f0*x+400*np.sin(x*40)))*np.exp(-((x-.06)*30)**2))
        if loc=='kelas':
            def H1(n):
                x=math.sin(n*127.1+311.7)*43758.5453;return x-math.floor(x)
            def bp(x,lo,hi):return np.convolve(x,np.ones(lo)/lo,'same')-np.convolve(x,np.ones(hi)/hi,'same')
            def nz(n):return r.standard_normal(n)
            w=nz(L);a[i0:i1]+=.025*np.convolve(w,np.ones(300)/300,'same')
            seats=[a_ for a_ in ak if a_.get('aksi')=='duduk']
            # pencil strokes: short crisp scratches, only a few writers so it stays readable
            writers=[a_ for a_ in seats if (a_.get('kegiatan') or ['menulis','dengar','ngobrol','menulis'][int(H1(a_.get('x',0)*3.1+a_.get('z',0)*1.7+9)*4)])=='menulis'][:3]
            for wi,a_ in enumerate(writers):
                sd=H1(a_.get('x',0)*3.1+a_.get('z',0)*1.7+9);ph=sd*6
                n_str=int(d*4.6/np.pi)
                for k in range(n_str):
                    t=s+(k*np.pi-ph)/4.6
                    if t<s:continue
                    x=np.arange(int(.11*sr))/sr;sc_=.16 if wi==0 else .08
                    put(t,sc_*bp(nz(len(x)),2,7)*np.sin(np.pi*x/.11)**1.5)
            # wooden desk knocks and chair scrapes: clearly separated events
            for k in range(max(1,int(d*.7))):
                t=s+.4+k*(d/max(1,int(d*.7)))+r.uniform(-.2,.2);x=np.arange(int(.18*sr))/sr
                put(t,.5*np.sin(2*np.pi*(180-60*x)*x)*np.exp(-x*28)+.2*bp(nz(len(x)),2,12)*np.exp(-x*90))
            for k in range(max(1,int(d/3.2))):
                t=s+1.0+k*3.2+r.uniform(0,1.0);x=np.arange(int(.5*sr))/sr;f=700+500*np.sin(2*np.pi*3*x)
                put(t,.2*np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-((x-.2)/.18)**2)*(.6+.4*np.sign(nz(len(x))))+.1*bp(nz(len(x)),3,30)*np.exp(-((x-.2)/.2)**2))
            for a_ in seats:
                if a_.get('kegiatan')=='angkat_tangan':
                    x=np.arange(int(.3*sr))/sr;put(s+.25,.3*bp(nz(len(x)),4,50)*np.sin(np.pi*x/.3))
            for k in range(int(d)+1):
                t=s+k;x=np.arange(int(.08*sr))/sr;f0=1700 if k%2==0 else 1300
                put(t,.25*np.sin(2*np.pi*f0*x)*np.exp(-x*80)+.18*np.sin(2*np.pi*240*x)*np.exp(-x*50))
        for a_ in ak:
            kd=a_.get('kendaraan');moving=a_.get('aksi')!='diam'
            if kd in('matic_retro','matic_sport','matic_bulat','bebek'):
                f0={'bebek':92,'matic_retro':80,'matic_sport':105,'matic_bulat':85}[kd]
                a[i0:i1]+=.16*np.sin(2*np.pi*(f0*tt+.8*np.sin(2*np.pi*9*tt)))*(1+.3*np.sin(2*np.pi*24*tt))+.07*np.sin(2*np.pi*f0*2*tt)
            elif kd in('mobil','angkot'):
                f0=60 if kd=='mobil' else 52
                w=r.standard_normal(L);a[i0:i1]+=.16*np.sin(2*np.pi*f0*tt)*(1+.2*np.sin(2*np.pi*14*tt))+.05*np.convolve(w,np.ones(60)/60,'same')
            elif kd=='bus':
                w=r.standard_normal(L);a[i0:i1]+=.2*np.sin(2*np.pi*38*tt)*(1+.25*np.sin(2*np.pi*11*tt))+.08*np.convolve(w,np.ones(80)/80,'same')
            elif kd=='speda':
                for k in range(int(d*9)):
                    t=s+k/9;x=np.arange(int(.02*sr))/sr;put(t,.05*np.sin(2*np.pi*2200*x)*np.exp(-x*300))
        for kt in sc.get('klakson',[]):
            x=np.arange(int(.5*sr))/sr;put(s+kt,.18*(np.sign(np.sin(2*np.pi*420*x))+np.sign(np.sin(2*np.pi*530*x)))*np.minimum(1,x*60)*np.exp(-np.maximum(0,x-.35)*30))
        for pt in sc.get('petir',[]):
            x=np.arange(int(1.8*sr))/sr;th=np.convolve(r.standard_normal(len(x)),np.ones(500)/500,'same');put(s+pt+.15,4.2*th*np.minimum(1,x*6)*np.exp(-x*1.8))
    a*=np.minimum(1,(total-np.arange(n)/sr)*3);a=np.tanh(a*1.6);m=np.abs(a).max();a=a/m*.8 if m>0 else a
    with wave.open(str(path),'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((a*32767).astype('<i2').tobytes())

def main():
    ap=argparse.ArgumentParser();ap.add_argument('cerita');ap.add_argument('out');ap.add_argument('--jobs',type=int,default=2);ap.add_argument('--stills',default='')
    A=ap.parse_args();cfg=json.load(open(A.cerita))
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b=p.chromium.launch(args=ARGS);pg=b.new_page();pg.goto((HERE/'style3d.html').as_uri());info=pg.evaluate("c=>setup(c)",cfg);b.close()
    frames,fps=info['frames'],info['fps'];tmp=pathlib.Path(tempfile.mkdtemp(prefix='style3d_'))
    if A.stills:
        ts=[float(x) for x in A.stills.split(',')];fl=[min(frames-1,int(t*fps)) for t in ts]
        errs=render_chunk((cfg,fl,tmp))
        for f in fl:
            dst=pathlib.Path(A.out).with_name(f"{pathlib.Path(A.out).stem}_{f/fps:.1f}s.jpg");dst.write_bytes((tmp/f"{f:05d}.jpg").read_bytes());print(dst)
        print(errs);return
    chunks=[(cfg,list(range(i,frames,A.jobs)),tmp) for i in range(A.jobs)]
    with Pool(A.jobs) as pool:errs=pool.map(render_chunk,chunks)
    print('errors:',errs)
    cfg2=dict(cfg);cfg2['adegan']=[dict(a) for a in cfg['adegan']];t0=0
    for a in cfg2['adegan']:a['start']=t0;a['durasi']=a.get('durasi',2);t0+=a['durasi']
    wav=tmp/'a.wav';audio(cfg2,t0,wav)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate',str(fps),'-i',str(tmp/'%05d.jpg'),'-i',str(wav),'-c:v','libx264','-crf','15','-pix_fmt','yuv420p','-c:a','aac','-shortest','-movflags','+faststart',A.out],check=True)
    print('ok',A.out,t0,'s')
if __name__=='__main__':main()
