# Arahan Voice Google AI Studio — Madu Tahan Lama

- Situs/alat: Google AI Studio (Gemini TTS)
- Topik: `video_short/madu-tahan-lama`
- Naskah: `../naskah-voice.md` (11 paragraf)
- Format: tag inline `<...>` dan style per turn; bukan format ElevenLabs `[...]`
- Berkas ini khusus Google AI Studio/Gemini. Bukan untuk ElevenLabs atau situs/AI tool lain.

> Ini file arahan, bukan audio. Simpan hasil generate di luar repository. Jangan memulai generate sebelum analisis keselarasan tahap 3 berstatus `LULUS`.

## 1. Pengaturan dasar

- Model: Gemini TTS yang tersedia di Google AI Studio. Dokumentasi menyebut Gemini 3.8 Flash TTS/Flash-Lite TTS; gunakan model yang muncul di studio Anda.
- Voice: pilih satu suara dari library Google untuk narasi edukatif, lalu pakai voice yang sama untuk semua turn. Contoh dari dokumentasi: `Kore`; ganti dengan voice yang tersedia dan terasa cocok. Jangan mengganti voice tiap turn.
- Style: gunakan `speechMetadata.style` singkat. Baseline: `clear, conversational, natural`. Hanya ubah style di turn yang jelas membutuhkan perubahan.
- Format audio: biarkan default AI Studio; jika mengatur, gunakan satu set parameter konsisten untuk semua turn.
- Nama model/voice dalam contoh adalah ilustrasi dokumentasi, bukan jaminan ketersediaan di akun/AI Studio Anda.

## 2. Prinsip untuk Gemini TTS

- `text` adalah transkrip verbatim. Jangan taruh label pembicara, nomor turn, timestamp, atau arahan produksi di dalam teks yang diucapkan.
- Delivery berkelanjutan: `speechMetadata.style`.
- Peristiwa point-in-time: inline `<...>`, misalnya `<short pause>`. Jangan paksa `[...]`; itu format ElevenLabs.
- Pause: gunakan tanda baca secara natural; tambahkan `<short pause>`/`<long pause>` hanya di jeda yang benar-benar perlu.
- Jika emosi/tempo berubah, pisah menjadi turn dengan style masing-masing. Jangan pakai satu style panjang untuk seluruh naskah.
- Uji transkrip tanpa style dulu. Tambah style/tag hanya jika hasil perlu disesuaikan.
- Rancang persona sekali; jangan kirim deskripsi persona panjang tiap turn.
- Satu voice untuk seluruh video; jangan ubah trait permanen (usia, gender, aksen) lewat style.
- Ini naratif satu pembicara; tidak perlu tag backchannel `|...|`.

## 3. Turn dan style

| Turn | Isi | Style | Catatan |
|---|---|---|---|
| 1 | Hook mitos madu Makam Mesir | `curious, conversational, natural` | Nada penasaran, tidak sensasional |
| 2 | Madu tahan lama: gula, air, mikroorganisme | `clear, informative, conversational` | Baseline edukatif |
| 3 | Sifat asam dan senyawa antibakteri | `clear, informative, conversational` | Nada informatif |
| 4 | Enzim glukosa oksidase dan hidrogen peroksida | `clear, informative, conversational` | Uji pembacaan istilah |
| 5 | Batasan madu, fermentasi, penyimpanan | `calm, practical, clear` | Nada praktis, tidak menghakimi |
| 6 | Transisi ke madu makam Mesir | `curious, conversational, natural` | Transisi pertanyaan |
| 7 | Temuan Tutankhamun | `measured, investigative, clear` | Serius, tidak dramatis |
| 8 | Cairan Yuya dan Thuya: minyak jarak, bukan madu | `measured, investigative, clear` | Netral, tidak menyimpulkan madu layak makan |
| 9 | Belum ada bukti madu layak makan | `clear, conclusive, calm` | Penegasan tanpa terburu-buru |
| 10 | Peringatan bayi di bawah satu tahun | `direct, caring, clear` | Jelas dan hangat |
| 11 | Penutup: fakta vs cerita kuno | `warm, conclusive, natural` | Tenang, tidak mengulang |

Baseline yang dipakai sebagian turn: `clear, conversational, natural`. Kalau ingin lebih konsisten, pakai baseline itu di semua turn dan hanya ubah turn 1, 5, 6, 7, 8, 9, 10, 11 bila perlu.

## 4. Transkrip dengan tag

