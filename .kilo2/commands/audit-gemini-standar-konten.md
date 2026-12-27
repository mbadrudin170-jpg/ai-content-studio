---
description: Audit performa kanal YouTube, perbarui standar kategori, lalu terapkan pembelajaran terverifikasi pada skill, command, atau aturan yang relevan.
agent: code
---

# Perintah: Audit Konten Gemini → Standar Konten

## 1. Tujuan dan batas tugas

Jalankan audit performa seluruh konten YouTube milik pengguna berdasarkan spesifikasi pada `prompt-gemini/analisa-konten-sendiri.md`, lalu perbarui hasilnya ke `/home/mbadrudin170/ai-content-studio/standar-konten-per-kategori.md`.

Command ini adalah **orquestasi audit dan penulisan dokumentasi standar**, bukan perintah generate media atau publikasi. Command tidak boleh mengakses YouTube Studio/Analytics secara langsung, tidak boleh mengarang statistik, dan tidak boleh commit/push tanpa instruksi eksplisit pengguna.

## 2. Prasyarat dan sumber wajib

Sebelum bekerja:

1. Baca `AGENTS.md`, `README.md`, `MEMORI.md` di root repository.
2. Baca seluruh `prompt-gemini/analisa-konten-sendiri.md` sebagai spesifikasi audit yang mengikat. Path ini adalah lokasi aktual prompt audit pada repository.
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

Baca `prompt-gemini/analisa-konten-sendiri.md` dari baris 1 hingga akhir. Catat semua bagian wajib:

- Aturan utama (hanya video milik pengguna, sumber YouTube Analytics, tidak mengarang).
- Pengumpulan data seluruh video (identitas, penayangan, interaksi, waktu tonton, retensi, sumber traffic, audiens).
- Inventaris seluruh video dan statistik pada seluruh periode yang tersedia, termasuk jendela 28 dan 90 hari.
- Daftar seluruh video terpopuler tanpa batas jumlah dan maksimal 5 video paling tidak populer.
- Statistik lengkap per video, termasuk metrik Shorts/video panjang, retensi, traffic, dan audiens.
- Perhitungan performa dengan rumus konsisten serta pemisahan data aktual dan metrik turunan.
- Analisis mendalam setiap video terpilih dengan 11 pertanyaan.
- Perbandingan seluruh konten, analisis audiens, serta pemisahan fakta statistik, interpretasi, dan hipotesis.
- Pemeriksaan materi produksi: naskah, audio final, subtitle, visual, adegan, judul, deskripsi, dan thumbnail jika tersedia.
- Rekomendasi strategi dan saran ringkas peningkatan kualitas konten.
- Validasi kelengkapan, tanggal/periode pengambilan data, status setiap metrik, dan keterbatasan.
- Format laporan akhir (15 bagian).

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

### Langkah 4b — Terapkan pembelajaran pada instruksi yang relevan

Setelah laporan audit dan pembaruan `standar-konten-per-kategori.md` selesai, lakukan tahap sintesis terpisah. Tahap ini adalah writeback dokumentasi pasca-audit, bukan bagian dari pengumpulan atau analisis statistik. Tujuannya agar temuan yang cukup kuat langsung memperbaiki cara kerja konten berikutnya.

1. Petakan setiap temuan ke pemilik instruksi yang benar-benar mengatur perilaku tersebut:
   - Ide, hook, struktur, pacing, dan payoff Shorts → `.agents/skills/khusus-repo/video-pendek-produksi/SKILL.md` dan/atau `.agents/skills/khusus-repo/naskah/SKILL.md`.
   - Evaluasi performa pascapublikasi, T18, dan alur pembelajaran → `.agents/skills/video-production/manajemen-task-konten/SKILL.md`.
   - Gerbang dan konsistensi alur produksi → `.agents/skills/khusus-repo/produksi-video-konsisten/SKILL.md`.
   - Kualitas audio/voice → `.agents/skills/khusus-repo/audio-voice-over/SKILL.md`, hanya jika pemeriksaan audio menunjukkan pola yang relevan.
   - Visual/adegan/animasi → `.agents/skills/khusus-repo/arahan-video/SKILL.md` dan/atau `.agents/skills/khusus-repo/arahan-animasi/SKILL.md`, hanya jika materi produksi mendukung temuan tersebut.
   - Judul, deskripsi, dan metadata → `.agents/skills/khusus-repo/metadata-publikasi-video/SKILL.md`, hanya jika data yang relevan cukup untuk menilai metadata.
   - Checklist audit pra-produksi → `.kilo2/commands/audit-konten.md`, hanya jika temuan mengungkap pemeriksaan yang memang perlu ditambahkan.
   - Aturan proyek → `.agents/rules/` yang sudah ada, hanya jika kewajiban tersebut berlaku lintas pekerjaan proyek dan bukan sekadar prosedur sesaat.
