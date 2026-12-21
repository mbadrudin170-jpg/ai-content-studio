# Panduan Direktori Topik

Direktori ini menyimpan materi teks untuk video panjang utama. Setiap topik memiliki satu folder sendiri.

## Aturan penamaan

- Gunakan huruf kecil dan tanda hubung: `teknologi-ai`, `pasar-modal`, `sejarah-indonesia`.
- Hindari spasi, huruf kapital, singkatan yang tidak jelas, dan nama berdasarkan tanggal.
- Satu folder mewakili satu topik video utama. Jika satu topik berkembang menjadi beberapa video panjang, tentukan struktur episode terlebih dahulu agar tidak mencampur materi.

## File di dalam setiap topik

| File | Ketentuan |
|---|---|
| `naskah-voice.md` | Wajib. Hanya teks ucapan final untuk generator voice. |
| `arahan-video.md` | Wajib. Arahan visual per kalimat dengan kutipan yang sama persis dengan naskah voice. |
| `riset-sumber.md` | Opsional. Catatan riset, data, referensi, dan sumber yang digunakan untuk memverifikasi klaim. |

File teks pendukung lain boleh ditambahkan jika memang diperlukan, tetapi jangan membuat dokumentasi kosong atau menduplikasi isi dua file utama.

## Hubungan video panjang dan Shorts

Video panjang adalah master. Shorts dibuat dengan mengambil bagian dari video panjang tersebut, bukan dengan membuat ulang seluruh voice dan animasi.

Jangan membuat folder `shorts/` atau menyimpan daftar klip sebagai materi wajib di repository. Hasil clipping, audio, animasi, video panjang hasil render, dan semua media hasil editing disimpan secara lokal di luar repository. Jika suatu klip memerlukan narasi atau visual baru, revisi materi produksi yang relevan hanya jika memang dibutuhkan.

## Contoh

```text
topik/
├── saham/
│   ├── naskah-voice.md
│   ├── arahan-video.md
│   └── riset-sumber.md
└── teknologi-ai/
    ├── naskah-voice.md
    └── arahan-video.md
```

Jangan menaruh file media, hasil render, file audio, atau file video di direktori ini.
