# Konsep Audio — Mengapa Bisa Kering

Status: VOICE SUDAH DIPILIH; INPUT TTS DISELARASKAN; MENUNGGU AUDIT TEKS DAN UJI DENGAR.

## Keputusan Voice

- Voice utama kanal: **Riko**.
- Provider utama: **Google AI Studio**.
- Karakter katalog: Confident and clear.
- Pitch katalog: Deep.
- Dasar keputusan: pengguna sebelumnya memilih Riko sebagai voice utama kanal.
- Status pengujian: sampel audio khusus naskah ini belum digenerate/didengarkan; kualitas pelafalan Bahasa Indonesia, ritme, dan kenyamanan tetap harus diperiksa setelah generate.

## Arahan Pembawaan

- Bahasa yang diucapkan: Bahasa Indonesia.
- Karakter: percaya diri, jelas, ramah, dan terasa seperti menjelaskan hal menarik kepada teman.
- Jangan terdengar seperti pembaca berita atau pengisi dokumenter yang terlalu berat.
- Hook: bangun rasa ingin tahu melalui kontras hujan deras dan sumur kering; intonasi naik secukupnya, tanpa berteriak atau sensasional.
- Konteks dan penjelasan: tempo sedang, artikulasi jelas, beri ruang pada hubungan sebab-akibat.
- Istilah yang perlu diucapkan jelas: “air tanah”, “cadangan air tanah”, “lapisan tanah dan batuan”, serta “permukaan air tanah”.
- Penutup: tenang dan meyakinkan; simpulkan bahwa jumlah resapan, kecepatan pengisian cadangan, dan jumlah pengambilan sama-sama menentukan.

## Provider

### Google AI Studio — utama

- Voice: Riko.
- File input: naskah-generate-audio/generate-aistudio.md.
- File berisi pasangan Style instructions: dan Text: per bagian narasi.
- Pilih Riko melalui kontrol Voice/Speaker resmi Google AI Studio pada setiap generasi; penyebutan nama di Style instructions bukan pengganti pemilihan melalui UI.
- Bahasa narasi harus disebut secara eksplisit sebagai Bahasa Indonesia.
- Jika antarmuka/model tidak mendukung beberapa pasangan dalam satu generasi, gunakan satu pasangan per generasi dengan voice dan pengaturan dasar yang sama, lalu gabungkan sesuai urutan naskah.

### ElevenLabs — alternatif

- File alternatif: naskah-generate-audio/generate-elevenlabs.md.
- Voice ElevenLabs belum dipilih; file ini menyiapkan narasi dan Audio Tags yang tercantum dalam dokumentasi proyek.
- Jangan menganggap file alternatif ini sebagai keputusan berpindah provider.

## Gerbang Uji Audio

- [ ] Generate sampel dengan voice Riko.
- [ ] Periksa pengucapan Bahasa Indonesia dan istilah teknis.
- [ ] Pastikan suara tidak terlalu cepat atau terlalu dramatis.
- [ ] Dengarkan transisi antarbagian jika audio dibuat terpisah.
- [ ] Jika ada revisi teks atau pelafalan, perbarui file provider tanpa mengubah fakta naskah master.
- [ ] Simpan audio hasil generate di luar repository.
