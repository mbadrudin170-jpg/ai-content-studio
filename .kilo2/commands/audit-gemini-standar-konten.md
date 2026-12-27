---
description: Jalankan audit kanal YouTube berdasarkan analisa-konten-sendiri.md dan perbarui standar-konten-per-kategori.md dengan hasilnya, termasuk statistik gender dan usia penonton.
agent: code
---

# Perintah: Audit Konten Gemini → Standar Konten

## 1. Tujuan dan batas tugas

Jalankan audit performa seluruh konten YouTube milik pengguna berdasarkan spesifikasi pada `analisa-konten-sendiri.md`, lalu tulis perbarui hasilnya ke `/home/mbadrudin170/ai-content-studio/standar-konten-per-kategori.md`.

Command ini adalah **orquestasi audit dan penulisan dokumentasi standar**, bukan perintah generate media atau publikasi. Command tidak boleh mengakses YouTube Studio/Analytics secara langsung, tidak boleh mengarang statistik, dan tidak boleh commit/push tanpa instruksi eksplisit pengguna.

## 2. Prasyarat dan sumber wajib

Sebelum bekerja:

1. Baca `AGENTS.md`, `README.md`, `MEMORI.md` di root repository.
2. Baca seluruh `analisa-konten-sendiri.md` sebagai spesifikasi audit yang mengikat.
3. Baca seluruh `standar-konten-per-kategori.md` untuk memahami struktur target yang akan diperbarui.
4. Pastikan data YouTube Analytics (ekspor atau akses Studio) tersedia dari pengguna. Jika tidak, hentikan dan minta file ekspor atau akses resmi. Jangan mengganti dengan data kanal lain.

## 3. Input yang dibutuhkan dari pengguna

Command ini tidak menerima argumen posisi yang didukung Kilo. Saat dipanggil, agent memeriksa apakah data YouTube Analytics tersedia dalam konteks pemanggilan:

- File ekspor YouTube Analytics (CSV/JSON/lainnya) yang diunggah atau disediakan pengguna; atau
- Akses YouTube Studio yang dapat diperiksa; atau
- Teks statistik yang sudah dikumpulkan pengguna.

Jika tidak ada input data, beritahu pengguna secara spesifik dan hentikan command. Jangan menebak atau mengisi angka statistik.

## 4. Langkah kerja

### Langkah 1 — Baca spesifikasi prompt

Baca `analisa-konten-sendiri.md` dari baris 1 hingga akhir. Catat semua bagian wajib:

- Aturan utama (hanya video milik pengguna, sumber YouTube Analytics, tidak mengarang).
- Pengumpulan data seluruh video (identitas, penayangan, interaksi, waktu tonton, retensi, sumber traffic, audiens).
- Daftar konten terpopuler tanpa batas jumlah.
- Maksimal 5 konten paling tidak populer.
- Statistik lengkap per video bagian A–G, termasuk audiens (negara, usia, jenis kelamin, baru/kembali, perangkat, waktu aktif).
- Perhitungan performa dengan rumus konsisten.
- Analisis setiap video (9 pertanyaan).
- Perbandingan seluruh konten (fakta statistik vs hipotesis).
- Rekomendasi pengembangan konten.
- Aturan akurasi (tanggal pengambilan data, "Tidak tersedia" jika metrik tidak ada, pisahkan data aktual/perhitungan/kesimpulan).
- Format laporan akhir (9 urutan bagian).

### Langkah 2 — Verifikasi data audiens (gender dan usia)

Pastikan setiap video yang dianalisis mencantumkan:

- Kelompok usia penonton, atau "Tidak tersedia" jika data tidak ada.
- Distribusi jenis kelamin penonton (laki-laki dan perempuan), atau "Tidak tersedia" jika data tidak ada.

Ini berlaku untuk konten terpopuler dan maksimal 5 konten paling tidak populer, sesuai perubahan pada `analisa-konten-sendiri.md:102-109`.

### Langkah 3 — Eksekusi audit

Jalankan seluruh 9 bagian laporan dari `analisa-konten-sendiri.md`:

