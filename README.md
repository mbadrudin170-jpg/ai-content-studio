# video_short

Repository ini mengelola materi teks untuk produksi animasi AI dengan **video panjang sebagai konten utama**, sekaligus mendukung Shorts sebagai format konten tersendiri. Shorts dapat dibuat melalui clipping video panjang atau diproduksi secara mandiri dari topik baru.

## Struktur folder konten

Materi video panjang disimpan di `video_panjang/`, sedangkan Shorts mandiri disimpan di `video_short/`. Konten Shorts yang sudah selesai dan diarsipkan ada di `konten-sudah-produksi/video-short/`. Setiap topik memiliki folder sendiri dengan nama huruf kecil dan tanda hubung; bukan semua topik memakai file yang sama. Untuk Shorts, topik dapat berada langsung di `video_short/` atau di bawah kategori seperti `edukasi/` dan `sejarah/`.

```text
video_panjang/
└── kertas/
    ├── kerangka.md
    ├── naskah.md
    ├── naskah-tts.md
    ├── konsep-audio.md
    ├── naskah-generate-audio/
    │   ├── generate-aistudio.md
    │   └── generate-elevenlabs.md
    ├── generate-video/
    │   ├── arahan-video.md
    │   └── arahan-animasi.md
    └── riset-sumber.md  # bila diperlukan

video_short/
└── edukasi/
    └── cara-kerja-layar-hp/
        ├── kerangka.md
        ├── naskah.md
        ├── naskah-tts.md
        ├── konsep-audio.md
        ├── naskah-generate-audio/
        │   ├── generate-aistudio.md
        │   └── generate-elevenlabs.md
        ├── generate-video/
        │   ├── arahan-video.md
        │   └── arahan-animasi.md
        ├── metadata-publikasi.md
        └── riset-sumber.md
```

- `kerangka.md`: kerangka cerita/brief dan status produksi sebelum naskah final; berguna untuk topik kompleks.
- `naskah.md`: naskah master yang menjadi sumber kebenaran fakta, konteks, dan alur.
- `naskah-tts.md`: adaptasi lisan dari naskah master untuk kebutuhan pengucapan; tidak boleh mengubah fakta atau makna.
- `konsep-audio.md`: catatan kebutuhan suara, kandidat voice, dan keputusan pemilihan voice. `/audit-konten` membuat kerangka minimal jika file belum ada.
- `naskah-generate-audio/`: folder input TTS per provider. Nama bakunya `generate-aistudio.md` untuk Google AI Studio dan `generate-elevenlabs.md` untuk ElevenLabs. Saat `/audit-konten` dijalankan, kedua file dibuat kosong (0 byte) jika belum ada; isi materi TTS ditambahkan pada tahap produksi berikutnya.
- `generate-video/arahan-video.md`: arahan visual per adegan/shot yang dikaitkan dengan kutipan voice persis. `/audit-konten` membuat kerangka minimal jika file belum ada; isi produksi disusun setelah naskah final.
- `generate-video/arahan-animasi.md`: pelengkap gerakan, musik latar, ambience, SFX, sinkronisasi, dan mixing; tidak menyalin storyboard atau prompt visual. `/audit-konten` membuat kerangka minimal jika file belum ada.
- `metadata-publikasi.md` (bila ada): metadata publikasi seperti judul, deskripsi, tag, kategori, playlist, subtitle, dan durasi perkiraan untuk topik yang siap dipublikasikan.
- `riset-sumber.md`: catatan verifikasi, data, referensi, dan sumber; digunakan bila diperlukan.

## Alur produksi empat tahap

1. **Naskah:** riset, verifikasi fakta, susun kerangka, tulis, revisi, dan finalkan `naskah.md` serta adaptasi lisannya di `naskah-tts.md`. Jangan membuat arahan visual pada tahap ini.
2. **Arahan video:** setelah naskah dinyatakan final, baca naskah lengkap dan susun `generate-video/arahan-video.md` beserta storyboard, kontinuitas, dan prompt visual.
3. **Analisis keselarasan:** audit `naskah.md` dan `generate-video/arahan-video.md` secara menyeluruh. Periksa kecocokan kutipan secara persis, cakupan narasi, makna adegan, timing, fakta, dan kontinuitas. Perbaiki bagian yang gagal lalu ulangi audit sampai lulus.
4. **Generate dan editing:** hanya mulai setelah tahap analisis berstatus `LULUS`. Generate voice dan visual, sinkronkan, lalu edit menjadi video panjang master.

