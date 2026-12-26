#!/usr/bin/env python3
"""Buat video POV bencana dari satu file cerita JSON.

  python3 make.py episode.json -o episode1.mp4
  python3 make.py episode.json --cek            # validasi saja
  python3 make.py episode.json --storyboard s.jpg
  python3 make.py episode.json --naskah n.txt   # naskah bernomor untuk AI suara luar
"""
import argparse, base64, io, json, os, re, shutil, subprocess, sys, tempfile, time, wave
from pathlib import Path

HERE = Path(__file__).resolve().parent
ASSETS = HERE.parent / "assets"
SR, ENV_FPS = 44100, 30
VOICE_MODEL = "id_ID-news_tts-medium"

SPOTS = {
    "rumah": "pintu jendela lemari sofa tengah belakang".split(),
    "jalan": "awal tengah jauh kiri kanan depan_rumah".split(),
    "toko": "pintu kasir rak tengah gudang".split(),
    "halaman": "pintu tengah tangga mobil pagar".split(),
    "atap": "pintu tengah tepi tangki heli".split(),
    "mobil": "setir samping depan belakang".split(),
}
PROPS = {"rumah": ["lemari"], "toko": ["rak"]}
ACTIONS = "diam dorong jongkok duduk nangis tunjuk panik pukul lambai luka".split()
HAND_ACTIONS = "diam dorong tunjuk angkat pukul jongkok".split()
EFFECTS = "gedor jebol kaca langkah geram sirine helikopter mesin ledakan gemuruh detak air api".split()
MOODS = "siang sore malam mendung gelap".split()
HAZARDS = "banjir gempa kebakaran abu hujan".split()
EMOTIONS = "biasa panik takut teriak bisik".split()


