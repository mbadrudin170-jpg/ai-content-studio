# video_short

Repository ini mengelola materi teks untuk produksi animasi AI dengan **video panjang sebagai konten utama**. Shorts dibuat setelahnya dengan mengambil segmen dari video panjang, bukan sebagai proyek produksi terpisah.

## Struktur topik

Setiap topik memiliki folder sendiri di `topik/`, dengan nama huruf kecil dan tanda hubung.

```text
topik/
├── saham/
│   ├── naskah-voice.md
│   ├── arahan-video.md
│   └── riset-sumber.md  # bila diperlukan
└── teknologi-ai/
    ├── naskah-voice.md
    └── arahan-video.md
```

- `naskah-voice.md`: hanya teks ucapan final untuk generator suara.
- `arahan-video.md`: arahan visual per adegan/shot, dikaitkan dengan kutipan voice yang identik.
- `arahan-audio.md`: arahan generate audio per segmen, termasuk pembicara, pemilihan model suara manual per kalimat bila diwajibkan aplikasi, dan tag ekspresi yang ditempel langsung sebelum ucapan.
- `riset-sumber.md`: catatan verifikasi, data, referensi, dan sumber; digunakan bila diperlukan.

## Alur produksi empat tahap

1. **Naskah:** riset, verifikasi fakta, susun kerangka, tulis, revisi, dan finalkan `naskah-voice.md`. Jangan membuat arahan visual pada tahap ini.
2. **Arahan video:** setelah naskah dinyatakan final, baca naskah lengkap dan susun `arahan-video.md` beserta storyboard, kontinuitas, dan prompt visual.
3. **Analisis keselarasan:** audit kedua file secara menyeluruh. Periksa kecocokan kutipan secara persis, cakupan narasi, makna adegan, timing, fakta, dan kontinuitas. Perbaiki bagian yang gagal lalu ulangi audit sampai lulus.
4. **Generate dan editing:** hanya mulai setelah tahap analisis berstatus `LULUS`. Generate voice dan visual, sinkronkan, lalu edit menjadi video panjang master.

Jika naskah berubah setelah arahan video dibuat, perbarui arahan yang terdampak dan ulangi analisis keselarasan sebelum generate. Perubahan naskah tidak mengharuskan penulisan ulang seluruh arahan jika bagian lain tetap valid.

Setelah master selesai, pilih bagian yang kuat dan cukup konteks untuk dijadikan Shorts melalui clipping.

Durasi video mengikuti kebutuhan topik dan kedalaman pembahasan. Tidak ada batas satu menit sebagai default. Shorts tidak mengharuskan generate ulang seluruh voice atau animasi; gunakan media master dan buat ulang hanya bagian yang memang membutuhkan perubahan.

## Penyimpanan

GitHub hanya menyimpan materi teks dan dokumentasi produksi. Simpan secara lokal di luar repository:
- audio hasil generate;
- gambar, keyframe, dan animasi;
- video panjang hasil render;
- video Shorts hasil clipping;
- seluruh media dan hasil editing lainnya.

Jangan membuat folder `shorts/` atau mengunggah media besar ke repository.

## Standar konten

- Bahasa Indonesia dan satu pembicara sebagai default. Jika ada beberapa karakter, setiap dialog harus memiliki identitas pembicara yang jelas.
- Tag audio hanya digunakan bila diperlukan dan harus mengikuti daftar resmi `tag_voice.md` di root repository. Baca seluruh isi file tersebut sebelum membuat atau mengubah `arahan-audio.md`; tag ditempel inline sebelum bagian ucapan yang dipengaruhi.
- Naskah terdengar seperti seseorang berbicara langsung kepada pendengar, bukan membacakan artikel.
- Pembahasan harus runtut, cukup konteks, dan tidak mengulang demi durasi.
- Klaim faktual wajib diverifikasi dan dapat ditelusuri ke sumber.
- Gaya visual dan kontinuitas harus direncanakan untuk keseluruhan video.

Baca `AGENTS.md` dan `topik/README.md` sebelum membuat materi. Skill Kilo Code berada di `.agents/skills/`, sedangkan command berada di `.kilo2/commands/`.
