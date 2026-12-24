import sys,os,re,subprocess,tarfile,tempfile,urllib.request
import sherpa_onnx,soundfile as sf
N="sherpa-onnx-whisper-small"
if not os.path.isdir(N):
    urllib.request.urlretrieve(f"https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/{N}.tar.bz2","model.tar.bz2")
    tarfile.open("model.tar.bz2").extractall()
src=sys.argv[1]; lang=sys.argv[2] if len(sys.argv)>2 else "id"
wav=os.path.join(tempfile.mkdtemp(),"a.wav")
subprocess.run(["ffmpeg","-loglevel","error","-i",src,"-ac","1","-ar","16000",wav],check=True)
log=subprocess.run(["ffmpeg","-i",wav,"-af","silencedetect=noise=-35dB:d=0.3","-f","null","-"],capture_output=True,text=True).stderr
jeda=[(float(a)+float(b))/2 for a,b in zip(re.findall(r"silence_start: ([\d.]+)",log),re.findall(r"silence_end: ([\d.]+)",log))]
a,sr=sf.read(wav,dtype="float32"); akhir=len(a)/sr
p=f"{N}/small-"
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=p+"encoder.int8.onnx",decoder=p+"decoder.int8.onnx",tokens=p+"tokens.txt",language=lang,num_threads=4)
x=0.0
while x<akhir-.1:
    if akhir-x<=12: y=akhir
    else:
        k=[j for j in jeda if x+3<j<=x+12]; y=k[-1] if k else x+12
    s=r.create_stream(); s.accept_waveform(sr,a[int(x*sr):int(y*sr)]); r.decode_stream(s)
    print(f"{x:.2f}\t{y:.2f}\t{s.result.text.strip()}"); x=y