def validate(ep):
    """Validasi struktur episode. Tidak mengubah data atau jalur rendering."""
    err = []
    def need(cond, msg):
        if not cond:
            err.append(msg)
    def is_obj(v): return isinstance(v, dict)
    def is_text(v): return isinstance(v, str) and bool(v.strip())
    def is_num(v): return isinstance(v, (int, float)) and not isinstance(v, bool)
    def check_color(v, where):
        need(isinstance(v, str) and re.fullmatch(r"#[0-9a-fA-F]{6}", v) is not None,
             f"{where}: warna harus format HEX #RRGGBB")
    def check_voice(v, where):
        if v is None: return
        need(is_obj(v), f"{where}: suara harus berupa objek")
        if not is_obj(v): return
        if "nada" in v:
            need(is_num(v["nada"]) and .5 <= v["nada"] <= 2,
                 f"{where}.nada harus angka 0.5-2.0")
        if "kecepatan" in v:
            need(is_num(v["kecepatan"]) and .5 <= v["kecepatan"] <= 2,
                 f"{where}.kecepatan harus angka 0.5-2.0")
        for key in ("ai_studio", "gaya"):
            if key in v: need(is_text(v[key]), f"{where}.{key} harus berupa teks non-kosong")

    # Genre guard: reject zombie-specific fields and narrative references.
    banned_terms = re.compile(r"\b(zomb\w*|mayat\s+hidup|undead|wabah\s+zombie|terinfeksi\s+zombie)\b", re.I)
    def scan_narrative(value, path="episode"):
        if isinstance(value, dict):
            for key, item in value.items():
                if str(key).lower() == "zombie":
                    err.append(f"{path}: field zombie dilarang. Gunakan ancaman bencana realistis.")
                if isinstance(item, str) and banned_terms.search(item):
                    err.append(f"{path}.{key}: unsur zombie dilarang dalam cerita.")
                else:
                    scan_narrative(item, f"{path}.{key}")
        elif isinstance(value, list):
            for idx, item in enumerate(value): scan_narrative(item, f"{path}[{idx}]")
    scan_narrative(ep)
    need(is_obj(ep), "root JSON harus berupa objek")
    if not is_obj(ep): return err
    for k in ("seri", "episode", "tempat", "pov", "pemain", "adegan", "pilihan"):
        need(k in ep, f"kunci '{k}' belum ada")
    if err: return err
    need(is_text(ep["seri"]), "seri harus berupa teks non-kosong")
    need(is_num(ep["episode"]) and ep["episode"] >= 1 and int(ep["episode"]) == ep["episode"],
         "episode harus bilangan bulat >= 1")
    need(is_text(ep["tempat"]), "tempat harus berupa teks non-kosong")
    if "judul_tips" in ep: need(is_text(ep["judul_tips"]), "judul_tips harus berupa teks non-kosong")

    pov = ep["pov"]
    need(is_obj(pov), "pov harus berupa objek")
    if is_obj(pov):
        need(is_text(pov.get("nama")), "pov.nama harus berupa teks non-kosong")
        for k in ("kulit", "jaket", "garis"):
            if k in pov: check_color(pov[k], f"pov.{k}")
        check_voice(pov.get("suara"), "pov.suara")

    cast = ep["pemain"]
    need(is_obj(cast) and bool(cast), "pemain harus berupa objek berisi minimal satu tokoh")
    if not is_obj(cast): return err
    char_colors = ("warna_teks", "kulit", "baju", "celana", "sepatu", "garis", "rambut", "warna_topi")
    hair_styles = ("pendek", "panjang", "kuncir", "keriting", "botak")
    hats = ("satpam", "cap", "helm")
    for cid, ch in cast.items():
        w = f"pemain.{cid}"
        need(isinstance(cid, str) and re.fullmatch(r"[a-z][a-z0-9_]*", cid) is not None,
             f"{w}: id gunakan huruf kecil, angka, atau underscore; diawali huruf")
        need(is_obj(ch), f"{w} harus berupa objek")
        if not is_obj(ch): continue
        need(is_text(ch.get("nama")), f"{w}.nama harus berupa teks non-kosong")
        for k in char_colors:
            if k in ch: check_color(ch[k], f"{w}.{k}")
        if "gaya_rambut" in ch: need(ch["gaya_rambut"] in hair_styles, f"{w}.gaya_rambut harus salah satu dari {hair_styles}")
        if "topi" in ch: need(ch["topi"] in hats, f"{w}.topi harus salah satu dari {hats}")
        for k in ("kacamata", "kumis"):
            if k in ch: need(isinstance(ch[k], bool), f"{w}.{k} harus true/false")
        if "tinggi" in ch: need(is_num(ch["tinggi"]) and .5 <= ch["tinggi"] <= 1.5, f"{w}.tinggi harus angka 0.5-1.5")
        check_voice(ch.get("suara"), f"{w}.suara")

    ch = ep["pilihan"]
    need(is_obj(ch), "pilihan harus berupa objek")
    if not is_obj(ch): return err
    need(set(ch) >= {"A", "B"} and not (set(ch) - {"A", "B", "tanya", "suara_tanya"}),
         "pilihan harus berisi tepat dua opsi: 'A' dan 'B' (opsional: tanya, suara_tanya)")
    for o in ("A", "B"):
        val = ch.get(o)
        need(is_obj(val) and is_text(val.get("teks") if is_obj(val) else None), f"pilihan.{o}.teks harus berupa teks non-kosong")
    for k in ("tanya", "suara_tanya"):
        if k in ch: need(is_text(ch[k]), f"pilihan.{k} harus berupa teks non-kosong")

    need(isinstance(ep["adegan"], list) and bool(ep["adegan"]), "adegan harus berupa array berisi minimal satu adegan")
    if not isinstance(ep["adegan"], list): return err
    for ai, sc in enumerate(ep["adegan"], 1):
        where = f"adegan {ai}"
        need(is_obj(sc), f"{where} harus berupa objek")
        if not is_obj(sc): continue
        loc = sc.get("lokasi")
        if not isinstance(loc, str) or loc not in SPOTS:
            err.append(f"{where}: lokasi '{loc}' tidak ada. Pilihan: {', '.join(SPOTS)}")
            continue
        spots = SPOTS[loc]
        def spot(v, what):
            need(isinstance(v, str) and v in spots, f"{what}: titik '{v}' tidak ada di '{loc}'. Pilihan: {', '.join(spots)}")
        def who(v, what, extra=()):
            need(isinstance(v, str) and (v in cast or v in extra), f"{what}: pemain '{v}' belum didaftarkan")
        need(sc.get("suasana", "sore") in MOODS, f"{where}: suasana harus salah satu dari {MOODS}")
        hazards = sc.get("bahaya", [])
        need(isinstance(hazards, list), f"{where}.bahaya harus berupa array")
        if isinstance(hazards, list):
            for h in hazards: need(h in HAZARDS, f"{where}: bahaya '{h}' tidak ada. Pilihan: {HAZARDS}")
        for field in ("pemain", "aksi"):
            if field in sc: need(is_obj(sc[field]), f"{where}.{field} harus berupa objek")
        for i, v in (sc.get("pemain", {}) if is_obj(sc.get("pemain", {})) else {}).items():
            who(i, where); spot(v, where)
        for i, v in (sc.get("aksi", {}) if is_obj(sc.get("aksi", {})) else {}).items():
            who(i, where); need(v in ACTIONS, f"{where}: aksi '{v}' tidak ada")
        if "kamera" in sc: spot(sc["kamera"], where)
        if "lihat" in sc and sc["lihat"] not in spots: who(sc["lihat"], where)
        need(isinstance(sc.get("beat"), list) and bool(sc.get("beat")), f"{where}: beat harus berupa array berisi minimal satu beat")
        beats = sc.get("beat", [])
        if not isinstance(beats, list): continue
        for bi, b in enumerate(beats, 1):
            w = f"{where} beat {bi}"
            need(is_obj(b), f"{w} harus berupa objek")
            if not is_obj(b): continue
            if "say" in b:
                need(is_text(b["say"]), f"{w}.say harus berupa teks non-kosong")
                who(b.get("who"), w, ("kamu",))
                if isinstance(b["say"], str): need(len(b["say"]) <= 90, f"{w}: dialog terlalu panjang (>90 huruf), pecah jadi dua beat")
            elif "who" in b:
                who(b["who"], w, ("kamu",))
            need(b.get("emosi", "biasa") in EMOTIONS, f"{w}: emosi harus {EMOTIONS}")
            if "kamera" in b: spot(b["kamera"], w)
            if "lihat" in b and b["lihat"] not in spots: who(b["lihat"], w)
            for field in ("gerak", "aksi", "ubah", "objek", "label"):
                if field in b: need(is_obj(b[field]), f"{w}.{field} harus berupa objek")
            for i, v in (b.get("gerak", {}) if is_obj(b.get("gerak", {})) else {}).items():
                who(i, w); spot(v, w)
            for i, v in (b.get("aksi", {}) if is_obj(b.get("aksi", {})) else {}).items():
                who(i, w, ("kamu",)); need(v in (HAND_ACTIONS if i == "kamu" else ACTIONS), f"{w}: aksi '{v}' tidak ada untuk {i}")
            for i, v in (b.get("ubah", {}) if is_obj(b.get("ubah", {})) else {}).items():
                who(i, w); need(v in ("luka", "normal"), f"{w}: perubahan '{v}' tidak dikenal untuk {i}; zombie tidak didukung")
            keluar = b.get("keluar", [])
            need(isinstance(keluar, list), f"{w}.keluar harus berupa array")
            if isinstance(keluar, list):
                for i in keluar: who(i, w)
            for n, v in (b.get("objek", {}) if is_obj(b.get("objek", {})) else {}).items():
                need(n in PROPS.get(loc, []), f"{w}: objek '{n}' tidak bisa digeser di '{loc}'"); spot(v, w)
            for n in (b.get("label", {}) if is_obj(b.get("label", {})) else {}): spot(n, w)
            effects = b.get("efek", [])
            need(isinstance(effects, list), f"{w}.efek harus berupa array")
            if isinstance(effects, list):
                for e in effects: need(e in EFFECTS, f"{w}: efek '{e}' tidak ada. Pilihan: {', '.join(EFFECTS)}")
            if "tips" in b:
                tip = b["tips"]
                need(isinstance(tip, list) and len(tip) == 2 and all(is_text(x) for x in tip), f"{w}.tips harus berupa [judul, penjelasan] berisi dua teks")
            for k in ("jeda", "lama"):
                if k in b: need(is_num(b[k]) and 0 <= b[k] <= 30, f"{w}.{k} harus angka 0-30 detik")
    return err

