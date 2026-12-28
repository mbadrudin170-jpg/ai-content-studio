# Konsep Audio — Mengapa Bisa Kering

Status: VOICE SUDAH DIPILIH; MENUNGGU GENERATE DAN UJI DENGAR.

## Keputusan Voice

- Voice utama kanal: **Riko**.
- Provider utama: **Google AI Studio**.
- Karakter katalog: Confident and clear.
- Pitch katalog: Deep.
- Dasar keputusan: pengguna sebelumnya memilih Riko sebagai voice utama kanal.
- Status pengujian: sampel audio khusus naskah ini belum didengarkan; kualitas pelafalan Bahasa Indonesia, ritme, dan kenyamanan tetap harus diperiksa setelah generate.

## Arahan Pembawaan

- Bahasa yang diucapkan: Bahasa Indonesia.
- Karakter: percaya diri, jelas, ramah, dan terasa seperti menjelaskan hal menarik kepada teman.
- Jangan terdengar seperti pembaca berita atau pengisi dokumenter yang terlalu berat.
- Hook: bangun rasa ingin tahu dengan intonasi naik secukupnya; jangan berteriak atau terdengar sensasional.
- Konteks dan penjelasan: tempo sedang, artikulasi jelas, beri ruang pada hubungan sebab-akibat.
- Istilah yang perlu diucapkan jelas: “air tanah”, “permukaan air tanah”, “meresap”, dan “pencemaran”.
- Penutup: lebih tenang dan meyakinkan; tekankan perbedaan antara air yang terus berputar dan air bersih yang tersedia untuk digunakan.

## Provider

### Google AI Studio — utama

- Voice: Riko.
- File input: naskah-generate-audio/generate-aistudio.md.
- File berisi pasangan Style instructions: dan Text: per bagian.
- Pilih Riko melalui kontrol Voice/Speaker resmi Google AI Studio pada setiap generasi; jangan mengandalkan penyebutan nama di Style instructions untuk memilih speaker.
- Bahasa narasi harus disebut secara eksplisit sebagai Bahasa Indonesia.
- Uji dukungan beberapa pasangan dalam satu generasi pada antarmuka/model yang digunakan. Jika hanya satu pasangan didukung, generate tiap bagian secara terpisah dengan voice dan pengaturan dasar yang sama, lalu gabungkan sesuai urutan.

### ElevenLabs — alternatif

- File alternatif: naskah-generate-audio/generate-elevenlabs.md.
- Voice ElevenLabs belum dipilih; file ini hanya menyiapkan teks dan Audio Tags resmi.
- Jangan menganggap file alternatif ini sebagai keputusan berpindah provider.

## Gerbang Uji Audio

- [ ] Generate sampel dengan voice Riko.
- [ ] Periksa pengucapan Bahasa Indonesia dan istilah teknis.
- [ ] Pastikan suara tidak terlalu cepat atau terlalu dramatis.
- [ ] Dengarkan transisi antarbagian jika audio dibuat terpisah.
- [ ] Jika ada revisi teks atau pelafalan, perbarui file provider tanpa mengubah fakta naskah master.
- [ ] Simpan audio hasil generate di luar repository.
