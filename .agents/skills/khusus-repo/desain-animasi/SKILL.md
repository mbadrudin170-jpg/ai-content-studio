---
name: desain-animasi
description: Gunakan saat menyusun, meninjau, atau merevisi arahan animasi 3D untuk kode Python Blender Cycles di Google Colab berdasarkan naskah voice-over YouTube Shorts atau video legacy, misalnya menambah scene, memperbaiki konsistensi karakter, atau meninjau timing. Skill ini memetakan naskah ke scene dan shot, menetapkan elemen yang dianimasikan, posisi tanpa koordinat, konsistensi objek/warna/material lintas scene, kata kunci referensi visual, serta timing dan resolusi final 720p. Wajib dibaca bersama naskah final dan berkas umum.md bila ada; keluaran berupa format scene yang siap dipakai untuk menghasilkan kode animasi, bukan kode render sendiri. Skill ini tidak menulis kode Python, tidak mengubah naskah tanpa persetujuan pengguna, dan tidak menghasilkan media biner.
metadata:
  scope: khusus-repo
  category: video-production
---

# Desain Animasi

## Pemicu penggunaan

- Membuat arahan animasi baru untuk scene atau segmen naskah.
- Meninjau atau merevisi arahan animasi yang sudah ada.
- Memeriksa konsistensi objek, posisi, kamera, timing, dan resolusi antar scene.
- Menentukan apa yang perlu dianimasikan untuk frasa atau kejadian tertentu di naskah.

## Tujuan

Memberi arahan visual yang lengkap, konsisten, dan dapat dipakai untuk menghasilkan kode Python Blender Cycles di Google Colab, tanpa menulis kode render sendiri dan tanpa menambah narasi di luar naskah.

## Sumber dan batas

- `naskah.md` final adalah sumber tunggal kata ucapan dan aksi yang diucapkan. Kutipan harus persis; jangan menambah narasi, fakta, tokoh, lokasi, atau elemen visual yang tidak ada di naskah.
- `arahan-animasi/umum.md` bila ada adalah sumber gaya, palet, karakter, tipografi, audio, dan kontinuitas global. Bila tidak ada, jangan mengasumsikan isinya; nyatakan bahwa konteks global belum tersedia.
- `task.md` hanya konteks progres, bukan sumber visual.
- `kode-animasi` untuk kode animasi; `render-blender-colab` untuk satu frame statis review; `generate-video` untuk orkestrasi media. Skill ini hanya menulis arahan.
- Animasi final wajib 3D dan resolusi 720p vertikal 9:16 (720×1280) untuk Shorts. Resolusi 360p hanya untuk pengecekan frame statis, bukan final.
- Tidak memakai koordinat; jelaskan posisi relatif, misalnya di bawah, atas, tengah, kiri, atau kanan.

## Format yang dipakai

- Setiap scene output ditulis di `arahan-animasi/scene-01.md` … `scene-NN.md`, mengikuti format panduan `templates/scene-01.md` (folder template hanya untuk panduan skill), ditambah blok `## Timing dan Durasi` dan `## Resolusi`.
- Satu file per segmen atau naskah. Jika satu segmen punya beberapa shot, gunakan `CAM_01`, `CAM_02`, dan seterusnya dalam satu scene. Jangan masukkan seluruh naskah ke satu kamera; pisah per kamera bila tiap naskah butuh shot berbeda.
- Setiap shot memuat kutipan naskah yang tepat dan aksi visual yang membayarkan kutipan itu. Contoh: naskah "kopi itu enak" → `CAM_01` menampilkan satu cangkir kopi; `CAM_02` menampilkan orang meminum kopi.
- Setiap segmen naskah final wajib punya arahan di folder `arahan-animasi`. Segmen tanpa scene harus ditandai eksplisit; jangan diisi dengan visual yang tidak ada di naskah.

## Langkah