2. Baca file pemilik dan referensi indeksnya sebelum mengubah. Jangan memilih file hanya berdasarkan nama; pastikan instruksi itu memang mengatur perilaku yang menjadi temuan.
3. **Perbarui langsung** skill, command, atau aturan yang relevan bila temuan didukung data yang cukup, berulang atau mempunyai dasar kuat, dan dapat diterjemahkan menjadi instruksi operasional yang jelas. Jangan berhenti pada daftar usulan.
4. Temuan satu video, sampel kecil, jendela waktu tidak sebanding, metrik yang belum matang, atau korelasi yang belum diuji hanya dicatat sebagai hipotesis/pelajaran sementara. Jangan mengubahnya menjadi aturan wajib atau formula universal.
5. Jangan memasukkan angka statistik snapshot ke skill/aturan sebagai standar permanen. Angka dan benchmark tetap berada di `standar-konten-per-kategori.md`; skill/command memuat metode, pola yang tervalidasi, batas penerapan, serta langkah pemeriksaan.
6. Jangan memaksakan perubahan pada semua area. Jika data tidak menjelaskan penyebab visual, audio, metadata, atau perilaku penonton, jangan mengubah skill area tersebut.
7. Jika skill berubah, periksa dan sinkronkan deskripsi di `skill_index` hanya bila metadata/deskripsinya ikut berubah. Jangan membuat skill baru atau aturan baru bila pemilik yang tepat sudah ada.
8. Pertahankan aturan lama yang masih benar. Perubahan harus spesifik, minimal, tidak duplikatif, dan menyertakan rujukan ke standar kategori atau metode evaluasi yang relevan.
9. Catat setiap file yang diubah, temuan pemicu, data pendukung, status bukti (terverifikasi/hipotesis), dan alasan perubahan pada laporan akhir.

Jangan menghapus data lama yang masih valid tanpa alasan. Tandai tanggal pengambilan data baru pada header file.

## 5. Batas tindakan dan larangan

- Dilarang mengakses YouTube Studio/Analytics secara langsung milik agent.
- Dilarang mengarang, memperkirakan, atau menyelisiakan statistik yang tidak tersedia.
- Dilarang commit, push, merge, rebase, atau memicu GitHub Actions.
- Perubahan pasca-audit hanya boleh menyentuh `standar-konten-per-kategori.md` dan skill, command, atau aturan yang terbukti relevan menurut Langkah 4b. Jangan mengubah naskah, folder produksi, atau media.
- Jangan menimpa perubahan pengguna yang belum disimpan. Jika perubahan bersamaan atau kondisi file tidak dapat dipastikan, hentikan penulisan file terkait dan laporkan konflik.
- Jika data tidak cukup untuk bagian tertentu, tandai sebagai belum tersedia dan lanjutkan bagian lain yang dapat diisi.

## 6. Verifikasi setelah perubahan

1. Baca ulang `standar-konten-per-kategori.md` setelah ditulis.
2. Pastikan setiap entri benchmark yang diupdate mencantumkan statistik gender dan usia, atau "Tidak tersedia".
3. Pastikan tanggal pengambilan data tercantum.
4. Periksa diff untuk memastikan hanya standar kategori dan instruksi yang dipetakan pada Langkah 4b yang berubah.
5. Pastikan setiap pembaruan instruksi memiliki bukti statistik/materi produksi dan tidak mengubah hipotesis menjadi aturan.
6. Pastikan indeks skill tetap sinkron bila metadata skill berubah.
7. Pastikan tidak ada angka statistik yang dibuat-buat.

## 7. Format laporan akhir

Tampilkan:

- Path command yang dipanggil: `.kilo2/commands/audit-gemini-standar-konten.md`.
- File spesifikasi yang digunakan: `analisa-konten-sendiri.md`.
- File target yang diperbarui: `standar-konten-per-kategori.md`.
- Sumber data YouTube Analytics yang digunakan (atau keterbatasan jika tidak tersedia).
- Jumlah video yang dianalisis.
- Daftar perubahan pada `standar-konten-per-kategori.md`.
- Daftar skill, command, atau aturan yang benar-benar diperbarui beserta temuan dan bukti pemicunya; sebutkan juga area yang tidak diubah karena bukti belum cukup.
- Kendala atau data yang tidak tersedia.
- Konfirmasi bahwa tidak ada commit/push dilakukan.
