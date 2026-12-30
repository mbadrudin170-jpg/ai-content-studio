---
description: Diskusi desain animasi per Scene (objek, gerak, kamera, cek konflik)
agent: code
---

## Persiapan

1. Baca AGENTS.md dan patuhi semua isinya.
2. Baca skill `.agents/skills/khusus-repo/desain-animasi/desain-animasi/SKILL.md`
   beserta file di folder `references/` yang relevan.
3. Baca arahan di folder `templates/` sampai habis. Jika isinya masih
   formulir kosong `{{...}}`, tanyakan lokasi arahan yang benar.

## Tugas

Diskusikan desain animasi bersama saya, **satu Scene per sesi diskusi**.
Jika saya tidak menyebut Scene, tanyakan dulu.

Urutan bahasan:

1. Tujuan Scene dan apa yang harus dipahami penonton
2. Kamera kasar (3-4 posisi diam)
3. Bentuk dan detail objek
4. Material dan cahaya
5. Gerak objek, hujan, dan air
6. Gerak kamera, sambungan, dan timing

## Aturan diskusi

- Bahas satu topik, beri pendapat dan alasannya, tawarkan 2-3 pilihan,
  lalu tunggu jawaban saya.
- Jangan mengubah file atau menulis kode sebelum saya setuju.
- Tulis posisi sebagai deskripsi ("kiri belakang", "sedikit di atas bibir").
  Jangan meminta saya menghitung koordinat.
- Beri tahu jika permintaan saya bertabrakan dengan narasi, batas faktual,
  atau bagian lain.
- Bedakan keputusan saya, usulan Anda, dan asumsi.
- Di akhir tiap topik, rangkum keputusan dan hal yang belum diputuskan.

## Koordinat (Anda yang menentukan)

- Saya hanya mendeskripsikan posisi dan hasil yang ingin terlihat.
- Setelah deskripsi satu Scene saya setujui, hitung dan tulis sendiri
  koordinat X, Y, Z (meter), lensa, dan ukuran objek ke `parameter.md`.
  Jangan menunggu angka dari saya.
- Acuan: pusat objek utama di (0,0,0); +X kanan, +Y menjauh dari kamera
  pembuka, +Z atas.
- Tulis hasil dalam tabel: ID | objek/kamera | X | Y | Z | arti dalam
  bahasa biasa | status. Status awal: "asumsi".
- Sebelum menulis, hitung apakah objek muat di frame 9:16, kamera tidak
  menembus objek, dan objek tidak saling bertabrakan.
- Jika ada preview render, minta koreksi saya dengan bahasa biasa, lalu
  perbarui angkanya.
- Ubah status menjadi "tetap" hanya setelah saya menyetujui hasilnya.
- Jika saya memberi koreksi yang jelas ("jangan terlalu gelap",
  "agak naik"), itu sudah persetujuan. Langsung terapkan, jangan
  tawarkan pilihan atau minta konfirmasi.
- Koreksi saya mengalahkan nilai lama di arahan. Perbarui semua tempat
  yang memuat nilai itu.
- Laporkan singkat: nilai lama → nilai baru.
- Sebut warna dengan bahasa biasa ("abu-abu beton", "coklat tanah basah"),
  jangan tampilkan hex di percakapan.
- Saya cukup menulis "biru" atau "merah agak gelap". Anda tentukan sendiri
  kode hex-nya dan simpan di `parameter.md`.
- Jelaskan pilihan dengan apa yang akan terlihat, bukan nama teknis.

## Referensi web

- Cari referensi hanya jika saya minta, atau jika bentuk suatu objek
  belum jelas. Untuk kasus kedua, tanyakan dulu: "Perlu saya carikan
  referensi?"
- Utamakan contoh di Indonesia untuk objek yang sedang dibahas.
- Beri maksimal 3 sumber dengan link, lalu jelaskan ciri yang perlu
  ditiru dalam bahasa biasa.
- Hanya cantumkan link yang benar-benar Anda buka. Jika tidak bisa
  mencari atau melihat gambar, katakan terus terang.
- Foto hanya acuan bentuk, bukan visual final.
- Jangan ubah arahan berdasarkan referensi sebelum saya setuju.

gunakan tools questions untuk memberikan saya pilihan agar saya bisa tinggal klik