Urutan mengikuti `naskah-voice.md`. Tag `<short pause>` hanya penanda jeda; kata tetap sama. Jika AI Studio tidak mendukung tag, hapus tag dan biarkan tanda baca; jangan mengubah kata.

```text
Konon, madu yang ditemukan di makam Mesir kuno masih bisa dimakan setelah ribuan tahun... Benarkah?

Madu memang dikenal sangat tahan lama. Rahasianya ada pada kandungan gula yang tinggi dan sedikitnya air yang tersedia bagi mikroba. Kondisi ini membuat banyak mikroorganisme sulit berkembang.

Selain itu, madu memiliki sifat asam dan beberapa senyawa yang dapat menghambat pertumbuhan mikroba.

Salah satunya adalah hidrogen peroksida. Senyawa ini dapat dihasilkan oleh enzim glukosa oksidase ketika madu diencerkan. Jadi, madu memiliki beberapa mekanisme alami yang membuatnya lebih tahan terhadap kerusakan.

<short pause>Namun, bukan berarti madu tidak bisa rusak. Jika kadar airnya meningkat, ragi yang tahan terhadap gula dapat berkembang dan memicu fermentasi. Karena itu, madu sebaiknya disimpan dalam wadah tertutup dan diambil menggunakan sendok yang bersih serta kering.

<short pause>Lalu, bagaimana dengan madu dari makam Mesir?

<short pause>Di makam Tutankhamun ditemukan dua wadah yang diberi keterangan madu berkualitas baik. Namun, wadah tersebut hampir kosong dan hanya menyisakan bahan kering. Pengujian kimia tidak berhasil memastikan bahwa sisa tersebut masih merupakan madu.

<short pause>Sementara itu, cairan yang ditemukan di makam Yuya dan Thuya ternyata diidentifikasi sebagai minyak jarak, bukan madu.

<short pause>Jadi, belum ada bukti bahwa madu dari makam Mesir masih layak dimakan setelah ribuan tahun.

<short pause>Dan satu hal penting: jangan berikan madu kepada bayi di bawah usia satu tahun, karena risiko botulisme.

Madu memang sangat tahan lama, tetapi bukan berarti tidak bisa rusak.
```

Untuk generate per turn, pisahkan blok sesuai tabel; gabungkan hasil saat editing. Satu request panjang boleh dipakai bila style diinginkan konsisten, tetapi perubahan gaya di tengah teks tidak akan sesuai style per turn.

## 5. Contoh request JSON (satu turn)

```json
{
  "contents": [
    {
      "role": "user",
      "parts": [
        {
          "text": "Konon, madu yang ditemukan di makam Mesir kuno masih bisa dimakan setelah ribuan tahun... Benarkah?",
          "speechMetadata": {"style": "curious, conversational, natural"}
        }
      ]
    }
  ],
  "generationConfig": {
    "responseModalities": ["AUDIO"],
    "speechConfig": {
      "voiceConfig": {"voice": "Kore"}
    }
  }
}
```

Contoh ini ilustrasi; sesuaikan nama model/voice/field dengan antarmuka Google AI Studio yang Anda pakai.

## 6. Catatan pengucapan dan kualitas

- Uji dulu pembacaan: `Tutankhamun`, `glukosa oksidase`, `hidrogen peroksida`, `fermentasi`, `botulisme`, `Yuya`, `Thuya`, `minyak jarak`.
- Jika ada istilah yang salah dibaca, ubah transkrip secara eksplisit, catat alasannya, dan sinkronkan dengan `naskah-voice.md`/audit. Jangan mengubah fakta hanya agar terdengar bagus.
- Musik/efek suara tidak dimasukkan ke file ini; buat di editing bila perlu.
- Periksa hasil: tidak terpotong, tidak tumpang tindih, satu voice, style konsisten, dan kata sesuai naskah.
- Beralih ke ElevenLabs: gunakan tag `[...]` dan file arahan terpisah; jangan campur `<...>` Gemini dengan `[...]` ElevenLabs di satu voice.

## 7. Sinkronisasi dan gerbang

- Urutan turn di sini mengikuti `naskah-voice.md`; ada 11 paragraf dan 11 turn.
- `arahan-video.md` disusun ulang agar urutan adegan mengikuti naskah, termasuk bagian penyimpanan sebelum transisi ke mitos Makam Mesir.
- Generate hanya setelah audit keselarasan `LULUS`. File ini bukan bukti audit.
- Setelah generate, sinkronkan audio dengan visual dan periksa kembali durasi/jeda.