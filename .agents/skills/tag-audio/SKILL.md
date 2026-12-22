---
name: tag-audio
description: Wajib dibaca saat menyiapkan, memeriksa, atau menggunakan tag audio TTS (ElevenLabs Audio Tags dan Gemini TTS tags) untuk voice-over video, termasuk pemilihan tag, cara penempatan inline, dan sinkronisasi dengan naskah voice.
---

# Tag Audio

## Tujuan

Menyediakan panduan penggunaan tag audio TTS berdasarkan file referensi di folder `tag/` (`tag/tag_elevenLabs.md` dan `tag/tag_google.md`) agar penerapan tag konsisten dengan naskah voice dan arahan audio.

## Peran AI

Bertindak sebagai pemelihara konsistensi tag audio. Setiap penggunaan tag harus mengacu pada file referensi di `tag/` dan tidak mengarang tag yang tidak didukung.

## Kapan wajib digunakan

- Saat menyiapkan arahan audio (`arahan-audio.md`) yang memuat tag TTS.
- Saat memeriksa atau merevisi tag audio pada naskah/voice-over.
- Saat memilih tag untuk model tertentu (ElevenLabs atau Gemini TTS).

## Referensi

- ElevenLabs Audio Tags: `tag/tag_elevenLabs.md`
- Gemini TTS tags: `tag/tag_google.md`

## Aturan

1. Tag harus sesuai model yang digunakan.
2. Tag ditulis inline sebelum kata yang dipengaruhi.
3. Jangan memasukkan tag ke `naskah-voice.md`; tag hanya di arahan audio.
4. Konsisten dengan naskah voice final.

## Gotchas

- Jangan mencampur tag ElevenLabs dan Gemini dalam satu file/voice tanpa pemisahan model.
- Jangan memasukkan tag ke naskah-voice.md.
- Tag yang tidak didukung model dapat dibaca sebagai teks.
path: /home/thefarmercompanyba/video_short/.agents/skills/tag-audio/SKILL.md