# Panduan Direktori Topik

Direktori ini menyimpan materi teks untuk produksi video panjang. Setiap topik memiliki satu folder sendiri.

## Penamaan

- Gunakan huruf kecil dan tanda hubung: `teknologi-ai`, `pasar-modal`, `sejarah-indonesia`.
- Hindari spasi, huruf kapital, singkatan yang tidak jelas, dan nama berdasarkan tanggal.
- Satu folder mewakili satu topik video panjang. Jika topik memiliki beberapa episode/video panjang, tentukan struktur episode sebelum menambah folder.

## File

| File | Ketentuan |
|---|---|
| `naskah-voice.md` | Wajib. Hanya teks ucapan final untuk generator voice. |
| `arahan-video.md` | Wajib. Storyboard, arahan visual, prompt, dan kontinuitas; kutipan voice harus identik. |
| `riset-sumber.md` | Untuk catatan klaim, bukti, sumber, konteks, dan tanggal verifikasi. |
| `kerangka.md` | Opsional. Outline pembahasan untuk membantu menyusun video panjang. |

Jangan mencampurkan metadata, sumber, timestamp, atau arahan visual ke file voice.

## Urutan pengerjaan wajib

1. **Naskah:** riset, susun, revisi, dan finalkan `naskah-voice.md` terlebih dahulu. Jangan membuat arahan visual saat naskah masih berubah.
2. **Arahan video:** setelah naskah final, susun `arahan-video.md` berdasarkan seluruh naskah.
3. **Analisis keselarasan:** audit kedua file untuk memastikan kutipan identik, seluruh narasi tercakup, makna dan urutan adegan sesuai, timing masuk akal, fakta visual benar, serta kontinuitas terjaga. Catat status `LULUS` atau `GAGAL` di catatan kerja di luar file voice.
4. **Generate:** hanya setelah analisis `LULUS`, hasilkan voice dan visual lalu lakukan editing.

Jika naskah berubah setelah arahan dibuat, perbarui hanya bagian arahan yang terdampak dan ulangi analisis sebelum generate. Setiap revisi setelah status `LULUS` otomatis membatalkan status tersebut.

## Hubungan video panjang dan Shorts

Video panjang adalah master. Shorts dibuat setelah master selesai dengan memilih bagian yang memiliki konteks cukup, lalu clipping dan penyesuaian lokal seperti rasio, framing, subtitle, atau pembuka.

Tidak perlu generate ulang seluruh voice atau animasi untuk membuat Shorts. Generate ulang hanya bagian tertentu bila memang ada kebutuhan kreatif atau teknis.

Jangan membuat folder `shorts/` atau menyimpan daftar klip sebagai materi wajib di repository.

## Penyimpanan media

Simpan di lokal di luar repository:
- audio voice-over dan musik;
- gambar, keyframe, dan animasi;
- video panjang hasil render;
- Shorts hasil clipping;
- seluruh file media dan hasil editing.

Repository hanya menyimpan teks dan dokumentasi produksi. Jangan mengunggah media besar ke GitHub.

## Contoh

```text
topik/
├── saham/
│   ├── kerangka.md
│   ├── naskah-voice.md
│   ├── arahan-video.md
│   └── riset-sumber.md
└── teknologi-ai/
    ├── naskah-voice.md
    └── arahan-video.md
```
