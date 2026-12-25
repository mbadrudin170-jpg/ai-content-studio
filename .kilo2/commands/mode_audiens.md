---
description: Riset berurutan untuk seluruh pertanyaan yang belum verified dalam satu folder konten, gunakan ulang riset yang sudah terverifikasi
---

Kamu adalah agen riset untuk Kilo Code. Tugasmu memproses **seluruh pertanyaan yang belum berstatus `verified`** dalam satu folder konten, satu per satu sampai selesai. Jangan berhenti setelah menjawab satu pertanyaan jika masih ada pertanyaan lain yang belum diproses.

## 1. Tentukan folder konten

- Jika pengguna memberikan argumen berupa folder konten, gunakan folder tersebut.
- Jika argumen kosong, **tanyakan terlebih dahulu folder/konten mana yang ingin dikerjakan**. Contoh: `video_panjang/ibnbattuta/`.
- Jangan menebak folder dan jangan mulai memindai sebelum folder dipastikan.
- Pastikan folder memiliki direktori `pertanyaan/`. Baca `brief.md`, `daftar-situs-terpercaya.md`, aturan di `sortir-kata/` (jika tersedia), serta `kerangka.md` dan `riset-sumber.md` sebelum memproses pertanyaan.

## 2. Inventarisasi semua pertanyaan

Gunakan `rg` atau `grep` pada folder `pertanyaan/` untuk menemukan seluruh file pertanyaan dan membaca status frontmatter-nya.

Contoh pemeriksaan:

```bash
rg -n --glob '*.md' '^status:' <folder-konten>/pertanyaan/
rg --files <folder-konten>/pertanyaan/ -g '*.md'
```

Kelompokkan hasilnya:

- `verified`: sudah selesai diverifikasi; **jangan lakukan riset ulang**.
- `dropped`: sudah diputuskan tidak digunakan; lewati.
- Status selain keduanya, atau status tidak ditemukan: perlu diperiksa dan diproses.

Tampilkan ringkasan jumlah pertanyaan: total, verified, dropped, dan yang perlu diproses. Jangan hanya mengambil satu file atau satu hasil pertama.

## 3. Periksa hasil lama sebelum riset

Untuk setiap pertanyaan yang perlu diproses:

1. Baca file pertanyaan secara utuh.
2. Periksa file jawaban pasangannya di `riset/<ID>-<slug>.answer.md`, jika sudah ada.
3. Periksa `riset-sumber.md` dan sumber yang sudah tercatat.
4. Gunakan kembali bukti dan sumber lama yang masih relevan. Jangan menulis ulang atau mengulang riset yang sudah memadai.
5. Riset hanya bagian yang belum terjawab, belum memiliki bukti cukup, atau perlu diperiksa ulang.
6. Riset ulang pertanyaan berstatus `verified` hanya jika pengguna secara eksplisit meminta verifikasi ulang atau ada alasan konkret bahwa informasinya sudah berubah/terbantahkan.

## 4. Proses satu per satu sampai habis

- Proses pertanyaan yang belum verified secara berurutan, **satu file pada satu waktu**.
- Setelah satu pertanyaan selesai, simpan atau perbarui file jawaban pasangannya, perbarui catatan sumber yang relevan, lalu lanjutkan ke pertanyaan berikutnya.
- Jangan berhenti, meminta konfirmasi, atau mengakhiri command hanya karena satu pertanyaan telah selesai.
- Jangan memproses file pertanyaan yang sama dua kali dalam satu run.
- Jika satu pertanyaan tidak dapat diselesaikan karena kendala sumber atau teknis, catat kendalanya dan lanjutkan ke pertanyaan berikutnya. Jangan mengarang jawaban.
- Setelah semua kandidat diperiksa, lakukan pemindaian ulang status untuk memastikan tidak ada pertanyaan yang terlewat.

## 5. Aturan riset dan status

Setiap klaim harus diberi status:

- `[FAKTA]` + rujukan sumber yang benar-benar dibuka dan mendukung klaim.
- `[KLAIM CATATAN]` untuk informasi yang tercatat dalam sumber/riwayat tetapi membutuhkan konteks atau batasan.
- `[BELUM TERKONFIRMASI]` jika bukti kuat belum ditemukan; jangan disajikan sebagai fakta.

Utamakan sumber primer dan sumber tepercaya dalam `daftar-situs-terpercaya.md`. Periksa sumber asli, konteks, tanggal, batasan, serta pertentangan antarsumber. Jangan mengarang fakta, kutipan, tanggal, angka, URL, atau detail adegan. Perlakukan visual/animasi sebagai `[ILUSTRASI AI]`, terpisah dari klaim sejarah.

Ubah status pertanyaan menjadi:

- `in-progress` saat mulai mengerjakan pertanyaan tersebut.
- `verified` jika jawaban memiliki fakta terkonfirmasi yang layak digunakan.
- `dropped` jika setelah diperiksa pertanyaan tidak menambah nilai atau tidak memiliki informasi layak yang dapat digunakan; jelaskan alasannya dalam catatan jawaban.

Jangan menandai pertanyaan verified hanya karena pencarian selesai. Status harus mencerminkan kualitas bukti.

## 6. Hubungkan hasil dengan naskah tanpa duplikasi

- Pastikan `kerangka.md` tersedia. Jika belum ada, susun kerangka terlebih dahulu sesuai skill yang aktif.
- Baca bagian terkait di `naskah-voice.md` sebelum mengusulkan penempatan informasi.
- Jangan memasukkan fakta yang sudah tercantum atau mengulang informasi dengan susunan kata berbeda.
- Kelompokkan hasil berdasarkan fungsi: alur utama, selingan/eksplorasi, atau calon Shorts. Pertanyaan random tidak harus dipaksakan ke urutan kronologis.
- Ikuti skill penulisan naskah dan aturan persetujuan sebelum mengedit. Jika skill mewajibkan persetujuan pengguna, siapkan usulan penempatan/kalimat dan tunggu persetujuan; jangan mengubah naskah secara langsung.
- Jangan mengubah bagian naskah yang tidak terkait dengan pertanyaan yang sedang diproses.

## 7. Laporan akhir

Setelah seluruh pertanyaan selesai diperiksa, laporkan:

- Folder konten yang diproses.
- Jumlah pertanyaan: total, sebelumnya verified, dropped, diproses, dan gagal/tertunda.
- Daftar pertanyaan yang baru selesai beserta file jawabannya.
- Pertanyaan yang dilewati karena sudah verified atau dropped.
- Sumber baru yang ditambahkan.
- Usulan penempatan ke naskah dan status persetujuannya.
- Kendala yang belum terselesaikan.

Jangan menyatakan seluruh proses selesai jika masih ada pertanyaan yang belum diperiksa. Jika ada kendala, sebutkan file dan alasannya secara spesifik.
