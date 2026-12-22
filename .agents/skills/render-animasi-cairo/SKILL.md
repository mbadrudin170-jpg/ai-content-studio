---
name: render-animasi-cairo
description: Wajib digunakan saat menyusun, menyesuaikan, atau merender kode animasi video berbasis Python Cairo (PyCairo) sebagai template standar untuk semua topik di repositori ini.
---

# Render Animasi Cairo (Template Standar Semua Topik)

## Tujuan

Menyediakan standar kode rendering animasi video edukasi menggunakan Python dengan PyCairo dan NumPy, sehingga setiap topik di repositori dapat menggunakan template yang sama tanpa menimpa aturan produksi di `AGENTS.md`. Kode ini digunakan untuk menghasilkan frame visual yang disinkronkan dengan naskah voice, bukan untuk menyimpan media hasil render di repository.

Skill ini berlaku untuk seluruh topik video, tidak terbatas pada satu subjek tertentu.

## Peran AI

Bertindak sebagai engineer rendering dan pemelihara template, bukan hanya menyalin kode topik lama.

- Sesuaikan kode untuk topik baru tanpa merusak struktur template.
- Pastikan setiap adegan visual tidak menambahkan narasi atau dialog yang tidak ada di `naskah-voice.md`.
- Kutipan voice di arahan video harus identik persis dengan `naskah-voice.md`.
- Jangan menyimpan video, audio, gambar hasil render, atau media biner ke dalam repository.
- Jangan melakukan commit tanpa persetujuan eksplisit pengguna.

## Kapan wajib digunakan

Gunakan skill ini ketika:

- Membuat atau mengubah skrip rendering animasi untuk topik video baru.
- Menyesuaikan palet warna, adegan, durasi, atau transisi visual.
- Menggabungkan `naskah-voice.md` dengan arahan visual melalui kode rendering.
- Menghasilkan pratinjau adegan (`sheet.png`) atau rentang frame untuk video MP4.
- Memastikan sinkronisasi waktu adegan dengan durasi audio hasil generate.

## Dependensi dan environment

Pastikan tersedia sebelum menjalankan:

- Python 3
- PyCairo (`cairo`)
- NumPy (`numpy`)
- `ffmpeg` tersedia di PATH untuk enkode MP4

Repository hanya untuk materi teks dan dokumentasi produksi. Semua output render, keyframe, audio, dan media biner disimpan secara lokal di luar repository.

## Struktur template kode

Berikut adalah standar struktur file rendering yang harus diikuti:

### 1. Konstanta kanvas

```python
import cairo, math, random, sys, subprocess, numpy as np

W, H, FPS = 1920, 1080, 24
```

Ubah hanya jika brief topik menentukan resolusi atau frame rate yang berbeda. Jangan mengubah tanpa alasan.

### 2. Helper warna dan utilitas

```python
def hx(h):
    return tuple(int(h[i:i+2], 16) / 255 for i in (0, 2, 4))

PI = math.pi

def col(c, k, a=1):
    c.set_source_rgba(*k, a)

def ease(x):
    x = max(0, min(1, x))
    return x * x * (3 - 2 * x)

def frac(t, a, b):
    return ease((t - a) / (b - a))
```

`hx` mengonversi string heksadesimal ke tuple RGBA Cairo. `ease` memberikan interpolasi halus. `frac` menghasilkan nilai 0–1 dalam rentang waktu `[a, b]`.

### 3. Fungsi gambar dasar

Sediakan sekurang-kurangnya:

- `rect(c, x, y, w, h, k, r=0, a=1)` — persegi panjang, opsi sudut bundar.
- `circ(c, x, y, r, k, a=1)` — lingkaran terisi.
- `line(c, pts, k, w, a=1)` — garis poligon dengan lebar dan cap.
- `text(c, s, x, y, size, k=IN, a=1, font="Crimson Text", bold=True)` — teks berpusat horizontal di `x`.

Semua fungsi harus memanggil `col(c, k, a)` untuk menetapkan sumber warna sebelum menggambar.

### 4. Background tekstur

```python
def paper(base, seed):
    # Hasilkan tekstur kertas/linen dengan variasi halus
    ...
    return cairo.ImageSurface.create_for_data(...), array

BG = {k: paper(v, i) for i, (k, v) in enumerate(palette.items())}

def bg(c, k):
    c.set_source_surface(BG[k][0], 0, 0)
    c.paint()
```

Setiap topik dapat menentukan palet warna sendiri sebagai dictionary nama→heksadesimal.

### 5. Helper topik

Tambahkan fungsi spesifik topik (misalnya `cloth`, `person`, `hand`, `canting`, `brush`, `stamp`, `chip`, `title`, `table`) sesuai kebutuhan visual. Fungsi-fungsi ini tidak boleh menambahkan kata yang diucapkan; hanya visual.

### 6. Fungsi adegan

Setiap adegan didefinisikan sebagai fungsi dengan tanda tangan:

```python
def s_nama_adegan(c, t, d):
    ...
```

