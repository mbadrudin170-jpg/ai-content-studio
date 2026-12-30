# Kode Blender

## Sebelum menulis kode

- Cek versi: `blender --version`. Kode di `scripts/` diuji di Blender 5.3.1 (modul `bpy`); di versi lain, uji dulu.
- Cek GPU. Tanpa GPU, Cycles lambat: render satu frame, kalikan waktunya dengan jumlah frame, beri tahu pengguna sebelum render panjang.
- Ambil angka dari `parameter.md` dan kumpulkan di `config.py`.

## Susunan

- Pisahkan: config, materials, objek, lingkungan, efek, kamera, render.
- Koleksi dinamai sesuai isi. Satuan meter, scale objek di-apply.
- Hujan, partikel, noise, dan getaran kamera memakai seed tetap.
- Simulasi (cloth, rigid body, fluid) di-bake sebelum render.

## Memakai helper

```python
import sys
sys.path.append(".agents/skills/khusus-repo/desain-animasi/desain-animasi/scripts")
import realisme as r

r.setup_render(fps=30, res=(1080, 1920), samples=128)
mat = r.material("M_Meja", "kayu")
r.bevel(obj, lebar=0.003)
r.dunia(hdri="//aset/studio.hdr")           # tanpa hdri: langit fisik
cam = r.kamera("CAM_01", (0, -2, 1.2), (0, 0, 0.2), lensa=50, fstop=2.8)
r.getar(cam, 1, 90, amp=0.004, seed=7)      # hanya untuk gaya handheld
r.jatuh(bola, mulai=10, selesai=90, z0=1.5, lantai=0.05, pantul=0.5)
```

## Render

1. Draft: 25% resolusi, 32 samples.
2. Uji: resolusi penuh, frame hero dan 3 frame berurutan.
3. Final: urutan PNG 16-bit (atau EXR), baru digabung. Jangan langsung ke MP4; render yang terputus harus bisa dilanjutkan.

```bash
blender -b file.blend -o //render/frame_#### -F PNG -s 1 -e 300 -a
ffmpeg -framerate 30 -i render/frame_%04d.png -i narasi.wav -c:v libx264 -crf 18 -pix_fmt yuv420p -shortest hasil.mp4
```

## Audit

```bash
blender -b file.blend --python scripts/cek_realisme.py
```

Audit hanya menemukan kesalahan teknis umum. Lolos audit belum berarti realistis; gambar tetap harus dilihat.

## Laporan

Laporkan bagian arahan yang belum diwujudkan atau disederhanakan, dan bedakan yang sudah dirender dari yang belum.