def spoken_lines(ep):
    n = 0
    for sc in ep["adegan"]:
        for b in sc["beat"]:
            if b.get("say"):
                n += 1
                yield n, b
    q = ep["pilihan"].get("suara_tanya", "Kamu pilih yang mana? Komen A atau B!")
    if q:
        yield n + 1, {"who": "kamu", "say": q, "emosi": "biasa"}


def read_wav(path, rate=1.0, tempo=1.0):
    """Baca audio apa pun jadi mono float. rate menggeser nada, tempo mengatur cepat-lambat."""
    import numpy as np
    chain = [f"aresample={SR}"]
    if abs(rate - 1) > .01:
        chain += [f"asetrate={int(SR * rate)}", f"aresample={SR}"]
    t = tempo / rate
    if abs(t - 1) > .01:
        chain.append(f"atempo={min(2, max(.5, t)):.3f}")
    chain.append("silenceremove=start_periods=1:start_threshold=-45dB")
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-af", ",".join(chain), "-ac", "1", "-ar", str(SR),
                          "-f", "f32le", "-"], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32).copy()
    loud = np.nonzero(np.abs(a) > .01)[0]
    return a[: loud[-1] + int(.06 * SR)] if len(loud) else a


def split_lines(a, texts):
    """Potong satu rekaman berisi banyak dialog (dipisah jeda) menjadi satu potongan per baris.
    Jeda dipilih yang panjang DAN membuat durasi tiap potongan sebanding dengan panjang teksnya."""
    import numpy as np
    n, hop = len(texts), int(.02 * SR)
    rms = np.sqrt(np.array([np.mean(a[i:i + hop] ** 2) for i in range(0, len(a) - hop, hop)]) + 1e-12)
    speech = rms > max(.006, .05 * np.percentile(rms, 95))
    idx = np.nonzero(speech)[0]
    if not len(idx):
        raise ValueError("file suara kosong")
    first, last = idx[0], idx[-1] + 1
    gaps, i = [], first
    while i < last:
        if not speech[i]:
            j = i
            while not speech[j]:
                j += 1
            if (j - i) * .02 >= .18:
                gaps.append((i, j))
            i = j
        else:
            i += 1
    if len(gaps) < n - 1:
        raise ValueError(f"cuma ketemu {len(gaps)} jeda, padahal butuh {n - 1}. Beri <long pause> di antara tiap baris")
    talk = np.concatenate([[0], np.cumsum(speech)])
    weight = np.array([len(t) + 6 for t in texts], float)
    expect = weight / weight.sum() * (talk[last] - talk[first])
    starts = [first] + [g[1] for g in gaps]
    ends = [g[0] for g in gaps] + [last]
    bonus = [0] + [1.6 * min((g[1] - g[0]) * .02, 2.5) for g in gaps]

    def cost(k, frm, to):  # baris ke-k memakai potongan dari batas frm sampai batas to
        return ((talk[ends[to]] - talk[starts[frm]] - expect[k]) / (expect[k] + 25)) ** 2

    m = len(gaps)
    best = {0: (0.0, [])}
    for k in range(n - 1):
        nxt = {}
        for frm, (c, path) in best.items():
            for g in range(frm, m - (n - 2 - k)):
                v = c + cost(k, frm, g) - bonus[g + 1]
                if g + 1 not in nxt or v < nxt[g + 1][0]:
                    nxt[g + 1] = (v, path + [g])
        best = nxt
    _, cuts = min(((c + cost(n - 1, frm, m), path) for frm, (c, path) in best.items()), key=lambda x: x[0])
    frm, parts, odd = 0, [], []
    for k, g in enumerate(cuts + [m]):
        lo, hi = starts[frm], ends[g]
        ratio = (talk[hi] - talk[lo]) / max(1, expect[k])
        if not .45 <= ratio <= 2.2:
            odd.append(k + 1)
        parts.append(a[max(0, lo - 2) * hop: (hi + 4) * hop].copy())
        frm = g + 1
    return parts, odd


