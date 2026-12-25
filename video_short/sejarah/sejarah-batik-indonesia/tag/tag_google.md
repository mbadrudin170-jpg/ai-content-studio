# Tag Resmi — Google AI Studio / Gemini

Dokumen referensi tag resmi untuk file TTS provider Google AI Studio / Gemini.
Format tag: `<...>` (kurung sudut) untuk event point-in-time.

## Tag jeda resmi

- <short pause>
- <long pause>
- <break>

## Catatan

- Inline `<...>` hanya untuk event point-in-time yang tercantum dalam dokumentasi resmi.
- Emosi/prosodi/tempo level-turn diatur melalui `speechMetadata.style` di API, bukan bagian dari teks narasi.
- Jangan memakai tag `[...]` ElevenLabs di file Gemini.
- Jangan mengarang tag inline seperti `<angry>`; gunakan mekanisme turn/multi-turn yang didukung.
- Verifikasi tag terhadap dokumentasi resmi Google sebelum generate.