Jika naskah berubah setelah `generate-video/arahan-video.md` dibuat, perbarui arahan yang terdampak dan ulangi analisis keselarasan sebelum generate. Perubahan naskah tidak mengharuskan penulisan ulang seluruh arahan jika bagian lain tetap valid.

## Jalur produksi Shorts

Shorts memiliki dua pilihan sumber:

1. **Dari video panjang:** pilih segmen yang kuat dan cukup konteks dari video panjang master, lalu lakukan clipping. Pertahankan makna dan konteks asli; jangan mengarang timestamp.
2. **Dari topik baru:** cari dan riset topik secara mandiri, tentukan satu pesan utama, lalu susun naskah dan arahan visual khusus video pendek. Jalur ini tidak harus menunggu video panjang.

Video panjang tetap menjadi konten utama proyek, tetapi Shorts mandiri diperbolehkan sebagai jalur tambahan. Untuk keduanya, verifikasi klaim faktual dan simpan seluruh media hasil produksi secara lokal di luar repository.

Durasi video mengikuti kebutuhan topik dan kedalaman pembahasan. Tidak ada batas satu menit sebagai default untuk video panjang. Konten video short wajib berdurasi kurang dari 2,5 menit pada platform dengan batas 2,5 menit, atau kurang dari 3 menit pada platform dengan batas 3 menit. Batas itu wajib dan tidak boleh dilewati; durasi ditentukan oleh satu pesan utama, kebutuhan visual, dan kecepatan voice-over, bukan target waktu yang dipaksakan. Jangan memperpanjang naskah hingga menyentuh batas. Keputusan format dan pembagian materi mengikuti `video-pendek-produksi`.

## Penyimpanan

GitHub hanya menyimpan materi teks dan dokumentasi produksi. Simpan secara lokal di luar repository:

- audio hasil generate;
- gambar, keyframe, dan animasi;
- video panjang hasil render;
- video Shorts hasil clipping;
- seluruh media dan hasil editing lainnya.

Jangan membuat folder `shorts/`. Materi teks Shorts mandiri disimpan di dalam folder masing-masing pada `video_short/`; konten yang sudah selesai dan diarsipkan ada di `konten-sudah-produksi/video-short/`. Jangan mengunggah media besar ke repository.

## Standar konten

- Bahasa Indonesia dan satu pembicara sebagai default. Jika ada beberapa karakter, setiap dialog harus memiliki identitas pembicara yang jelas.
- Tag audio hanya digunakan bila diperlukan dan harus mengikuti dokumentasi resmi di folder `tag/`. Baca seluruh isi file provider yang relevan sebelum membuat atau mengubah materi di `naskah-generate-audio/`; gunakan nama file provider baku dan jangan mencampur sintaks antarprovider. Dokumentasi tag dan panduan penggunaannya tetap di `tag/`, bukan di teks ucapan.
- Naskah terdengar seperti seseorang berbicara langsung kepada pendengar, bukan membacakan artikel.
- `naskah.md` memakai paragraf terpisah (baris kosong antarparagraf) agar mudah dibaca. File di `naskah-generate-audio/` tidak memakai baris kosong; isinya satu blok teks berkesinambungan, dengan tag jeda resmi provider bila perlu.
- Pembahasan harus runtut, cukup konteks, dan tidak mengulang demi durasi.
- Klaim faktual wajib diverifikasi dan dapat ditelusuri ke sumber.
- Gaya visual dan kontinuitas harus direncanakan untuk keseluruhan video.

Baca `AGENTS.md` sebelum membuat materi. Skill Kilo Code berada di `.agents/skills/`; skill global dan code sebagian melalui submodule `docs/`, sedangkan skill khusus repo ada di `.agents/skills/khusus-repo/`. Command berada di `.kilo2/commands/`.