1. Ringkasan performa kanal.
2. Jumlah seluruh video yang berhasil dianalisis.
3. Daftar seluruh video terpopuler beserta statistik lengkap masing-masing.
4. Maksimal 5 video paling tidak populer beserta statistik lengkap masing-masing.
5. Analisis mendalam setiap video.
6. Tabel perbandingan performa seluruh video.
7. Grafik statistik jika memungkinkan.
8. Analisis pola keberhasilan dan kegagalan.
9. Rekomendasi strategi konten berikutnya.

Pisahkan dengan tegas: data aktual YouTube Analytics, hasil perhitungan, dan kesimpulan analisis. Jika metrik tidak tersedia, tulis "Tidak tersedia". Jangan mencampur statistik Shorts dan video panjang tanpa membedakan jenisnya.

### Langkah 4 — Tulis ke standar-konten-per-kategori.md

Tulis atau perbarui `/home/mbadrudin170/ai-content-studio/standar-konten-per-kategori.md` dengan hasil audit. Pertahankan struktur dan heading yang ada di file target, sisipkan atau perbarui bagian statistik per kategori dengan data baru dari audit, termasuk kolom gender dan usia penonton pada setiap entri benchmark.

### Langkah 4b — Identifikasi skill/command yang perlu diperbarui

Berdasarkan temuan audit dan standar yang diperbarui, tentukan skill atau command mana yang harus diperbarui agar konsisten dengan standar baru. Minimal petakan:

- Hook dan storytelling → `.agents/skills/khusus-repo/naskah/SKILL.md` serta `.kilo2/commands/audit-konten.md`.
- Visual dan arahan adegan → `.agents/skills/khusus-repo/arahan-video/SKILL.md` dan `.agents/skills/khusus-repo/arahan-animasi/SKILL.md`.
- Metadata publikasi → `.agents/skills/khusus-repo/metadata-publikasi-video/SKILL.md`.
- Respons penonton (Like/Subscribe/Komentar) → `.agents/skills/khusus-repo/video-pendek-produksi/SKILL.md` dan `.agents/skills/khusus-repo/video-panjang-produksi/SKILL.md` bila relevan.

Catat daftar skill/command yang perlu diperbarui pada laporan akhir; jangan mengubahnya otomatis kecuali pengguna meminta.

Jangan menghapus data lama yang masih valid tanpa alasan. Tandai tanggal pengambilan data baru pada header file.

## 5. Batas tindakan dan larangan

- Dilarang mengakses YouTube Studio/Analytics secara langsung milik agent.
- Dilarang mengarang, memperkirakan, atau menyelisiakan statistik yang tidak tersedia.
- Dilarang commit, push, merge, rebase, atau memicu GitHub Actions.
- Dilarang mengubah file selain `standar-konten-per-kategori.md` kecuali instruksi eksplisit pengguna.
- Dilarang menimpa perubahan pengguna yang belum disimpan.
- Jika data tidak cukup untuk bagian tertentu, tandai sebagai belum tersedia dan lanjutkan bagian lain yang dapat diisi.

## 6. Verifikasi setelah perubahan

1. Baca ulang `standar-konten-per-kategori.md` setelah ditulis.
2. Pastikan setiap entri benchmark yang diupdate mencantumkan statistik gender dan usia, atau "Tidak tersedia".
3. Pastikan tanggal pengambilan data tercantum.
4. Periksa diff untuk memastikan hanya file target yang berubah.
5. Pastikan tidak ada angka statistik yang dibuat-buat.

## 7. Format laporan akhir

Tampilkan:

- Path command yang dipanggil: `.kilo2/commands/audit-gemini-standar-konten.md`.
- File spesifikasi yang digunakan: `analisa-konten-sendiri.md`.
- File target yang diperbarui: `standar-konten-per-kategori.md`.
- Sumber data YouTube Analytics yang digunakan (atau keterbatasan jika tidak tersedia).
- Jumlah video yang dianalisis.
- Daftar perubahan pada `standar-konten-per-kategori.md`.
- Kendala atau data yang tidak tersedia.
- Konfirmasi bahwa tidak ada commit/push dilakukan.
