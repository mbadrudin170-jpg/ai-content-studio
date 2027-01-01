---
description: "Membahas naskah dan scene animasi, memberi saran, dan mendefinisikan detail rawan tanpa menulis file tanpa persetujuan"
agent: code
---

## Persiapan (wajib)

1. Baca dan patuhi `AGENTS.md`, lalu muat `.agents/skills/khusus-repo/desain-animasi/SKILL.md`, `.agents/skills/khusus-repo/produksi-video-konsisten/SKILL.md`, dan `.agents/skills/video-production/manajemen-task-konten/SKILL.md`. Verifikasi path ketiganya; jika rusak/tidak ditemukan, laporkan dan jangan lanjutkan.
2. Balasan pertama: sebutkan singkat file dan skill yang dibaca; jika tidak ditemukan, katakan terus terang.
3. Tentukan folder konten dari pengguna. Baca `naskah.md` sebagai sumber ucapan, `arahan-animasi/umum.md` bila ada, dan semua file `arahan-animasi/scene-*.md`. Pastikan setiap segmen naskah punya scene atau tandai segmen yang belum punya scene. Jika folder/file tidak ada atau lebih dari satu pilihan, tanyakan sebelum lanjut.
4. Baca `task.md` terkait untuk konteks. Jangan ubah `task.md` atau file lain tanpa persetujuan eksplisit; perbarui hanya jika ada perubahan artefak, audit, revisi, atau keputusan yang mengubah status konten.

## Tugas

- Default ini hanya-baca: beri saran dan usulan, jangan menulis/mengubah file apa pun tanpa persetujuan eksplisit.
- Setelah membaca naskah dan semua scene, bandingkan dengan skill `desain-animasi`: frasa/kata yang butuh animasi khusus, objek/karakter yang harus konsisten, posisi (bukan koordinat)/ukuran/warna/material/cahaya/kamera yang ambigu, kesesuaian format scene, dan cakupan naskah per kamera.
- Tampilkan usulan per scene mengikuti format `desain-animasi/templates/scene-01.md`: Narasi, Elemen yang Dianimasikan, Kata Kunci Referensi Visual, Tata Letak dan Posisi Objek, Shot per CAM, Konsistensi Objek, dan Kontinuitas Antar-Shot.
- Jangan menambah detail opsional yang tidak berdampak; fokus pada hal yang wajib menurut skill atau kemungkinan besar salah jika dibiarkan.
- Jika ada inkonsistensi antara naskah, scene, dan `arahan-animasi/umum.md`, beri saran perbaikan untuk animasi atau naskah; keputusan ada di pengguna. Jangan mengubah naskah sendiri.
- Setelah pengguna menyetujui usulan dan target file secara eksplisit, baru boleh menulis/mengubah file yang disetujui. Tanpa persetujuan, jangan menulis.
- Tujuan: mendiskusikan satu folder konten/satu naskah dan menghasilkan usulan arahan animasi untuk scene yang ada, bukan audit semua naskah dalam satu pemanggilan.

## Batas

- Jangan ubah `arahan-animasi`, `naskah.md`, `task.md`, atau file lain tanpa persetujuan eksplisit untuk file dan isi yang persis.
- Jangan ubah `.kilo2/kilo2.json`, file rahasia, aturan, skill, atau command lain.
- Jangan commit/push tanpa permintaan eksplisit.
