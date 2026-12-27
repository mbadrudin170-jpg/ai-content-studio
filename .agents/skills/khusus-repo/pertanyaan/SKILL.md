---
name: pertanyaan
description: Wajib digunakan saat menyusun, memeriksa, atau merevisi berkas pertanyaan riset di folder `pertanyaan/` dan jawaban riset di folder `riset/` untuk topik video panjang/pendek, termasuk frontmatter, target verifikasi, tag klaim, dan sinkronisasi ke riset-sumber.md.
metadata:
  scope: khusus-repo
  category: research
---

# Skill Pertanyaan Riset

## Pola standar wajib

Folder `pola standar/` adalah model rujukan WAJIB untuk **semua konten di folder `video_panjang/`** (semua topik, termasuk `gajah-mada` dan topik baru). Setiap file di setiap topik `video_panjang/` harus mengikuti pola, struktur, dan standar file yang ditetapkan di `pola standar/`, agar konsisten sepenuhnya sebagai rujukan tunggal.

Pola file yang harus diikuti di setiap topik `video_panjang/`:

- `brief.md` — frontmatter (`topic`, `format`, `stance`, `output_pair`), Standar Istilah & Batas Format, Aturan Wajib untuk Kilo Code;
- `naskah.md` — sumber kebenaran narasi dengan `Peta Struktur Cerita` untuk penanda non-ucapan dan `Naskah TTS` untuk teks ucapan murni; bagian `Naskah TTS` tidak berisi heading/metadata/timestamp/label pembicara/arahan/visual/kamera/musik/efek suara/prompt/catatan produksi/tag audio;
- `kerangka.md` — Brief (asumsi) dan Struktur bagian dengan tujuan, durasi perkiraan, dan sumber klaim;
- `riset-sumber.md` — klaim terverifikasi dengan status, bukti, batasan, dan sumber yang dibuka langsung;
- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, caption);
- `pertanyaan/Q01–Q15.md` dan `riset/Q01–Q15.answer.md` — pasangan pertanyaan dan jawaban riset (jika diperlukan);
- `generate-video/arahan-video.md` — panduan kontinuitas, struktur per adegan, pemeriksaan sinkronisasi `LULUS`/`GAGAL` (jika ada arahan visual);
- `generate-video/arahan-animasi.md` — pelengkap gerak objek, musik latar, ambience, SFX umum, sinkronisasi, mixing (jika ada);
- `naskah-generate-audio/generate-aistudio.md` / `generate-elevenlabs.md` — file siap-generate TTS per provider (jika diperlukan).

