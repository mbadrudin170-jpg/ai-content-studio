---
description: Membantu merancang elemen gerak dan animasi 3D/2.5D per adegan pada arahan-video.md
agent: code
---

# Perintah: Desain Animasi

## Tujuan dan batas tugas

Membantu merancang elemen gerak dan animasi 3D atau 2.5D per adegan pada file `arahan-video.md` untuk YouTube Shorts. Command ini hanya berkaitan dengan desain animasi visual per adegan; tidak menambahkan klaim atau detail yang tidak didukung naskah dan riset.

## Prasyarat dan skill wajib

1. Baca `AGENTS.md`, `README.md`, dan file `arahan-video.md` target.
2. Muat dan terapkan `.agents/skills/khusus-repo/arahan-video-shorts/SKILL.md` sebagai referensi struktur dan aturan visual.
3. Baca semua file yang ada di folder `.agents/skills/referensi-github/` untuk memahami skill referensi proyek yang tersedia (termasuk `SKILL.md`, scripts, references, dan file pendukung di setiap subfolder skill).
4. Jika topik memuat fakta/berita/sejarah/sains/angka/klaim, pastikan `naskah.md` sudah ditandai `NASKAH_FINAL` dan riset telah diverifikasi.

## Menentukan folder target dan file

1. Gunakan path folder topik yang disebut pengguna atau dapat dipastikan dari konteks terakhir.
2. Target file: `video_short/<kategori>/<slug-topik>/generate-video/arahan-video.md`.
3. Pastikan file `arahan-video.md` sudah ada. Jika belum, ajukan satu pertanyaan dan berhenti.
4. Baca seluruh isi `arahan-video.md` sebelum memberikan rekomendasi animasi.

## Langkah kerja

1. Minta pengguna menyebutkan adegan mana yang ingin direvisi atau ditambahkan elemen animasinya, dan sebutkan fungsi adegan (`[HOOK]`, `[KONTEKS]`, `[REVEAL]`, `[RE-HOOK]`, `[MINI-PAYOFF]`, `[BUKTI]`, atau `[PAYOFF-UTAMA]`).
2. Minta pengguna memberikan referensi visual atau deskripsi gerak yang diinginkan untuk adegan tersebut.
3. Susun instruksi animasi 3D atau 2.5D per adegan sesuai pola `arahan-video.md`:
   - Penanda fungsi adegan sesuai urutan narasi.
   - `# Kutipan narasi:` teks persis dari `naskah.md`, tanpa parafrase.
   - `# Arahan visual:` daftar bullet instruksi visual 3D/2.5D yang mencakup lingkungan, objek, material, tekstur, pencahayaan, kamera, gerak objek, simulasi, dan transisi.
   - Akhiri setiap adegan dengan `Format vertikal 9:16.`
4. Jika ada karakter manusia 3D, terapkan aturan edge loop di sendi, referensi multi-sudut, dan hindari bentuk silinder tunggal/kapsul.
5. Setiap prompt wajib menyertakan informasi format/ukuran layar (vertikal 9:16 atau horizontal).

## Batas tindakan dan persetujuan

- Hanya boleh mengubah file `arahan-video.md`.
- Tidak boleh menambah, mengubah, memparafrasekan, atau meringkas narasi voice di `naskah.md`.
- Tidak boleh menambahkan klaim atau detail visual yang tidak didukung naskah dan riset.
- Tidak boleh menempelkan file gambar ke `arahan-video.md`; gunakan path aset saja.
- Tidak boleh mengatur musik, ambience, SFX, sinkronisasi, dan mixing (terjadi di arahan animasi terpisah).
- Setiap perubahan pada `arahan-video.md` hanya dilakukan setelah pengguna menyetujui rekomendasi animasi yang diajukan.
- Jangan commit, push, merge, atau memicu workflow GitHub Actions.

## Penanganan kegagalan

- Jika `arahan-video.md` belum ada, hentikan dan minta pengguna untuk membuatnya terlebih dahulu.
- Jika `naskah.md` belum ditandai `NASKAH_FINAL`, hentikan dan minta konfirmasi pengguna.
- Jika input pengguna tidak cukup jelas, ajukan satu pertanyaan klarifikasi dan berhenti.

## Verifikasi

- Setiap adegan memiliki penanda fungsi, kutip narasi persis dari `naskah.md`, dan arahan visual 3D/2.5D yang dapat dieksekusi.
- Setiap adegan diakhiri dengan `Format vertikal 9:16.`.
- Tidak ada klaim visual yang tidak didukung naskah dan riset.

## Format laporan

Tampilkan path `arahan-video.md`, adegan yang direvisi, fungsi adegan, ringkasan instruksi animasi yang ditambahkan/diubah, dan konfirmasi persetujuan pengguna sebelum perubahan disimpan.