def slug(text):
    return re.sub(r"[^a-z0-9]+", "", text.lower())


def tts_text(say):
    """Huruf kapital semua bisa dieja huruf per huruf oleh TTS, jadi dikecilkan."""
    t = re.sub(r"\b[A-Z]{2,}\b", lambda m: m.group(0).lower(), say)
    return re.sub(r"(^|[.!?]\s+)([a-z])", lambda m: m.group(1) + m.group(2).upper(), t)


def load_character_files(ep, folder):
    """Cari darto.wav / darto_1.wav, darto_2.wav dst. Kembalikan {nomor_baris: audio}."""
    import numpy as np
    if not folder:
        return {}
    files = [f for f in Path(folder).iterdir() if f.suffix.lower() in (".wav", ".mp3", ".m4a", ".ogg")]
    out, by_who = {}, {}
    for n, b in spoken_lines(ep):
        by_who.setdefault(b["who"], []).append((n, b["say"]))
    for who, rows in by_who.items():
        info = ep["pov"] if who == "kamu" else ep["pemain"][who]
        names = {slug(who), slug(info.get("nama", who))}
        mine = sorted((f for f in files if slug(re.sub(r"[_ -]\d+$", "", f.stem)) in names),
                      key=lambda f: [int(x) for x in re.findall(r"\d+$", f.stem)] or [0])
        if not mine:
            continue
        silence = np.zeros(int(1.5 * SR), np.float32)
        a = np.concatenate([x for f in mine for x in (read_wav(f), silence)])
        a *= .9 / max(1e-4, float(np.abs(a).max()))
        try:
            parts, odd = split_lines(a, [t for _, t in rows])
        except ValueError as e:
            sys.exit(f"Suara {info.get('nama', who)} ({', '.join(f.name for f in mine)}): {e}.")
        if odd:
            print(f"  ! {info.get('nama', who)}: potongan ke-{odd} durasinya janggal. Cek urutan dan jeda antar baris.", file=sys.stderr)
        for (n, _), part in zip(rows, parts):
            out[n] = part
        print(f"    {info.get('nama', who)}: {', '.join(f.name for f in mine)} -> {len(parts)} baris")
    return out


