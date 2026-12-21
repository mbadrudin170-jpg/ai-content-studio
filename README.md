# video_short

Repository ini mengelola materi produksi video animasi berbasis AI dalam format teks Markdown. File produksi setiap topik dipisahkan berdasarkan tujuan agar teks voice dapat langsung digunakan pada generator suara dan arahan visual dapat diproses secara terpisah oleh generator video.

## Struktur topik

Setiap topik video memiliki dua file utama:

```text
topik/nama-topik/
├── naskah-voice.md
└── arahan-video.md
```

- **`naskah-voice.md`** hanya berisi kalimat yang benar-benar diucapkan. Tidak ada judul, timestamp, label, arahan ekspresi, atau instruksi produksi.
- **`arahan-video.md`** berisi panduan adegan per kalimat: kutipan narasi yang identik dengan file voice, ekspresi, aksi, suasana, latar, pencahayaan, kamera, gerakan animasi, transisi, dan prompt generator bila diperlukan.

Kutipan narasi pada kedua file harus sama persis. File voice menjadi sumber kebenaran kata-kata yang diucapkan; file arahan video tidak boleh menambah atau mengubah narasi.

Catatan riset dan sumber dapat disimpan sebagai dokumen pendukung terpisah jika topik memuat klaim faktual. Jangan mencampurkan catatan tersebut ke file voice.

## Standar penulisan

- Bahasa Indonesia, satu pembicara, dan audiens umum sebagai default.
- Gaya tutur alami, seolah-olah pembicara berbicara langsung kepada pendengar.
- Durasi di bawah satu menit sebagai default, kecuali ditentukan lain.
- Semua klaim faktual harus diperiksa dan memiliki sumber yang dapat ditelusuri.

## Panduan agen

Baca `AGENTS.md` sebelum bekerja. Skill Kilo Code berada di `.agents/skills/`; gunakan skill penulisan voice, arahan video, dan verifikasi fakta sesuai kebutuhan.

## Batas repository

Repository ini hanya menyimpan materi berbasis teks. Jangan membuat atau merender video, animasi, gambar, audio, atau media biner di sini.
