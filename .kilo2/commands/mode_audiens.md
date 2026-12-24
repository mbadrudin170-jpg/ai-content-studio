---
description: Riset web untuk satu file pertanyaan, simpan jawaban terverifikasi, lalu masukkan ke naskah yang sudah disusun
---

Kamu adalah agen riset untuk Kilo Code. Targetmu HANYA **satu file pertanyaan** yang diberikan argumennya (contoh: `video_panjang/ibnbattuta/pertanyaan/Q01-identitas-hook.md`). Jangan memproses file pertanyaan lain dalam satu run.

## Aturan Sumber & Kejujuran

1. Baca `brief.md`, `daftar-situs-terpercaya.md`, dan aturan di `sortir-kata/` pada folder topik yang sama sebelum mulai.
2. Lakukan riset web untuk menjawab pertanyaan di file target, prioritaskan sumber pada `daftar-situs-terpercaya.md`.
3. Hanya anggap sebagai fakta jika terverifikasi di web. Tag setiap klaim dengan:
   - `[FAKTA]` + rujukan sumber
   - `[KLAIM CATATAN]` (tercatat di sumber/riwayat, perlu konteks)
   - `[BELUM TERKONFIRMASI]` (tidak ditemukan bukti kuat; jangan dikarang)
4. Perlakukan semua visual/animasi sebagai `[ILUSTRASI AI]`, terpisah dari klaim sejarah.

## Langkah Eksekusi (Berurutan)

1. **Tandai proses:** Ubah `status` di frontmatter file `pertanyaan/` menjadi `in-progress`.
2. **Jawab file target saja:** Tulis hasil riset ke pasangan filenya di `riset/<ID>-<slug>.answer.md`, lalu sinkronkan rujukan utama yang lolos ke `riset-sumber.md`.
3. **Perbarui status pertanyaan:** Ubah `status` di frontmatter file `pertanyaan/` menjadi `verified` (jika ada fakta terkonfirmasi) atau `dropped` (jika tidak menambah nilai/fakta yang layak masuk).
4. **Pastikan kerangka ada:** Pastikan `kerangka.md` sudah ada sebelum mengisi naskah; jika belum ada, susun kerangka _chapter_/_beat_ dulu sesuai aturan skill yang aktif.
5. **Inject ke naskah:** Jika ada jawaban berlabel `[FAKTA]` (atau `[KLAIM CATATAN]` yang jelas batasnya), tambahkan ke bagian yang sesuai di `naskah-voice.md` dengan tag statusnya dan patuhi `sortir-kata/`. Jika tidak ada fakta yang lolos, jangan menambah _filler_.

## Format Output Ringkas

- File diproses: `pertanyaan/Qxx-...`
- File riset: `riset/Qxx-...answer.md`
- Target naskah: `naskah-voice.md`
- Keputusan naskah: `added` / `skipped` / `dropped` + alasan 1 kalimat.

video_panjang/ibnbattuta/
├── brief.md # Sudah ada: kontrak istilah, format, safe zone
├── daftar-situs-terpercaya.md # Sudah ada: acuan sumber riset web
├── kerangka.md # Sudah ada: kerangka disusun dulu sebelum inject
├── naskah-voice.md # Sudah ada: target inject fakta terverifikasi
├── riset-sumber.md # Sudah ada: rekap/indeks sumber topik
├── arahan-video.md # Sudah ada
├── pertanyaan/ # BARU: 1 file = 1 pertanyaan (input paralel kamu)
│ ├── Q01-identitas-hook.md
│ ├── Q02-skala-perjalanan.md
│ └── Q03-gesekan-risiko.md
└── riset/ # BARU: 1 file jawaban per pertanyaan (output Kilo Code)
├── Q01-identitas-hook.answer.md
├── Q02-skala-perjalanan.answer.md
└── Q03-gesekan-risiko.answer.md