def script_per_character(ep):
    by_who = {}
    for n, b in spoken_lines(ep):
        by_who.setdefault(b["who"], []).append(tts_text(b["say"]))
    head = ["NASKAH SUARA PER TOKOH (Google AI Studio > Generate speech, mode satu pembicara)",
            "Tiap tokoh: pilih suara, isi gaya di kolom style (jangan ditempel di teks), tempel teks, unduh, beri nama file.", ""]
    for who, rows in by_who.items():
        info = ep["pov"] if who == "kamu" else ep["pemain"][who]
        v = info.get("suara", {})
        name = info.get("nama", who)
        head += [f"===== {name} ({len(rows)} baris) =====",
                 f"Simpan sebagai : {slug(name if who == 'kamu' else who)}.wav",
                 f"Saran suara    : {v.get('ai_studio', 'pilih sendiri')}",
                 f"Style          : {v.get('gaya', 'tense, urgent, natural Indonesian')}",
                 "Teks:", "\n<long pause>\n".join(rows), ""]
    return "\n".join(head)


class Voices:
    def __init__(self, work, user_dir, voice_dir, use_tts):
        self.work, self.user, self.piper, self.kind = work, Path(user_dir) if user_dir else None, None, "tanpa suara"
        self.cut = {}  # baris yang dipotong dari rekaman per tokoh
        if not use_tts:
            return
        model = Path(voice_dir) / f"{VOICE_MODEL}.onnx"
        try:
            import warnings
            warnings.filterwarnings("ignore", category=DeprecationWarning)
            from piper import PiperVoice
            if not model.exists():
                model.parent.mkdir(parents=True, exist_ok=True)
                subprocess.run([sys.executable, "-m", "piper.download_voices", VOICE_MODEL, "--data-dir", str(model.parent)],
                               check=True, capture_output=True, timeout=300)
            self.piper, self.kind = PiperVoice.load(str(model)), "Piper Indonesia"
        except Exception as e:
            exe = shutil.which("espeak-ng")
            self.kind = "espeak (robot)" if exe else "tanpa suara"
            print(f"  ! Suara Piper tidak bisa dipakai ({type(e).__name__}). Cadangan: {self.kind}", file=sys.stderr)

    def get(self, n, beat, cast, pov):
        for ext in ("wav", "mp3", "m4a", "ogg"):
            for name in (f"{n:02d}", str(n)):
                if self.user and (self.user / f"{name}.{ext}").exists():
                    return read_wav(self.user / f"{name}.{ext}")
        if n in self.cut:
            return self.cut[n]
        v = (pov if beat["who"] == "kamu" else cast[beat["who"]]).get("suara", {})
        emo = beat.get("emosi", "biasa")
        pitch = v.get("nada", 1.0) * {"teriak": 1.07, "panik": 1.04, "takut": 1.02}.get(emo, 1.0)
        speed = v.get("kecepatan", 1.0) * {"teriak": 1.14, "panik": 1.12, "takut": .95, "bisik": .92}.get(emo, 1.0)
        raw = self.work / f"raw{n:02d}.wav"
        text = beat["say"].replace("!!", "!").replace("...", ", ")
        if text.isupper():
            text = text.capitalize()
        if self.piper:
            with wave.open(str(raw), "wb") as f:
                self.piper.synthesize_wav(text, f)
        elif self.kind.startswith("espeak"):
            subprocess.run(["espeak-ng", "-v", "id", "-s", "165", "-w", str(raw), text], check=True)
        else:
            return None
        a = read_wav(raw, rate=pitch, tempo=speed)
        import numpy as np
        a *= .9 / max(1e-4, float(np.abs(a).max()))
        return a * {"bisik": .5, "biasa": .85, "takut": .8}.get(emo, 1.0)