Topik yang sudah ada (`gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `pola standar/`.

## Tujuan

Mengatur pembuatan, pemeriksaan, dan pemeliharaan berkas pertanyaan riset di folder `pertanyaan/` dan jawaban riset di folder `riset/` sebagai pasangan. Setiap pertanyaan riset harus memiliki jawaban riset yang terverifikasi, dan keduanya harus sinkron dengan `riset-sumber.md` serta `naskah.md`.

## Kapan wajib digunakan

- Menyusun berkas pertanyaan riset baru (`pertanyaan/Qxx-<slug>.md`).
- Merevisi atau memeriksa pertanyaan riset yang sudah ada.
- Menyusun atau memeriksa jawaban riset (`riset/Qxx-<slug>.answer.md`).
- Memeriksa kecocokan antara pertanyaan, jawaban, dan `riset-sumber.md`.
- Menambahkan pertanyaan riset baru berdasarkan topik yang ditemukan saat riset.
- Memastikan status klaim (verified, pending, rejected) konsisten antara pertanyaan dan jawaban.

## Sumber dan prioritas

1. `brief.md` dan `kerangka.md` — konteks topik dan struktur bagian.
2. `riset-sumber.md` — klaim terverifikasi dengan status, bukti, batasan, dan sumber.
3. `naskah.md` — sumber kebenaran ucapan; pertanyaan harus mendukung narasi final.
4. `daftar-situs-terpercaya.md` — daftar situs yang sudah diverifikasi.
5. `sortir-kata/` — kumpulan kata/istilah yang perlu diverifikasi.
6. Sumber eksternal (situs terpercaya, dokumen resmi, jurnal) — bukti untuk jawaban.

## Struktur folder

- `pertanyaan/` — berisi berkas `Q01–Q15.md` (pertanyaan riset).
- `riset/` — berisi berkas `Q01–Q15.answer.md` (jawaban riset).
- Setiap `Qxx` di `pertanyaan/` harus memiliki pasangan `Qxx` di `riset/` dengan nama slug yang sama.
- Penomoran Q01–Q15 mengikuti urutan riset; boleh lebih dari 15 jika topik memerlukan.

## Format berkas pertanyaan (`pertanyaan/Qxx-<slug>.md`)

Frontmatter wajib:

```yaml
---
id: Qxx
title: <Judul singkat>
status: verified | pending | rejected
target_section: <Bagian naskah yang dituju>
shorts_candidate: true | false
answer_file: riset/Qxx-<slug>.answer.md
---
```

Isi berkas:

1. `# Qxx - <Judul>` — judul utama.
2. `## Pertanyaan (Audiens)` — pertanyaan dalam bahasa audiens, bukan bahasa akademik.
3. `## Target Verifikasi` — daftar poin yang perlu diverifikasi (bullet list).
4. `## Aturan Tag & Konteks` — instruksi khusus: sumber yang harus dibaca, tag klaim (`[FAKTA]`, `[KLAIM CATATAN]`, `[BELUM TERKONFIRMASI]`), sinkronisasi ke `riset-sumber.md`, injeksi ke `naskah.md` setelah `kerangka.md` siap, dan batasan (jangan mengarang detail, perlakukan visual/animasi sebagai `[ILUSTRASI AI]`).

## Format berkas jawaban (`riset/Qxx-<slug>.answer.md`)

1. `# Jawaban Riset — Qxx <Judul>` — judul utama.
2. Metadata: tanggal pemeriksaan (WIB), pertanyaan, sumber yang dibuka.
3. `## Hasil Verifikasi` — sub-bagian per topik verifikasi, masing-masing dengan tag `[FAKTA]`, `[KLAIM CATATAN]`, `[BELUM TERKONFIRMASI]`, atau `[ILUSTRASI AI]`.
4. `## Kesimpulan` — ringkasan temuan utama dan batas kepastian.
5. `## Sinkronisasi ke riset-sumber.md` — daftar klaim yang diperbarui, klaim yang tidak ditambahkan, dan perubahan pada `daftar-situs-terpercaya.md` jika ada.

## Prinsip hasil riset

Saat AI membaca sumber untuk menjawab pertanyaan, sumber harus dibaca dan dipahami secara menyeluruh. Pertanyaan menjadi arah awal pencarian, bukan batas informasi yang boleh ditemukan. AI juga harus mengidentifikasi fakta, peristiwa, tokoh, konflik, bahaya, kebiasaan, kondisi kehidupan, dan konteks lain yang berpotensi menarik untuk konten.

Jawaban langsung dan temuan tambahan harus disimpan di **file jawaban riset yang sama**. Temuan tambahan ditempatkan pada bagian `## Temuan Potensial Konten`, terpisah dari `## Hasil Verifikasi`. Jangan membuat file atau folder baru hanya untuk menampung temuan tersebut.

Setiap temuan harus memiliki sumber spesifik dan status pemeriksaan. Temuan potensial bukan otomatis fakta terverifikasi atau materi yang pasti masuk video. Klaim yang belum cukup bukti harus ditandai sesuai statusnya dan tidak boleh disinkronkan sebagai klaim terverifikasi ke `riset-sumber.md`. Pemilihan materi dilakukan kemudian berdasarkan relevansi dan kekuatan bukti; jangan otomatis mengubah `kerangka.md` atau `naskah.md`.

## Aturan inti

1. Setiap pertanyaan harus memiliki pasangan jawaban; jangan buat pertanyaan tanpa jawaban yang terverifikasi.
2. Pertanyaan harus ditulis dalam bahasa audiens, bukan jargon akademik.
3. Target verifikasi harus spesifik dan dapat diperiksa (bukan "cari info tentang X" tetapi "temukan tanggal, sumber, dan batas kepastian X").
4. Jawaban langsung dan temuan potensial harus dipisahkan dalam dua bagian di file riset yang sama; setiap klaim diberi tag yang tepat: `[FAKTA]` (terverifikasi), `[KLAIM CATATAN]` (catatan/interpretasi), `[BELUM TERKONFIRMASI]` (belum terverifikasi), `[ILUSTRASI AI]` (visual/animasi).
5. Jawaban harus menyebut sumber yang dibuka secara spesifik (judul, penerbit, tanggal, URL).
6. Sinkronisasi ke `riset-sumber.md` wajib dilakukan setelah jawaban selesai; jangan biarkan jawaban tanpa sinkronisasi.
7. Injeksi klaim ke `naskah.md` hanya setelah `kerangka.md` siap dan dengan persetujuan pengguna.
8. Jangan mengarang detail yang tidak didukung sumber; nyatakan ketidakpastian secara eksplisit.
9. `shorts_candidate: true` berarti pertanyaan ini dapat digunakan untuk segmen Shorts mandiri; gunakan dengan bijak.
10. Jangan menambahkan pertanyaan baru tanpa alasan; setiap pertanyaan harus mendukung narasi atau riset yang diperlukan.

## Alur kerja

1. Tentukan topik dan bagian naskah yang perlu riset (berdasarkan `kerangka.md` dan `brief.md`).
2. Buat berkas `pertanyaan/Qxx-<slug>.md` dengan frontmatter dan isi sesuai format.
3. Baca `brief.md`, `daftar-situs-terpercaya.md`, dan `sortir-kata/` sebelum menulis jawaban.
4. Buka sumber primer dan sekunder; verifikasi setiap klaim.
5. Tulis jawaban di `riset/Qxx-<slug>.answer.md` dengan tag klaim dan sumber spesifik.
6. Sinkronkan ke `riset-sumber.md`: tambahkan/ubah klaim, sumber, dan batasan.
7. Jika ada klaim baru yang perlu masuk naskah, usulkan penambahan ke `naskah.md` setelah `kerangka.md` siap dan dengan persetujuan pengguna.
8. Perbarui status frontmatter pertanyaan (`verified`, `pending`, `rejected`).
9. Jika pertanyaan baru ditemukan saat riset, buat berkas pertanyaan baru dan ulangi dari langkah 2.

## Pemeriksaan mutu

- Setiap `pertanyaan/Qxx-<slug>.md` memiliki pasangan `riset/Qxx-<slug>.answer.md`.
- Frontmatter lengkap: `id`, `title`, `status`, `target_section`, `shorts_candidate`, `answer_file`.
- Status konsisten antara pertanyaan dan jawaban.
- Tag klaim konsisten: `[FAKTA]`, `[KLAIM CATATAN]`, `[BELUM TERKONFIRMASI]`, `[ILUSTRASI AI]`.
- Setiap klaim di jawaban dan temuan potensial dapat ditelusuri ke sumber yang dibuka.\n- Sumber dibaca secara menyeluruh, bukan hanya bagian yang menjawab pertanyaan.\n- Temuan potensial berada di file riset pasangan, terpisah dari jawaban langsung.
- Sinkronisasi ke `riset-sumber.md` dilakukan untuk setiap jawaban.
- Tidak ada klaim yang melampaui bukti.
- Pertanyaan ditulis dalam bahasa audiens.
- Visual/animasi ditandai sebagai `[ILUSTRASI AI]`.

## Batas repository

- Berkas pertanyaan dan jawaban adalah teks produksi; simpan di folder topik sesuai struktur repository.
- Jangan menaruh media biner di repository.
- Jangan membuat folder `shorts/`.
- Jangan mengubah `naskah.md` tanpa persetujuan pengguna.

## Gotchas

- Membuat pertanyaan tanpa jawaban terverifikasi.
- Menulis pertanyaan dalam jargon akademik, bukan bahasa audiens.
- Lupa sinkronisasi ke `riset-sumber.md` setelah jawaban selesai.
- Mengarang detail yang tidak didukung sumber.
- Tidak menandai klaim dengan tag yang tepat.
- Tidak menyebut sumber yang dibuka secara spesifik.
- Menginjeksi klaim ke `naskah.md` sebelum `kerangka.md` siap.
- Tidak memperbarui status frontmatter setelah jawaban selesai.
- Menggunakan `shorts_candidate: true` tanpa alasan yang jelas.
- Membuat lebih dari 15 pertanyaan tanpa alasan yang kuat.
- Tidak membaca `brief.md`, `daftar-situs-terpercaya.md`, dan `sortir-kata/` sebelum menulis jawaban.
- Mencampur pertanyaan dan jawaban dalam satu berkas.
- Tidak menandai visual/animasi sebagai `[ILUSTRASI AI]`.
