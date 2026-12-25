# Panduan Tags Expression Narasi (TTS)

Panduan ini mengatur format naskah suara eksternal. **Tanyakan platform terlebih dahulu** sebelum menyiapkan naskah TTS bertag:

> "Narasinya mau disiapkan untuk Google AI Studio (Gemini TTS) atau ElevenLabs? Format expression tag-nya berbeda, jadi saya akan sesuaikan."

Jangan memilih platform sendiri jika pengguna belum menjawab. Jika pengguna sudah menyebut platform/model dalam percakapan, jangan tanya ulang.

## Aturan umum

- Hasilkan dua keluaran terpisah: `episode.json` untuk renderer dan naskah TTS bertag untuk platform yang dipilih.
- **Jangan pernah memasukkan tag ekspresi ke nilai `say` di `episode.json`.** Renderer membaca teks itu sebagai dialog biasa; tag yang tertinggal dapat ikut terbaca atau merusak hasil suara otomatis.
- Pertahankan kalimat dialog sama dengan `episode.json`; tag hanya menjadi arahan performa, bukan kata yang diucapkan.
- Beri arahan ekspresi pada setiap baris yang memang membutuhkan akting. Jangan menjejalkan tag ke semua kata atau setiap kalimat.
- Gunakan `emosi` dari beat sebagai petunjuk awal, lalu sesuaikan dengan konteks adegan. Perubahan emosi di tengah kalimat harus ditandai di posisi perubahan yang tepat jika format platform mendukungnya.
- Efek lingkungan seperti sirene, gemuruh, pintu, atau langkah bukan vocal expression tag. Efek tersebut tetap ditangani terpisah oleh sistem video/audio.
- Jaga identitas suara tokoh tetap konsisten antarbaris dan antar-episode. Tag mengubah performa sesaat, bukan identitas dasar suara.
- Sediakan hasil per tokoh atau per baris sesuai alur produksi audio. Jangan mengubah format nama file yang dibutuhkan `scripts/make.py`.

## Google AI Studio — Gemini TTS

Gunakan format sesuai model yang dipilih:

### Default: Gemini 3.8 Flash TTS / Flash-Lite TTS

- Arahan yang berlaku untuk satu giliran/dialog (emosi, tempo, volume, cara bicara) ditulis sebagai **Style terpisah**, bukan disisipkan sebagai kalimat instruksi di dalam transkrip.
- Tag inline untuk kejadian vokal sesaat menggunakan **kurung sudut**: `<gasp>`, `<heavy breath>`, `<sigh>`, `<short pause>`, `<long pause>`, `<laugh>`.
- Teks di field transcript harus tetap merupakan kata-kata yang benar-benar diucapkan. Jangan menulis instruksi seperti `Say this angrily:` di dalam transcript.
- Satu dialog/turn per bagian agar style tiap dialog bisa dikontrol dengan jelas.

Contoh format naskah:

```text
TOKOH: BIMA
VOICE: Kore
STYLE: whispered urgently, nervous, slightly breathless
TEXT: Jangan bergerak... <short pause> ada sesuatu di belakangmu.

TOKOH: NISA
VOICE: Leda
STYLE: frightened, speaking quickly, trembling
TEXT: <gasp> Kak, pintunya mulai terbuka!
```

Jika pengguna secara spesifik memilih Gemini 3.1 Flash TTS, ikuti format tag audio Gemini 3.1 yang menggunakan kurung siku untuk arahan ekspresi inline, misalnya `[whispers]`, `[excited]`, `[short pause]`. Jangan mencampur tag Gemini 3.1 dengan format Gemini 3.8 dalam satu naskah. Untuk Gemini 3.8, gunakan Style terpisah dan tag vokal inline kurung sudut.

## ElevenLabs — Eleven v3 / v4

- Gunakan **kurung siku** untuk audio tags langsung di teks.
- Tempatkan tag tepat sebelum bagian dialog yang harus berubah ekspresinya.
- Tag yang dapat dipakai sebagai contoh: `[whispers]`, `[shouts]`, `[angry]`, `[sad]`, `[curious]`, `[laughs]`, `[sighs]`, `[clears throat]`, `[crying]`.
- Pilih tag yang cocok dengan konteks. Tidak semua tag harus dipakai; hindari menumpuk tag yang saling bertentangan.
- Default model: Eleven v4 bila tersedia; Eleven v3 bila itulah model yang digunakan pengguna. Pertahankan format audio tags kurung siku untuk keduanya.

Contoh:

```text
BIMA: [whispers] Jangan bergerak... [sighs] ada sesuatu di belakangmu.
NISA: [gasp] Kak, pintunya mulai terbuka!
PAK_DARTO: [shouts] Cepat naik ke atap sekarang!
```

## Pemetaan emosi cerita ke performa

Gunakan ini sebagai panduan, bukan kamus tag wajib:

| Emosi/aksi beat  | Google Gemini 3.8                                | ElevenLabs                                                                               |
| ---------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| takut / gugup    | Style: `nervous, trembling`; bila perlu `<gasp>` | `[afraid]` atau `[nervous]`, bila cocok dengan model                                     |
| panik            | Style: `panicked, speaking rapidly`              | `[panicked]` atau `[anxious]`                                                            |
| teriak           | Style: `shouting urgently`                       | `[shouts]`                                                                               |
| bisik            | Style: `whispered`                               | `[whispers]`                                                                             |
| terkejut         | `<gasp>` di titik reaksi                         | `[gasp]` atau `[startled]`                                                               |
| sedih / menangis | Style: `sad, voice breaking`; `<sob>` bila perlu | `[sad]`, `[crying]`, `[sobs]`                                                            |
| jeda             | `<short pause>` / `<long pause>`                 | gunakan tanda baca atau jeda sesuai fitur/model; jangan mengasumsikan tag Google berlaku |

Periksa daftar tag dan perilaku model yang benar-benar tersedia pada versi yang dipakai. Jika sebuah tag tidak dikenali, ganti dengan arahan Style/deskripsi natural-language yang didukung model, bukan menciptakan tag baru.

## Pemeriksaan sebelum diserahkan

1. Platform/model sudah dipilih atau dikonfirmasi.
2. Format tag hanya mengikuti platform tersebut.
3. Setiap tag adalah arahan performa, bukan bagian dari kata yang diucapkan.
4. Tidak ada tag TTS di `episode.json`.
5. Nama tokoh, urutan dialog, dan isi kalimat cocok dengan episode.
6. Ekspresi selaras dengan situasi dan tidak berlebihan.

## Referensi resmi

- Google Gemini TTS: https://docs.cloud.google.com/gemini/platform/models/text-to-speech
- Google Gemini TTS prompting guide: https://docs.cloud.google.com/gemini/platform/models/text-to-speech/prompting-guide
- Google Gemini TTS migration guide: https://docs.cloud.google.com/gemini/platform/models/text-to-speech/migration-guide
- ElevenLabs audio tags: https://elevenlabs.io/docs/help-center/product/core-capabilities/text-to-speech/how-do-audio-tags-work-with-eleven-v3-and-v4