def timeline(ep, voices):
    import numpy as np
    lines = {id(b): n for n, b in spoken_lines(ep) if any(b is x for s in ep["adegan"] for x in s["beat"])}
    scenes, tips, audio, t = [], [], [], 0.0
    for sc in ep["adegan"]:
        s = {k: v for k, v in sc.items() if k != "beat"}
        s["t0"], s["beats"] = t, []
        for b in sc["beat"]:
            a = voices.get(lines[id(b)], b, ep["pemain"], ep["pov"]) if b.get("say") else None
            talk = len(a) / SR if a is not None else len(b.get("say", "")) / 13
            dur = max(talk + b.get("jeda", .28), b.get("lama", .9))
            mouth = []
            if b.get("say"):
                for i in range(int(talk * ENV_FPS) + 1):
                    if a is None:
                        mouth.append(.35 + .35 * (i % 4 < 2))
                    else:
                        seg = a[int(i * SR / ENV_FPS): int((i + 1) * SR / ENV_FPS)]
                        mouth.append(round(min(1.0, float(np.sqrt((seg ** 2).mean())) * 4.5), 3) if len(seg) else 0)
            if a is not None:
                audio.append((t + .04, a))
            s["beats"].append({**b, "t0": t, "t1": t + dur, "mouth": mouth})
            if b.get("tips"):
                tips.append({"t0": t, "t1": t + max(3.6, dur), "text": b["tips"]})
            t += dur
        scenes.append(s)
    ch = ep["pilihan"]
    choice = {"t0": t, "question": ch.get("tanya", "Kamu pilih yang mana?"), "A": ch["A"], "B": ch["B"]}
    all_lines = list(spoken_lines(ep))
    extra = 0.0
    if ch.get("suara_tanya", "x"):
        n, b = all_lines[-1]
        a = voices.get(n, b, ep["pemain"], ep["pov"])
        if a is not None:
            audio.append((t + .3, a))
            extra = len(a) / SR
    total = t + max(5.0, extra + 2.6)
    return scenes, tips, choice, audio, total


def mix(scenes, choice, audio, total, out):
    """Suara pemain + efek + musik tegang, semuanya disintesis (tanpa file luar)."""
    import numpy as np
    rng = np.random.default_rng(7)
    N = int(total * SR) + SR
    fx, vox = np.zeros(N, np.float32), np.zeros(N, np.float32)
    tt = lambda d: np.arange(int(d * SR)) / SR
    def lp(x, k):
        k = max(1, int(k))
        c = np.cumsum(np.concatenate([np.zeros(k), x]))
        return ((c[k:] - c[:-k]) / k).astype(np.float32)
    def noise(d):
        return rng.uniform(-1, 1, int(d * SR)).astype(np.float32)
    def put(buf, at, s, g=1.0):
        i = int(at * SR)
        j = min(N, i + len(s))
        if j > i:
            buf[i:j] += (s[: j - i] * g).astype(np.float32)
    def thump():
        x = tt(.3)
        return np.sin(2 * np.pi * (95 - 120 * x) * x) * np.exp(-x * 16) + lp(noise(.3), 30) * np.exp(-x * 28) * 2
    def growl(f):
        x = tt(1.3)
        ph = 2 * np.pi * np.cumsum(f * (1 + .18 * np.sin(2 * np.pi * 5.3 * x) + .1 * lp(noise(1.3), 900) * 12)) / SR
        saw = ((ph / (2 * np.pi)) % 1) * 2 - 1
        return lp(saw, 22) * np.sin(np.pi * x / 1.3) * (.75 + .25 * np.sin(2 * np.pi * 27 * x))
    def make(e, d):
        if e == "gedor":
            s = np.zeros(int(1.2 * SR), np.float32)
            for n in range(3):
                h = thump(); i = int(n * .38 * SR); s[i:i + len(h)] += h
            return s, .75
        if e in ("jebol", "ledakan"):
            x = tt(1.4)
            return lp(noise(1.4), 8 if e == "jebol" else 60) * np.exp(-x * 4) * (1.6 if e == "jebol" else 5) + np.sin(2 * np.pi * 55 * x) * np.exp(-x * 5), .8
        if e == "kaca":
            x = tt(.9)
            s = (noise(.9) - lp(noise(.9), 6)) * np.exp(-x * 9)
            for f in (2300, 3400, 4700, 6100):
                s += .3 * np.sin(2 * np.pi * f * x) * np.exp(-x * (6 + f / 900))
            return s, .35
        if e == "langkah":
            s = np.zeros(int(max(d, 1.2) * SR), np.float32)
            for n in range(int(max(d, 1.2) / .27)):
                h = lp(noise(.09), 20) * np.exp(-tt(.09) * 45) * 3
                i = int(n * .27 * SR); s[i:i + len(h)] += h[: len(s) - i]
            return s, .4
        if e == "geram":
            return growl(72) + np.pad(growl(96), (int(.25 * SR), 0))[: int(1.3 * SR)], .6
        if e == "sirine":
            x = tt(3.2)
            f = 650 + 260 * np.sin(2 * np.pi * .55 * x)
            return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, x * 3) * np.minimum(1, (3.2 - x) * 2), .16
        if e == "helikopter":
            x = tt(max(d, 3))
            return lp(noise(len(x) / SR), 90)[: len(x)] * (np.maximum(0, np.sin(2 * np.pi * 11 * x)) ** 3) * np.minimum(1, x) * 7, .45
        if e == "mesin":
            x = tt(max(d, 2.5))
            return lp(((x * 58) % 1) * 2 - 1 + ((x * 87) % 1) - .5, 60) * np.minimum(1, x * 4) * np.minimum(1, (x[-1] - x) * 3), .4
        if e in ("gemuruh", "air"):
            x = tt(max(d, 2.5))
            s = lp(noise(len(x) / SR), 220 if e == "gemuruh" else 25)[: len(x)] * np.sin(np.pi * x / x[-1])
            return s, 3.2 if e == "gemuruh" else .9
        if e == "api":
            x = tt(max(d, 2.5))
            n = noise(len(x) / SR)[: len(x)]
            return lp(n, 40) * 1.5 + n * (rng.random(len(x)) > .9985) * 4, .4
        if e == "detak":
            s = np.zeros(int(2.4 * SR), np.float32)
            for n in (0, .25, .9, 1.15, 1.8, 2.05):
                h = np.sin(2 * np.pi * 55 * tt(.16)) * np.exp(-tt(.16) * 22)
                i = int(n * SR); s[i:i + len(h)] += h
            return s, .7
        return np.zeros(1), 0
    for sc in scenes:
        for b in sc["beats"]:
            for e in b.get("efek", []):
                s, g = make(e, b["t1"] - b["t0"])
                put(fx, b["t0"], s, g)
            if b.get("gerak") or b.get("kamera"):
                s, g = make("langkah", min(1.4, b["t1"] - b["t0"]))
                put(fx, b["t0"], s, g * .6)
            if b.get("tips"):
                x = tt(.35)
                put(fx, b["t0"], np.sin(2 * np.pi * 880 * x) * np.exp(-x * 14) + np.sin(2 * np.pi * 1320 * x) * np.exp(-x * 18), .16)
    # musik latar: dengung rendah + denyut yang makin cepat menjelang pilihan
    x = np.arange(N) / SR
    music = (np.sin(2 * np.pi * 55 * x) + .7 * np.sin(2 * np.pi * 58.3 * x) + .25 * np.sin(2 * np.pi * 110.5 * x)).astype(np.float32)
    music *= (.045 * (1 + .4 * np.sin(2 * np.pi * .12 * x))).astype(np.float32)
    t = 0.0
    while t < choice["t0"]:
        h = np.sin(2 * np.pi * 62 * tt(.2)) * np.exp(-tt(.2) * 20)
        put(music, t, h, .16)
        t += .75 - .33 * min(1, t / max(1, choice["t0"]))
    for k, f in enumerate((220, 233, 330)):
        y = tt(3.0)
        put(fx, choice["t0"], np.sin(2 * np.pi * f * y) * np.exp(-y * 1.3), .12)
    for d in (.35, .85):
        y = tt(.18)
        put(fx, choice["t0"] + d, np.sin(2 * np.pi * (500 + 1800 * y) * y) * np.exp(-y * 22), .35)
    for at, a in audio:
        put(vox, at, a)
    # kecilkan musik saat ada yang bicara
    env = lp(np.abs(vox), int(.25 * SR))[:N]
    music *= 1 - np.clip(env * 6, 0, .6)
    full = np.tanh((vox * .95 + fx * .6 + music) * 1.15)[: int(total * SR)]
    full[-int(.4 * SR):] *= np.linspace(1, 0, int(.4 * SR))
    with wave.open(str(out), "wb") as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR)
        f.writeframes((full * 30000).astype(np.int16).tobytes())


