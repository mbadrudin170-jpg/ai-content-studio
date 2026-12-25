# Tag Audio — Gemini TTS (Google)

Panduan tag dan cara penggunaan untuk model TTS Gemini (Gemini 3.8 Flash TTS / Flash-Lite TTS). Sumber: https://docs.cloud.google.com/gemini/platform/models/text-to-speech/prompting-guide?hl=id

## Konsep dasar

- Field `text` diperlakukan sebagai transkrip verbatim.
- Arahkan delivery yang berkelanjutan per turn melalui `speech_metadata.style`.
- Event vokal sesaat (burst, napas, jeda) ditulis inline dalam transkrip dengan tanda kurung siku sudut `<...>`.

## Style field vs inline tags

| Lingkup                                    | Lokasi                     | Contoh                                                                               |
| ------------------------------------------ | -------------------------- | ------------------------------------------------------------------------------------ |
| Turn-level (berkelanjutan sepanjang turn)  | `speech_metadata.style`    | `"angry tone"`, `"speaking rapidly"`, `"out of breath"`, `"whispers"`, `"sarcastic"` |
| Point-in-time (terjadi pada kata tertentu) | Inline di `text` (`<...>`) | `"<cough> Thank you all for coming tonight! <throat-clearing> As I was saying..."`   |

Aturan:

- **Turn-level (`speech_metadata.style`)**: emosi, prosodi, tempo keseluruhan, gaya bicara. Gunakan untuk persona stabil; `style` hanya untuk penyesuaian per turn.
- **Point-in-time (inline)**: burst vokal non-ucapan, napas, jeda. Gunakan `<...>` untuk kualitas audio terbaik. Gunakan vokalisasi manusia, bukan efek suara non-vokal.

## Pengaturan tempo dan jeda (pacing/pauses)

Tiga level kontrol ritme dan keheningan:

1. **Tanda baca dan elipsis**: koma, dash (`--`), elipsis (`...`) untuk keraguan natural.
2. **Inline pause tags**: `<short pause>` atau `<long pause>` di titik jeda. Contoh: `"Hold on, let me think... <short pause> Alright, I've got it."`
3. **Turn-level pace**: `"style": "speaking rapidly"` atau `"style": "speaking slowly"` untuk laju bicara seluruh turn.

## Prosodi dan pitch

Gunakan `speech_metadata.style` untuk prosodi, pitch, infleksi. Contoh: `"style": "high pitch, cheerful and excited inflection"` atau `"style": "monotone and flat"`. Jika emosi berubah di tengah dialog, pisah skrip menjadi turn terpisah dengan `style` masing-masing.

## Penekanan (emphasis)

Kapitalisasi kata dalam transkrip, bersama tanda baca dan inline tags, untuk menekankan. Contoh: `"This is a VERY important point!"` atau `"It was a VERY long day <sigh> ... nobody listens anymore."`

## Burst vokal dan suara non-ucapan

Letakkan vokalisasi manusia non-ucapan inline dalam `<...>` pada titik terjadinya. Gunakan vokalisasi manusia, bukan efek suara non-vokal (misalnya tepuk tangan). Tag vokal yang direkomendasikan (artinya):

| Tag                        | Arti singkat          | Tag                           | Arti singkat        |
| -------------------------- | --------------------- | ----------------------------- | ------------------- |
| `<argh>`                   | seru kesal/sakit      | `<breath>`                    | tarik napas ringan  |
| `<heavy breath>`           | napas berat           | `<exhales>`                   | menghembuskan napas |
| `<cackle>`                 | tawa cekikikan        | `<cheer>`                     | sorak semangat      |
| `<chuckle>` / `<chuckles>` | senyum tawa kecil     | `<cough>`                     | batuk               |
| `<cry>`                    | menangis              | `<gasp>`                      | terkejut/terengah   |
| `<giggle>`                 | cekikikan             | `<groan>`                     | erangan             |
| `<growl>`                  | mendengus/gertak      | `<grunt>`                     | desahan pendek      |
| `<grr>`                    | geraman               | `<hiss>`                      | mendesis            |
| `<laugh>` / `<laughter>`   | tawa                  | `<moan>`                      | rintihan            |
| `<pant>`                   | terengah-engah        | `<pff>` / `<phew>`            | lega/desah          |
| `<scream>`                 | teriak                | `<shout>`                     | berseru             |
| `<shriek>`                 | jeritan               | `<sigh>` / `<sighs>`          | menghela napas      |
| `<sneeze>`                 | bersin                | `<snicker>`                   | tawa sinis          |
| `<snort>`                  | mendengus             | `<sob>`                       | isak                |
| `<throat-clearing>`        | bersihkan tenggorokan | `<tsk>`                       | cecak/desah         |
| `<whimper>`                | merintih              | `<whispers>` / `<whispering>` | berbisik            |
| `<yawn>`                   | menguap               | `<short pause>`               | jeda singkat        |
| `<long pause>`             | jeda panjang          |                               |                     |