1. Baca `naskah.md` final, semua `scene-*.md` yang ada, `umum.md` bila ada, dan `task.md` bila relevan.
2. Petakan setiap segmen naskah ke scene atau CAM; tandai segmen tanpa scene dan shot tanpa narasi.
3. Tentukan elemen, kata kunci referensi visual, posisi, fokus, jenis shot, gerakan kamera, dan aksi visual.
4. Isi konsistensi objek tentang warna, bentuk, dan material, lalu kontinuitas antar-shot dan antar-scene.
5. Tambahkan timing, durasi, dan resolusi final 720p. Dasar timing harus jelas: durasi suara final atau asumsi yang dicek.
6. Cek inkonsistensi. Jika visual masih bisa dibuat dan masalahnya aset, waktu, biaya, atau koneksi, perbaikan visual dulu. Jika visual tidak mampu memuat makna naskah, atau naskah mengandung kesalahan fakta, kontradiksi, atau makna yang berbeda, usulkan revisi naskah. Jangan mengubah naskah atau scene tanpa persetujuan pengguna; setiap usulan wajib memuat kutipan, lokasi scene/CAM, jenis masalah, opsi, dampak, dan file yang berubah. Keputusan isi ada di pengguna.
7. Verifikasi cakupan naskah, format, konsistensi, timing, resolusi, dan batas kode/render. Laporkan mana yang terbukti, diasumsikan, dan belum diuji.

## Revisi naskah dan animasi

- Naskah final boleh direvisi bila visual tidak mampu memuat maknanya, ada kesalahan fakta/kontradiksi, atau makna/alar berubah karena kekeliruan naskah. Bila visual masih feasible dan masalahnya aset, waktu, biaya, atau koneksi, perbaiki visual dulu.
- Setiap usulan wajib memuat kutipan naskah, lokasi scene/CAM, jenis masalah, opsi revisi visual/naskah, dampak, dan file yang berubah. Keputusan isi ada di pengguna.
- Bila naskah berubah: batalkan status audit lulus untuk segmen/CAM terdampak, perbarui arahan visual dan TTS bila teks ucapan berubah, perbarui peta/timing/task, lalu audit ulang. Status final hanya kembali setelah lolos.
- Jangan mengubah pesan utama, hook, payoff, atau klaim fakta tanpa alasan dan persetujuan.

## Yang tidak dilakukan

- Tidak menulis kode Python atau Blender, membuat script render, atau menghasilkan media biner.
- Tidak mengubah `naskah.md`, `umum.md`, atau scene produksi tanpa persetujuan eksplisit.
- Tidak mengubah naskah final hanya karena visual kurang nyaman atau lebih murah; revisi naskah hanya lewat pemicu di atas dan persetujuan pengguna.
- Tidak menambah elemen visual, tokoh, lokasi, angka, atau aksi yang tidak ada di naskah.
- Tidak memakai koordinat atau mengklaim 360p sebagai resolusi final.
- Tidak meniru prompt pencarian gambar sebagai instruksi Blender; kata kunci hanya rujukan gaya dan referensi visual.

## Aturan wajib

- [ ] `naskah.md` final dan `umum.md` bila ada sudah dibaca.
- [ ] Setiap segmen naskah punya scene atau CAM, atau ditandai belum punya.
- [ ] Kutipan naskah persis dan seluruh naskah per kamera terpetakan.
- [ ] Objek konsisten dalam warna, bentuk, dan material.
- [ ] Posisi relatif, tanpa koordinat.
- [ ] Kata kunci referensi visual adalah rujukan gaya, bukan prompt image search.
- [ ] Timing, durasi, dan resolusi final 720p ada, dengan dasar timing jelas.
- [ ] Inkonsistensi dilaporkan dengan saran; keputusan ada di pengguna.
- [ ] Tidak ada perubahan naskah atau file tanpa persetujuan.
- [ ] Revisi naskah final hanya lewat pemicu dan persetujuan pengguna; catatan memuat kutipan, lokasi, opsi, dampak, dan audit.
- [ ] Tidak ada kode render, media biner, atau perubahan di luar ruang lingkup.

## Verifikasi akhir

- [ ] Cakupan naskah lengkap: tidak ada segmen tanpa penanganan.
- [ ] Format scene sesuai panduan template, termasuk timing dan resolusi.
- [ ] Bila naskah direvisi, audit ulang segmen/CAM terdampak; status final hanya kembali setelah lolos.
- [ ] Konsistensi lintas scene dapat diaudit dari deskripsi objek.
- [ ] Dasar timing dan resolusi final disebut.
- [ ] Batas kode dan render ditegaskan.
- [ ] Hasil dilaporkan sebagai terbukti, diasumsikan, atau belum diuji.