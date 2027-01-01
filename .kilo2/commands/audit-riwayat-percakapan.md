---
description: Audit riwayat percakapan kilo untuk menentukan pembaruan command, skill, atau aturan
agent: code
---

# Audit Riwayat Percakapan Kilo

1. Baca `AGENTS.md` lalu patuhi semua perintahnya.
2. Baca `README.md` dan `MEMORI.md` root; baca semua aturan `.agents/rules/` dan indeks skill; muat skill relevan sebelum analisis.
3. Baca semua file di folder `riwayat-percakapan-kilo` secara lengkap sebelum analisis.
4. `README.md` di folder tersebut protected: dilarang hapus, ganti nama, atau timpa.
5. Inventarisasi folder sebelum membaca: nama, ukuran, checksum tiap file; catat checksum `README.md`.
6. Analisa apakah perlu menambah/memperbarui command, skill, atau aturan agar kesalahan tidak terulang atau keinginan pengguna dikerjakan Kilo. Setiap kesimpulan wajib menyebut file/baris atau bukti baru; keputusan audit sebelumnya hanya bahan pertimbangan.
7. Keluarkan temuan dan rencana perubahan (file, lokasi, sebelum/sesudah, alasan, risiko, daftar file yang akan dihapus kecuali `README.md`).
8. Gate persetujuan: tidak ada write, delete, rename, atau commit sebelum persetujuan eksplisit yang menyebut file/aksi. Jika lingkup berubah, hentikan dan minta persetujuan ulang. "Analisa" atau "apakah perlu" bukan persetujuan.
9. Setelah persetujuan: kerjakan hanya yang disetujui. Sebelum menghapus, tampilkan daftar dan konfirmasi `README.md` tidak ikut. Setelah itu verifikasi: daftar isi folder, checksum `README.md`, dan `git status`. Jika `README.md` hilang, hentikan dan pulihkan dari Git.
10. Verifikasi setiap perubahan terhadap file aktual (baca ulang, bandingkan diff, cek klaim spesifik seperti jumlah langkah/path). Laporkan kondisi aktual, termasuk perubahan pra-existing yang bukan tugas ini.
11. Pengaman respons: sebelum jawaban akhir, periksa kalimat berulang persis dan pastikan respons tidak terpotong; jika terdeteksi, hentikan, laporkan, lanjutkan dari checkpoint.
12. Pemeriksaan symlink/submodule: selami symlink sebelum edit/commit, identifikasi sumber kanonik dan submodule, pakai path yang dilacak Git, laporkan target symlink dan status submodule.
13. Bahasa narasi wajib Indonesia; istilah teknis boleh bahasa asli.
14. Instruksi ambigu: tanyakan atau nyatakan interpretasi dan tunggu konfirmasi sebelum edit substansi.
15. Penghapusan lock/metadata Git: pastikan tidak ada proses pemilik, catat path dan alasan, berhenti bila ragu.
16. AI wajib membaca skill terkait tanpa diminta pengguna.
17. Setelah semua tugas selesai dan persetujuan eksplisit yang menyebut daftar file dan aksi, tampilkan daftar penghapusan dan konfirmasi `README.md` tidak ikut, lalu hapus file riwayat yang telah dibaca lengkap dan tidak berubah.

# Alur kerja

1. Baca semua file di folder `riwayat-percakapan-kilo`.
2. Identifikasi file-nya.
3. Sarankan rekomendasi dan minta persetujuan (semua atau sebagian).
4. Setelah persetujuan eksplisit, hapus file riwayat yang telah diaudit sesuai daftar yang disetujui (kecuali `README.md`); jangan menghapus sebelum itu.
