# video_short

Repository ini mengelola materi teks untuk produksi animasi AI dengan **video panjang sebagai konten utama**, sekaligus mendukung Shorts sebagai format konten tersendiri. Shorts dapat dibuat melalui clipping video panjang atau diproduksi secara mandiri dari topik baru.

## Struktur folder konten

Materi video panjang disimpan di `video_panjang/`, sedangkan Shorts mandiri disimpan di `video_short/`. Konten Shorts yang sudah selesai dan diarsipkan ada di `konten-sudah-produksi/video-short/`. Setiap topik memiliki folder sendiri dengan nama huruf kecil dan tanda hubung; bukan semua topik memakai file yang sama. Untuk Shorts, topik dapat berada langsung di `video_short/` atau di bawah kategori seperti `edukasi/` dan `sejarah/`.

```text
video_panjang/
└── kertas/
    ├── kerangka.md
    ├── naskah-voice.md
    └── riset-sumber.md  # bila diperlukan

video_short/
└── cara-kerja-layar-hp/
    ├── kerangka.md
    ├── metadata-publikasi.md
    ├── naskah-voice.md
    └── riset-sumber.md
```

- `kerangka.md`: kerangka cerita/brief dan status produksi sebelum naskah final; berguna untuk topik kompleks.
- `naskah-voice.md`: hanya teks ucapan final untuk generator suara.
- `arahan-video.md`: arahan visual per adegan/shot, dikaitkan dengan kutipan voice yang identik; dibuat setelah naskah final dan tidak semua topik memilikinya.
- `arahan-animasi.md` (bila dipakai): pelengkap gerakan, musik latar, ambience, SFX, sinkronisasi, dan mixing; tidak menyalin storyboard atau prompt visual dari `arahan-video.md`.
- `arahan-audio.md` (bila dipakai): arahan suara dan delivery per bagian; bukan file TTS final. File siap-generate tetap di `arahan-voice/`.
- `arahan-voice/` (bila sudah dibuat): folder file TTS final per provider, satu file per provider (mis. `arahan-audio-google.md`, `arahan-audio-elevenlabs.md`). File ini berisi narasi final yang sama dengan `naskah-voice.md` ditambah tag TTS resmi inline bila diperlukan. Tidak boleh ada heading, judul, metadata, nama provider/model, instruksi pemilihan suara, penjelasan teknis, JSON, contoh, atau arahan visual/musik/editing; file langsung siap ditempel ke generator. Tag ditempel inline sebelum ucapan.
- `metadata-publikasi.md` (bila ada): metadata publikasi seperti judul, deskripsi, tag, kategori, playlist, subtitle, dan durasi perkiraan untuk topik yang siap dipublikasikan.
- `riset-sumber.md`: catatan verifikasi, data, referensi, dan sumber; digunakan bila diperlukan.

## Alur produksi empat tahap

1. **Naskah:** riset, verifikasi fakta, susun kerangka, tulis, revisi, dan finalkan `naskah-voice.md`. Jangan membuat arahan visual pada tahap ini.
2. **Arahan video:** setelah naskah dinyatakan final, baca naskah lengkap dan susun `arahan-video.md` beserta storyboard, kontinuitas, dan prompt visual.
3. **Analisis keselarasan:** audit kedua file secara menyeluruh. Periksa kecocokan kutipan secara persis, cakupan narasi, makna adegan, timing, fakta, dan kontinuitas. Perbaiki bagian yang gagal lalu ulangi audit sampai lulus.
4. **Generate dan editing:** hanya mulai setelah tahap analisis berstatus `LULUS`. Generate voice dan visual, sinkronkan, lalu edit menjadi video panjang master.

Jika naskah berubah setelah arahan video dibuat, perbarui arahan yang terdampak dan ulangi analisis keselarasan sebelum generate. Perubahan naskah tidak mengharuskan penulisan ulang seluruh arahan jika bagian lain tetap valid.

## Jalur produksi Shorts

Shorts memiliki dua pilihan sumber:

1. **Dari video panjang:** pilih segmen yang kuat dan cukup konteks dari video panjang master, lalu lakukan clipping. Pertahankan makna dan konteks asli; jangan mengarang timestamp.
2. **Dari topik baru:** cari dan riset topik secara mandiri, tentukan satu pesan utama, lalu susun naskah dan arahan visual khusus video pendek. Jalur ini tidak harus menunggu video panjang.

Video panjang tetap menjadi konten utama proyek, tetapi Shorts mandiri diperbolehkan sebagai jalur tambahan. Untuk keduanya, verifikasi klaim faktual dan simpan seluruh media hasil produksi secara lokal di luar repository.

Durasi video mengikuti kebutuhan topik dan kedalaman pembahasan. Tidak ada batas satu menit sebagai default untuk video panjang. Shorts umumnya berdurasi di bawah 60 detik, tetapi durasi ditentukan oleh satu pesan utama dan kebutuhan visual, bukan target waktu yang dipaksakan. Durasi di bawah 3 menit bukan target wajib; keputusan format dan pembagian materi mengikuti `video-pendek-produksi`.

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
- Tag audio hanya digunakan bila diperlukan dan harus mengikuti daftar resmi di folder `tag/`. Baca seluruh isi file tersebut sebelum membuat atau mengubah file TTS final di `arahan-voice/`; tag ditempel inline sebelum bagian ucapan yang dipengaruhi. Dokumentasi tag dan panduan penggunaannya tetap di `tag/`, bukan di file siap-generate.
- Naskah terdengar seperti seseorang berbicara langsung kepada pendengar, bukan membacakan artikel.
- Pembahasan harus runtut, cukup konteks, dan tidak mengulang demi durasi.
- Klaim faktual wajib diverifikasi dan dapat ditelusuri ke sumber.
- Gaya visual dan kontinuitas harus direncanakan untuk keseluruhan video.

Baca `AGENTS.md` sebelum membuat materi. Skill Kilo Code berada di `.agents/skills/`; skill global dan code sebagian melalui submodule `docs/`, sedangkan skill khusus repo ada di `.agents/skills/khusus-repo/`. Command berada di `.kilo2/commands/`.