def open_page(p, data):
    args = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]
    browser = p.chromium.launch(args=args)
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.set_content("<!doctype html><meta charset=utf-8><body></body>")
    page.add_script_tag(path=str(ASSETS / "three.min.js"))
    page.add_script_tag(path=str(HERE / "engine.js"))
    page.evaluate("d => setup(d)", data)
    return browser, page, errors


def unique_object(pairs):
    """Tolak key JSON duplikat agar nilai tidak tertimpa diam-diam."""
    obj = {}
    for key, value in pairs:
        if key in obj:
            raise ValueError(f"kunci JSON duplikat: {key}")
        obj[key] = value
    return obj


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("episode")
    ap.add_argument("-o", "--out", default="episode.mp4")
    ap.add_argument("--suara", help="folder audio sendiri: per tokoh (darto.wav, ...) atau per baris (01.mp3, ...)")
    ap.add_argument("--voice-dir", default=os.path.expanduser("~/.cache/pov-bencana"))
    ap.add_argument("--tanpa-tts", action="store_true")
    ap.add_argument("--cek", action="store_true")
    ap.add_argument("--naskah")
    ap.add_argument("--storyboard")
    ap.add_argument("--fps", type=int, default=30)
    ap.add_argument("--cepat", action="store_true", help="draf 540x960 20fps")
    a = ap.parse_args()
    try:
        ep = json.loads(Path(a.episode).read_text(encoding="utf-8"), object_pairs_hook=unique_object)
    except json.JSONDecodeError as e:
        sys.exit(f"JSON tidak valid: baris {e.lineno}, kolom {e.colno}: {e.msg}")
    except ValueError as e:
        sys.exit(f"JSON tidak valid: {e}")
    errors = validate(ep)
    if errors:
        sys.exit("File cerita belum benar:\n  - " + "\n  - ".join(errors))
    if a.cek:
        print("File cerita OK"); return
    if a.naskah:
        Path(a.naskah).write_text(script_per_character(ep) + "\n", encoding="utf-8")
        print(f"Naskah suara per tokoh: {a.naskah}"); return
    if not shutil.which("ffmpeg"):
        sys.exit("ffmpeg belum terpasang")
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        sys.exit("Pasang dulu: pip install playwright && playwright install chromium")

    started = time.time()
    fps, width, height = (20, 540, 960) if a.cepat else (a.fps, 720, 1280)
    with tempfile.TemporaryDirectory() as tmp:
        work = Path(tmp)
        print("1/3 membuat suara...", flush=True)
        voices = Voices(work, a.suara, a.voice_dir, not (a.tanpa_tts or a.storyboard))
        voices.cut = load_character_files(ep, a.suara)
        need = [n for n, _ in spoken_lines(ep)]
        have = [n for n in need if n in voices.cut or (a.suara and any(Path(a.suara).glob(f"{n:02d}.*")))]
        if a.suara and len(have) < len(need):
            print(f"  ! {len(need) - len(have)} baris belum punya suara sendiri, diisi suara otomatis.", file=sys.stderr)
        scenes, tips, choice, audio, total = timeline(ep, voices)
        kind = "buatan sendiri" if a.suara and len(have) == len(need) else voices.kind
        print(f"    suara: {kind}, durasi video {total:.1f} detik")
        fonts = [{"weight": w, "b64": base64.b64encode((ASSETS / f"nunito-{w}.woff2").read_bytes()).decode()} for w in ("800", "900")]
        data = {
            "scenes": scenes, "tips": tips, "choice": choice, "cast": ep["pemain"], "pov": ep["pov"], "env_fps": ENV_FPS,
            "width": width, "height": height, "fonts": fonts,
            "header": {"place": ep["tempat"], "series": f"{ep['seri']} - Part {ep['episode']}", "tips": ep.get("judul_tips", "BERTAHAN HIDUP")},
        }
        for c, o in (("A", choice["A"]), ("B", choice["B"])):
            o.setdefault("label", c)
        with sync_playwright() as p:
            browser, page, page_errors = open_page(p, data)
            grab = lambda t: base64.b64decode(page.evaluate("t => frame(t)", t))
            if a.storyboard:
                from PIL import Image, ImageDraw
                times = [b["t0"] + min(1.4, (b["t1"] - b["t0"]) * .8) for s in scenes for b in s["beats"]] + [choice["t0"] + 2.5]
                cols = 5
                sheet = Image.new("RGB", (cols * 270, -(-len(times) // cols) * 480), "black")
                for i, t in enumerate(times):
                    im = Image.open(io.BytesIO(grab(t))).resize((270, 480))
                    ImageDraw.Draw(im).text((6, 6), f"beat {i + 1}", fill="yellow")
                    sheet.paste(im, ((i % cols) * 270, (i // cols) * 480))
                sheet.save(a.storyboard, quality=88)
                print(f"Storyboard: {a.storyboard} ({len(times)} beat)")
                browser.close()
                if page_errors:
                    sys.exit("Error di engine: " + page_errors[0])
                return
            print("2/3 menyiapkan efek suara...", flush=True)
            mix(scenes, choice, audio, total, work / "mix.wav")
            frames = int(total * fps)
            print(f"3/3 merender {frames} frame...", flush=True)
            enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(fps), "-i", "-",
                                    "-i", str(work / "mix.wav"), "-c:v", "libx264", "-preset", "veryfast", "-crf", "21",
                                    "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", a.out],
                                   stdin=subprocess.PIPE)
            for i in range(frames):
                enc.stdin.write(grab(i / fps))
                if i and i % (fps * 10) == 0:
                    print(f"    {i}/{frames}", flush=True)
            enc.stdin.close()
            browser.close()
            if enc.wait() or page_errors:
                sys.exit("Render gagal: " + (page_errors[0] if page_errors else "ffmpeg"))
    print(f"Selesai: {a.out} ({total:.1f} detik, dirender dalam {time.time() - started:.0f} detik)")


if __name__ == "__main__":
    main()
