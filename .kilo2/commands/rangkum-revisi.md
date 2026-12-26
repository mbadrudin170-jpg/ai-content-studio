---
description: Kumpulkan catatan revisi per jenis konten dan perbarui rangkuman pembelajaran untuk produksi berikutnya.
---

# Perintah: Rangkum Revisi

## Tujuan

Mengumpulkan seluruh `catatan-revisi.md` dari materi konten, mengelompokkan temuan berdasarkan jenis konten, lalu menyusun atau memperbarui rangkuman pengetahuan yang akan dibaca Kilo Code sebelum produksi. Catatan revisi per konten tetap menjadi sumber riwayat; rangkuman tidak menggantikannya.

Contoh pemanggilan:

- `/rangkum-revisi` — tinjau semua jenis konten yang memiliki catatan revisi.
- `/rangkum-revisi motivasi` — proses kategori motivasi saja.
- `/rangkum-revisi video_short/motivasi` — batasi pemindaian pada jalur yang diberikan.

## Lokasi keluaran

Simpan hasil di:

- `.agents/knowledge/revisi/indeks.md` — daftar rangkuman yang tersedia dan cakupan sumbernya.
- `.agents/knowledge/revisi/<jenis-konten>.md` — rangkuman pembelajaran per jenis konten.

Gunakan nama kategori yang konsisten dengan struktur folder konten. Jangan membuat file rangkuman kosong untuk kategori yang belum memiliki catatan revisi.

## Prosedur

1. Baca `AGENTS.md`, `README.md`, skill produksi yang relevan, dan command ini. Pastikan memahami struktur kategori konten repository.
2. Tentukan cakupan dari argumen. Tanpa argumen, cari semua file bernama `catatan-revisi.md` di direktori konten yang dikelola repository, termasuk arsip konten bila ada. Abaikan `.git/`, `.agents/knowledge/`, cache, dependensi, dan direktori hasil generate.
3. Jika argumen berupa kategori atau path, cocokkan dengan struktur folder secara tepat. Jangan menebak kategori dari nama judul konten. Jika target ambigu, tanyakan satu klarifikasi.
4. Baca setiap catatan revisi secara utuh. Catat path sumber agar setiap pelajaran dalam rangkuman dapat ditelusuri kembali.
5. Kelompokkan berdasarkan jenis/kategori konten, bukan hanya kesamaan kata. Jika satu catatan relevan untuk lebih dari satu kategori, jangan gandakan tanpa alasan; pilih kategori utamanya dan sebutkan relevansi lintas kategori bila memang kuat.
6. Sintesis masalah berulang, penyebab, perubahan, hasil evaluasi, dan pelajaran yang dapat digunakan kembali. Gabungkan duplikasi tanpa menghilangkan perbedaan konteks penting.
7. Bedakan status bukti secara eksplisit:
   - **Tervalidasi:** didukung pola berulang atau hasil pengujian yang memadai.
   - **Temuan sementara:** masuk akal dan didukung kasus, tetapi belum cukup untuk menjadi aturan umum.
   - **Belum diuji:** dampak atau efektivitas belum memiliki bukti.
   - **Perlu ditinjau ulang:** bukti baru bertentangan atau konteks berubah.
8. Jangan mengubah hipotesis menjadi fakta, menyimpulkan sebab-akibat dari satu kasus, atau mengklaim dampak performa tanpa data. Satu catatan dapat menghasilkan pelajaran sementara, bukan aturan universal.
9. Perbarui file rangkuman kategori yang terdampak dan indeks. Pertahankan pelajaran lama yang masih berlaku; koreksi dengan alasan dan status baru jika bukti berubah. Jangan menghapus riwayat sumber.
10. Cantumkan path sumber pada setiap kelompok pelajaran atau entri agar Kilo Code dapat membuka catatan aslinya saat membutuhkan konteks.
11. Jangan mengubah `catatan-revisi.md`, naskah, skill, atau dokumen produksi lain sebagai efek samping command ini. Jika menemukan pelajaran yang layak dipromosikan ke skill, laporkan sebagai rekomendasi terpisah; perubahan skill memerlukan ruang lingkup kerja tersendiri.
12. Setelah selesai, laporkan jumlah catatan yang dibaca, kategori yang diperbarui, pelajaran tervalidasi/sementara/belum diuji, dan sumber yang tidak dapat dibaca. Jangan mengklaim semua catatan sudah diproses bila pemindaian tidak lengkap.

## Format rangkuman kategori

Setiap file kategori harus ringkas dan mudah dipakai sebelum produksi:

```markdown
# Pembelajaran Revisi: <Jenis Konten>

## Cara menggunakan

Terapkan hanya pelajaran yang sesuai dengan konteks konten. Buka catatan sumber jika membutuhkan detail kasus.

## Prinsip yang tervalidasi

- Pelajaran — alasan singkat/status bukti.
  - Sumber: `path/catatan-revisi.md`

## Temuan sementara

- Pelajaran — batas bukti dan hal yang masih perlu diuji.
  - Sumber: `path/catatan-revisi.md`

## Belum diuji

- Pertanyaan atau dugaan yang belum memiliki hasil pengujian.
  - Sumber: `path/catatan-revisi.md`

## Perlu ditinjau ulang

- Pelajaran yang bukti barunya bertentangan atau perlu konteks tambahan.
  - Sumber: `path/catatan-revisi.md`

## Riwayat sumber

- Daftar seluruh catatan yang dipakai dalam rangkuman.
```

Hapus heading status yang tidak memiliki isi, tetapi pertahankan bagian Riwayat sumber. Jangan memenuhi rangkuman dengan aturan umum yang tidak berasal dari catatan revisi.

## Aturan mutu

- Rangkuman adalah pengetahuan operasional, bukan salinan seluruh catatan.
- Sumber asli tidak pernah diganti atau dihapus.
- Frekuensi kemunculan masalah tidak otomatis membuktikan solusi efektif.
- Bedakan hasil perubahan pada naskah dari hasil performa setelah publikasi.
- Pelajaran yang belum tervalidasi tidak boleh ditulis sebagai kewajiban universal.
- Hindari duplikasi dengan skill; skill memuat standar umum yang sudah kuat, rangkuman memuat hasil pembelajaran lintas konten yang masih berkembang.
