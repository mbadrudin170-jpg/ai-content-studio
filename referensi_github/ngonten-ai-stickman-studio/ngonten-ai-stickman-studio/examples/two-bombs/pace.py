# pace.py: tighten the narration to Rick pace by shortening gaps between words (cuts the middle of each gap, with
# short crossfades, so no word is touched), then an optional small tempo lift. Writes voice.wav + words_tl.json.
#   python3 pace.py vo/a.mp3 vo/a.words.json out_dir [--cap 0.26] [--tempo 1.04] [--keep "Then the sky,And right then"]
import json, sys, subprocess, argparse, pathlib, array, wave
ap = argparse.ArgumentParser(); ap.add_argument("mp3"); ap.add_argument("words"); ap.add_argument("out")
ap.add_argument("--cap", type=float, default=0.26); ap.add_argument("--tempo", type=float, default=1.0)
ap.add_argument("--keep", default=""); ap.add_argument("--keepgap", type=float, default=0.55)
a = ap.parse_args(); out = pathlib.Path(a.out); out.mkdir(parents=True, exist_ok=True)
SR = 48000
raw = out / "_raw.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.mp3, "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le", str(raw)], check=True)
with wave.open(str(raw)) as w: x = array.array("h", w.readframes(w.getnframes()))
W = json.load(open(a.words))["words"]
keeps = [k.strip().lower().split() for k in a.keep.split(",") if k.strip()]
def starts_phrase(i):
    for k in keeps:
        if [W[i + j]["w"].lower().strip('.,"?!') for j in range(min(len(k), len(W) - i))] == k: return True
    return False
cuts = []  # (start_s, end_s) to remove
for i in range(len(W) - 1):
    g0, g1 = W[i]["e"], W[i + 1]["t"]; cap = a.keepgap if starts_phrase(i + 1) else a.cap
    if g1 - g0 > cap + 0.02:
        mid = (g0 + g1) / 2; half = (g1 - g0 - cap) / 2; cuts.append((mid - half, mid + half))
XF = int(0.012 * SR); y = array.array("h"); pos = 0; removed = []
for s, e in cuts:
    si, ei = int(s * SR), int(e * SR)
    seg = x[pos:si]
    if len(y) >= XF and len(seg) >= XF:  # crossfade tail of y with head of seg
        for k in range(XF):
            f = k / XF; y[len(y) - XF + k] = int(y[len(y) - XF + k] * (1 - f) + seg[k] * f)
        y.extend(seg[XF:]); ov = XF / SR
    else: y.extend(seg); ov = 0.0
    removed.append((s, e - s, ov)); pos = ei
y.extend(x[pos:])
def shift(t):  # each cut removes its gap AND the crossfade overlap that joins the piece BEFORE it
    return t - sum(d + ov for s, d, ov in removed if s < t)
tmp = out / "_tight.wav"
with wave.open(str(tmp), "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-af", f"atempo={a.tempo}" if a.tempo != 1 else "anull", "-ar", str(SR), str(out / "voice.wav")], check=True)
tl = [{"w": d["w"], "s": round(shift(d["t"]) / a.tempo, 3), "e": round(shift(d["e"]) / a.tempo, 3)} for d in W]
json.dump(tl, open(out / "words_tl.json", "w"), indent=0)
raw.unlink(); tmp.unlink()
print(f"cut {sum(d for _, d, _o in removed):.1f}s in {len(cuts)} gaps; voice {tl[-1]['e']:.1f}s, {len(tl) / tl[-1]['e']:.2f} words/s")
