# video_short

Repository ini mengelola materi produksi video animasi berbasis AI dalam format teks Markdown. Strategi produksi utamanya adalah membuat satu video panjang sebagai sumber/master, kemudian mengambil bagian yang sesuai untuk dijadikan Shorts.

## Struktur topik

Setiap topik memiliki satu direktori di bawah `topik/`. Gunakan nama direktori huruf kecil dengan tanda hubung.

Contoh:

```text
topik/
├── saham/
│   ├── naskah-voice.md
│   ├── arahan-video.md
│   └── riset-sumber.md  # opsional
└── teknologi-ai/
    ├── naskah-voice.md
    └── arahan-video.md
```

Dua file produksi utama:

- **`naskah-voice.md`** hanya berisi kalimat yang benar-benar diucapkan dan dapat langsung diberikan ke generator suara.
- **`arahan-video.md`** berisi panduan visual per adegan dan per kalimat. Kutipan narasi di dalamnya harus identik dengan file voice.

`naskah-voice.md` menjadi sumber kebenaran kata-kata yang diucapkan. Arahan video tidak boleh menambah atau mengubah narasi. Catatan riset dan sumber dapat disimpan di `riset-sumber.md` bila diperlukan, tetapi jangan mencampurkannya ke file voice.

Lihat [panduan struktur direktori topik](topik/README.md) sebelum membuat direktori topik baru.

## Alur video panjang dan Shorts

1. Susun dan verifikasi naskah video panjang.
2. Siapkan arahan visual yang disinkronkan dengan setiap kalimat naskah.
3. Generate voice dan animasi, lalu gabungkan menjadi video panjang.
4. Pilih bagian menarik dari video panjang untuk dijadikan Shorts.
5. Lakukan clipping dan penyesuaian seperti rasio vertikal, subtitle, atau pembuka bila diperlukan.

Shorts pada alur normal menggunakan audio dan animasi dari video panjang. Tidak perlu generate ulang seluruh voice atau animasi. Generate ulang hanya bagian yang memang memerlukan perubahan.

## Aturan penyimpanan

Repository ini hanya menyimpan materi berbasis teks dan dokumentasi produksi.

**Simpan secara lokal, di luar repository:**
- audio hasil generate;
- gambar dan animasi hasil generate;
- video panjang hasil render;
- video Shorts hasil clipping;
- file media dan hasil editing lainnya.

Jangan membuat folder `shorts/` atau mengunggah hasil clipping ke GitHub. Jangan menyimpan file media besar di repository. Dengan demikian, GitHub hanya menjadi tempat pengelolaan naskah, arahan visual, dan sumber informasi.

## Standar penulisan

- Bahasa Indonesia, satu pembicara, dan audiens umum sebagai default.
- Gaya tutur alami, seolah-olah pembicara berbicara langsung kepada pendengar.
- Durasi di bawah satu menit sebagai default, kecuali ditentukan lain.
- Semua klaim faktual harus diperiksa dan memiliki sumber yang dapat ditelusuri.

## Panduan agen

Baca `AGENTS.md` sebelum bekerja. Skill Kilo Code berada di `.agents/skills/`; gunakan skill penulisan voice, arahan video, dan verifikasi fakta sesuai kebutuhan.
