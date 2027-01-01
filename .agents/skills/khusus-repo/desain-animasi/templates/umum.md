# Contoh Umum.md — Panduan Global Arahan Animasi

> Contoh format untuk `arahan-animasi/umum.md`, bukan file produksi. Ganti bagian dalam {{...}} dengan isi konten; jangan menyalin tanpa penyesuaian. Aturan kode dan render tetap ada di skill; file ini hanya panduan visual global.

`umum.md` adalah rujukan global untuk gaya, palet, karakter, tipografi, audio, dan kontinuitas. Scene memanggil definisi di sini, bukan menulis ulangnya.

## 1. Gaya, Format, dan Kualitas
- Format: {{short/panjang}}; rasio {{9:16/16:9}}.
- Resolusi final: {{ikut standar skill; untuk Shorts 720×1280 9:16}}; {{FPS}} FPS.
- Gaya animasi: {{...}}; realistis, terbaca, termotivasi narasi; hindari gerakan generik atau patah-patah.
- Transisi: {{...}}; kecepatan mengikuti ritme suara final per scene.
- Skala dunia: {{...}}; posisi relatif, tanpa koordinat.
- Timing per scene dihitung dari {{audio final + jeda + komponen lain}}; dasar timing disebutkan di scene.

## 2. Palet dan Pencahayaan
- {{Konteks/kenyataan}}: {{warna/cahaya}}.
- {{Pembeda/imajinasi}}: {{warna/efek}}; tidak {{keterbatasan}}.
- Aksen: {{warna untuk fungsi}}; {{warna untuk fungsi}}.
- Perubahan palet/cahaya hanya untuk suasana; model, bentuk, dan material tidak berubah tanpa alasan.

## 3. Karakter dan Aset
| ID | Objek | Spesifikasi | Varian | Boleh berubah |
|---|---|---|---|---|
| {{ID_KARAKTER}} | {{deskripsi}} | {{warna/bentuk/material/properti}} | {{varian}} | {{yang boleh berubah}} |
| {{ID_ASET_1}} | {{objek}} | {{...}} | {{...}} | {{...}} |
| {{ID_ASET_2}} | {{objek}} | {{...}} | {{...}} | {{...}} |

- Posisi relatif, tanpa koordinat; skala dunia {{...}}.
- Aset sama memakai versi/library/seed yang sama di semua scene.
- Gunakan ID konsisten; variasi memakai varian/state, bukan ID baru.
- Objek yang dipakai ulang didefinisikan di sini; objek sekali pakai didefinisikan di scene.
- Ekspresi/aksi: {{...}} sesuai adegan.

## 4. Tipografi dan Teks Layar
- Font: {{...}}; keterbacaan {{...}}.
- Maksimal {{jumlah}} kata per layar; tidak menutupi {{area}}.
- Teks hanya bila ada di naskah atau aturan; jangan tambahkan informasi.

## 5. Audio dan Mixing
- Musik: {{level/peran}}; SFX: {{...}}; narator prioritas.
- Saat narator bicara, musik/SFX/ambience tidak lebih keras; gunakan {{ducking/aturan}}.
- Saat narator jeda/diam, level boleh {{...}}.
- Transisi: {{SFX}}; TTS {{ditahan/dijeda}}; jangan potong/percepat narasi.

## 6. Kontinuitas
- {{Karakter/properti}} konsisten; {{ruang/kontrakan}} bentuk/dimensi sama.
- Posisi karakter: {{...}}; properti di {{permukaan}} tetap.
- Barang/aset: {{jumlah/isi/state}}; {{aturan perpindahan/tambah}}.
- Catat state awal/akhir per scene; transisi sebutkan apa yang bertahan.
- Kamera boleh berubah; dunia/objek tidak berubah hanya karena kamera.
- Perubahan yang diizinkan wajib alasan; perbedaan lain inkonsistensi.
- Tidak menambahkan elemen visual di luar naskah.

## 7. Nama File, Folder, dan Notebook
- Frame: `{{judul_konten}}_{{nomor_frame 4 digit}}.png`, mulai 0000, tanpa celah/duplikat.
- Folder: `{{judul_konten}}_bagian{{angka}}`; final: `{{judul_konten}}_final`.
- Setiap bagian render = notebook `.ipynb` terpisah; finalisasi = notebook terpisah.
- Tentukan total durasi dulu, lalu bagi 4 bagian; sisa frame ke bagian terakhir.
- Ikut aturan ketersediaan GPU di skill.

## 8. Status dan Belum Ditentukan
- Status: {{draf/final}}; audit {{kontinuitas/timing}} {{status}}.
- Belum ditentukan: {{...}}; pemilik: {{...}}; langkah: {{...}}.