Catatan: Jika transkrip bukan bahasa Inggris, tetap gunakan inline tags dalam bahasa Inggris untuk hasil terbaik.

## Backchannel dan tumpang tindih (overlapping speech)

Dalam dialog multi-speaker, bungkus reaksi pendengar dengan tanda pipa `|reaction|` di dalam turn speaker aktif. Ini menciptakan backchannel atau tumpang tindih tanpa turn terpisah.

- **Short backchannels**: layer reaksi singkat pendengar di dalam turn speaker aktif.
  - Turn 1 (Speaker A): `"So the launch is Thursday |oh hmm| Are we actually ready?"`
  - Turn 2 (Speaker B): `"Ready enough |oh really?| The last blocker cleared this morning."`
  - Turn 3 (Speaker A): `"Then let's ship it |absolutely| and watch the dashboards."`
- **Overlapping/interleaved speech**: gunakan beberapa segmen pipa untuk mensimulasikan bicara bersamaan. Paling baik dengan `gemini-3.8-flash-tts`.
  - Countdown/chorus: `"Let's surprise him on three |ok| ready?"` lalu `"one. two. three. |happy| happy |birthday| birthday!"`
  - Full overlap: `"Hello |oh| there |my| it |goodness| must |gracious| be |would| almost |you| time |look| for |at that| dinner"`

## Konsistensi antar generasi dan yang harus dihindari

- Rancang persona di Voice design upfront, bukan blok style panjang. Paragraf `"Audio Profile"` panjang dan `"Director's Notes"` multi-bullet dari model lama adalah penyebab paling umum voice drift.
- Model Gemini 3.8 TTS mengandalkan referensi audio terlebih dahulu. Jangan sertakan instruksi untuk menjaga voice tetap stabil (mis. `"do not switch speaker identity"` atau `"maintain identical timbre"`). Teks prompt tambahan meningkatkan drift.
- Jangan coba ubah trait speaker yang tidak dapat diubah (usia, gender, nama, aksen permanen) di `speech_metadata.style`. Pilih voice regional dari Extended Voice Library atau buat dengan Voice design.

## Alur kerja yang disarankan

1. Bangun karakter sekali: buat di Voice design atau pilih voice regional dari Extended Voice Library sesuai bahasa dan persona.
2. Tulis transkrip spoken natural dengan disfluensi percakapan (mis. `"Oh uh yeah I think... hm, so that's interesting"`).
3. Uji TTS polos dulu: sintesis transkrip dengan `style` kosong. Kebanyakan request tidak memerlukan instruksi `style`.
4. Tambahkan `style` singkat hanya untuk penyesuaian: string singkat (mis. `"casual, friendly"` atau `"muttering, then reassuring"`), gunakan kembali string yang sama across turn untuk baseline konsisten.

## Dialog multi-turn dan voice agent

- Satu request TTS per turn saat teks LLM tiba.
- Biarkan `voice` yang dikonfigurasi membawa identitas speaker across turn. Jangan kirim ulang deskripsi persona panjang tiap turn.
- Biarkan `style` kosong, atau kirim satu string konstan singkat untuk seluruh percakapan.
- Pisah respons agent yang panjang menjadi turn lebih pendek daripada memperkuat prompt `style`.

## Contoh request

```json
{
  "contents": [
    {
      "role": "user",
      "parts": [
        {
          "text": "Wait... <short pause> did you hear that? <gasp> Someone's at the door.",
          "speechMetadata": { "style": "whispered, nervous" }
        }
      ]
    }
  ],
  "generationConfig": {
    "responseModalities": ["AUDIO"],
    "speechConfig": { "voiceConfig": { "voice": "Kore" } }
  }
}
```

path: /home/thefarmercompanyba/video_short/tag/tag_google.md