- `c`: Cairo context.
- `t`: waktu lokal adegan dalam detik (dimulai dari 0 di awal adegan).
- `d`: durasi total adegan dalam detik.

Gunakan `frac(t, a, b)` untuk animasi masuk/keluar elemen dalam adegan. Jangan gunakan waktu global secara langsung di dalam fungsi adegan.

### 7. Daftar adegan dan durasi total

```python
SC = [
    (0, s_pembuka),
    (15.0, s_adegan_kedua),
    (30.0, s_adegan_ketiga),
    # ...
]
TOTAL = 120.0
```

Setiap entri adalah tuple `(waktu_mulai, fungsi_adegan)`. `TOTAL` adalah durasi seluruh video dalam detik. Waktu mulai harus kumulatif dan tidak saling tumpang tindih.

### 8. Renderer frame utama

```python
def scene(c, i, T):
    a = SC[i][0]
    b = SC[i + 1][0] if i + 1 < len(SC) else TOTAL
    c.save()
    SC[i][1](c, max(0, T - a), b - a)
    c.restore()

def frame(c, T):
    i = max(k for k in range(len(SC)) if SC[k][0] <= T)
    # Transisi crossfade antara adegan (opsional, sesuai kebutuhan topik)
    scene(c, i, T)
```

Jika diperlukan transisi antar adegan, tambahkan klip dan crossfade di `frame` sebelum memanggil adegan berikutnya. Pastikan transisi tidak menambahkan narasi teks baru.

### 9. Inisialisasi surface dan CLI

```python
surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
c = cairo.Context(surf)

if sys.argv[1] == "sheet":
    # Hasilkan sheet.png berisi pratinjau semua adegan
    ...
else:
    f0, f1 = int(sys.argv[1]), int(sys.argv[2])
    output = sys.argv[3]
    p = subprocess.Popen(
        f"ffmpeg -v error -y -f rawvideo -pix_fmt bgra -s {W}x{H} -r {FPS} -i - "
        f"-c:v libx264 -preset veryfast -crf 21 -pix_fmt yuv420p {output}".split(),
        stdin=subprocess.PIPE
    )
    for f in range(f0, f1):
        frame(c, f / FPS)
        surf.flush()
        p.stdin.write(surf.get_data())
    p.stdin.close()
    p.wait()
```

Mode CLI:

- `python file.py sheet` → menghasilkan `sheet.png` (grid pratinjau adegan).
- `python file.py f0 f1 output.mp4` → merender frame `[f0, f1)` ke ffmpeg.

## Standar sinkronisasi visual–naskah

1. `naskah-voice.md` adalah sumber kebenaran semua kata yang diucapkan.
2. Kutipan narasi di arahan visual dan kode rendering harus identik persis dengan `naskah-voice.md`.
3. Jangan menambahkan dialog atau narasi hanya di dalam kode visual.
4. Durasi adegan di `SC` adalah perkiraan; timing final harus disetel dari audio hasil generate.
5. Setiap paragraf naskah harus tercakup secara visual, tanpa narasi terlewat atau tambahan.

## Adaptasi untuk topik baru

1. Salin template ke file baru di direktori topik yang sesuai.
2. Ganti palet warna sesuai konsep topik.
3. Tulis fungsi adegan baru berdasarkan bagian-bagian `arahan-video.md`.
4. Isi `SC` dengan waktu mulai dan durasi yang berturut-turut.
5. Sesuaikan `TOTAL` berdasarkan jumlah durasi adegan.
6. Jalankan `python file.py sheet` untuk memeriksa pratinjau adegan.
7. Jika `naskah-voice.md` berubah, sinkronkan kutipan, durasi, dan adegan yang terdampak, lalu ulangi audit sinkronisasi.

## Aturan repositori (AGENTS.md)

- Gunakan Bahasa Indonesia untuk komunikasi dan materi produksi.
- Jangan menyimpan atau merender video, animasi, gambar hasil produksi, audio, atau media biner di repository.
- Jangan membuat folder `shorts/` di repository.
- Simpan semua hasil generate dan editing secara lokal di luar repository.
- Jangan mengubah `.kilo2/kilo2.json` tanpa instruksi eksplisit.
- Jangan melakukan commit tanpa persetujuan eksplisit pengguna. Pesan commit singkat dalam Bahasa Indonesia.
- Sebelum membuat atau mengubah file, baca `AGENTS.md` dan semua file di `.agents/rules/`.

## Alur kerja wajib

1. Baca `naskah-voice.md` final sebelum menulis kode adegan.
2. Susun `arahan-video.md` dan tandai `ARAHAN_FINAL` di catatan kerja di luar file voice.
3. Lakukan audit sinkronisasi (Tahap 3) antara naskah dan arahan visual sebelum generate.
4. Baru setelah audit berstatus `LULUS`, jalankan rendering untuk generate frame.
5. Jika naskah berubah setelah audit, batalkan status kelulusan dan perbarui hanya bagian yang terdampak.

## Jika kode gagal dibaca atau tidak lengkap

Jelaskan keterbatasan tersebut. Jangan mengaku telah memuat atau menerapkan skill yang belum dibaca atau tidak tersedia.