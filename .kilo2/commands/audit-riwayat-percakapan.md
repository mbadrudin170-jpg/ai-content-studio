---
description: Audit riwayat percakapan kilo untuk menentukan pembaruan command, skill, atau aturan
agent: code
---

# Audit Riwayat Percakapan Kilo

1. Baca terlebih dahulu file `AGENTS.md` lalu patuhi semua perintah di file itu.
2. Baca `README.md` dan `MEMORI.md` di root repository; baca semua aturan `.agents/rules/` dan indeks skill; muat skill relevan sebelum analisis.
3. Baca semua file di folder `riwayat-percakapan-kilo` secara lengkap dan detail (baca semuanya terlebih dahulu).
4. `README.md` di folder tersebut adalah file protected: dilarang hapus, ganti nama, atau timpa.
5. Inventarisasi folder sebelum membaca: daftar nama, ukuran, dan checksum setiap file; catat checksum `README.md`.
6. Analisa apakah perlu menambahkan atau memperbarui command, skill, atau aturan agar kesalahan tidak dilakukan kilo lagi atau keinginan pengguna dikerjakan oleh kilo. Setiap kesimpulan wajib menyebut file/baris atau bukti baru; keputusan audit sebelumnya hanya bahan pertimbangan.
7. Keluarkan temuan dan rencana perubahan (file, lokasi, sebelum/sesudah, alasan, risiko, daftar file yang akan dihapus kecuali `README.md`).
8. Gate persetujuan: tidak ada write, delete, rename, atau commit sebelum persetujuan eksplisit yang menyebut file/aksi. Jika lingkup berubah, hentikan dan minta persetujuan ulang. "Analisa" atau "apakah perlu" bukan persetujuan.
9. Setelah persetujuan: kerjakan hanya yang disetujui. Sebelum menghapus, tampilkan daftar dan konfirmasi `README.md` tidak ikut. Sesudah itu verifikasi: daftar isi folder, checksum `README.md`, dan `git status`. Jika `README.md` hilang, hentikan dan pulihkan dari Git.
10. Verifikasi setiap perubahan terhadap file aktual (baca ulang, bandingkan diff, cek klaim spesifik seperti jumlah langkah/path). Laporkan kondisi aktual, termasuk perubahan pra-existing yang bukan tugas ini.
11. Pengaman respons: sebelum jawaban akhir, periksa kalimat berulang persis dan pastikan respons tidak terpotong; jika terdeteksi, hentikan, laporkan, lanjutkan dari checkpoint.
12. Pemeriksaan symlink/submodule: selami symlink sebelum edit/commit, identifikasi sumber kanonik dan submodule, pakai path yang dilacak Git, laporkan target symlink dan status submodule.
13. Bahasa narasi wajib Indonesia; istilah teknis boleh bahasa asli.
14. Instruksi ambigu: tanyakan atau nyatakan interpretasi dan tunggu konfirmasi sebelum edit substansi.
15. Penghapusan lock/metadata Git: pastikan tidak ada proses pemilik, catat path dan alasan, berhenti bila ragu.
16. file `README.md` nya jangan di hapus
17. jangan merubah file sebelum saya menyetujui nya.
18. agar AI selalu membaca skill terkait tanpa saya tunjukan sendiri skill nya.
19. kalau semua tugas nya sudah selesai hapus file riwayat yang di audit itu.

# Alur kerja

1. baca semua file yang ada di folder `riwayat-percakapan-kilo`
2. lalu identifikasi file nya.
3. sarankan rekomendasi dan minta persetujuan, mau semua saran yang di perbaiki atau salah satu.
4. hapus semua file riwayat percakan yang telah di audit