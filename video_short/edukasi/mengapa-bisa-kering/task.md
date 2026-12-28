# Peta Task Produksi — Mengapa Bisa Kering

## Identitas Konten

- Topik: Mengapa Bisa Kering
- Kategori utama: Fenomena alam dan ilmu pengetahuan
- Format: YouTube Shorts mandiri, vertikal 9:16
- Folder: video_short/edukasi/mengapa-bisa-kering
- Terakhir diperbarui: 28 Desember 2026 (Asia/Jakarta)
- Status keseluruhan: BELUM SIAP GENERATE VIDEO FINAL — INPUT TTS SUDAH SIAP DIGENERATE DAN AUDIT DOKUMEN T06–T08/T16 LULUS; AUDIO DAN ASET AKTUAL BELUM DIUJI.
- Task berikutnya: generate sampel TTS di Google AI Studio dengan memilih Riko melalui kontrol Voice/Speaker, lalu dengarkan dan audit kualitas audio. Setelah itu periksa aset aktual sebelum pemeriksaan pra-generate.
- Hambatan: audio TTS belum dibuat/didengarkan; aset visual sumur kering dan penampang 2.5D belum tersedia atau belum terverifikasi. Timing, sinkronisasi final, dan generate video menunggu kedua hal tersebut.

## Brief Singkat

- Tujuan: menjelaskan mengapa sumur masih bisa kering meskipun hujan deras.
- Sudut cerita: air hujan tidak otomatis mengisi cadangan air tanah atau langsung menjangkau sumur.
- Pesan utama: hasilnya dipengaruhi jumlah air yang meresap, kecepatan pengisian cadangan melalui tanah/batuan, dan jumlah air tanah yang diambil.
- Batas fakta: jangan menyatakan semua air hujan gagal meresap, semua sumur kering disebabkan pemompaan, atau semua akuifer memiliki laju pengisian yang sama. Jangan membuat klaim lokal tanpa data.
- Arah visual: footage hujan dan limpasan, dipadukan dengan satu penampang bawah tanah 2.5D yang konsisten untuk menjelaskan infiltrasi, lapisan tanah/batuan, cadangan air tanah, sumur, pompa, dan muka air. Semua penampang harus diberi label ILUSTRASI/SKEMA PENJELASAN.
- Batas produksi: dokumen storyboard dan arahan animasi bukan bukti aset atau media sudah dibuat. Jangan generate video final sebelum audio TTS dan aset aktual diperoleh serta diperiksa; lakukan pemeriksaan pra-generate setelah seluruh dokumen lulus.

## Status Task

| ID | Task | Status | Bukti / pekerjaan tersisa |
|---|---|---|---|
| T00 | Struktur folder dan task | SELESAI | Struktur folder topik tersedia. |
| T01 | Brief dan sudut cerita | SELESAI | Brief mengikuti hook hujan deras dan sumur yang tetap kering. |
| T02 | Riset dan verifikasi fakta | SELESAI | S-01–S-04 dibuka ulang pada 28 Desember 2026. K-01–K-03 didukung dengan batasan yang dicatat di riset-sumber.md. |
| T03 | Kerangka cerita | SELESAI | Enam bagian cerita mengikuti naskah master di kerangka.md. |
| T04 | Naskah master | NASKAH_FINAL | Naskah tentang hujan deras dan sumur kering dipertahankan setelah putaran riset tambahan; tidak ada pengayaan tambahan yang layak. |
| T05 | Voice dan konsep audio | SELESAI | Riko, Google AI Studio, dipilih sebagai voice utama kanal. Sampel khusus naskah ini belum digenerate/didengarkan. |
| T06 | Input TTS provider | SELESAI — AUDIT TEKS LULUS | Enam bagian ucapan pada kedua provider sama persis dengan enam bagian naskah.md dan urutannya terjaga. Google AI Studio memiliki enam pasangan Style instructions/Text dengan baris kosong setelah setiap label sesuai format skill; seluruh style berbahasa Inggris dan eksplisit menetapkan narasi Bahasa Indonesia. ElevenLabs memakai enam tag style inline ([curious], [thoughtful], [intrigued], [peaceful]) sesuai dokumentasi tag proyek. Skill audio-voice-over, dokumentasi tag proyek, serta dokumentasi resmi Gemini TTS dan ElevenLabs sudah diperiksa. Audio belum digenerate atau diuji dengar. |
| T07 | Storyboard dan arahan visual | SELESAI — AUDIT DOKUMEN LULUS | Enam adegan, kutipan, urutan, hook visual, batas klaim, dan subtitle sudah diperiksa. Semua kutipan cocok persis dengan naskah dan kedua file TTS. Aset aktual, lisensi, kredit, dan crop belum diverifikasi. |
| T08 | Arahan gerak dan audio pendukung | SELESAI — AUDIT DOKUMEN LULUS | Arahan gerak 2.5D, musik, ambience, SFX, sinkronisasi, dan mixing sudah diperiksa sebagai dokumen. Uji gerak, audio, timing, dan mixing aktual menunggu TTS serta aset final. |
| T16 | Metadata dan caption | SELESAI UNTUK DRAF | Tiga kandidat judul, dua deskripsi, sepuluh tag, hashtag, kategori Pendidikan, playlist Edukasi, dan batas klaim sudah diaudit. Caption terdiri dari 49 unit, setiap unit maksimal empat kata, dan urutan kata cocok persis dengan naskah. Timing final menunggu audio. |

## File yang menjadi sumber kerja

- naskah.md — sumber ucapan dan fakta.
- riset-sumber.md — bukti dan batas klaim.
- kerangka.md — urutan dan fungsi cerita.
- konsep-audio.md — keputusan voice dan arahan pembawaan.
- naskah-generate-audio/generate-aistudio.md — input TTS utama.
- naskah-generate-audio/generate-elevenlabs.md — input alternatif.
- generate-video/arahan-video.md — storyboard.
- generate-video/arahan-animasi.md — gerak dan audio pendukung.
- aset-visual.md — shortlist media dan catatan lisensi.
- caption-draf.md — pemenggalan caption sementara.
- metadata-publikasi.md — metadata publikasi.

## Urutan pekerjaan tersisa

1. Generate sampel TTS di Google AI Studio dengan memilih Riko melalui kontrol Voice/Speaker. Jika multi-pasangan style-text tidak didukung, buat enam generasi terpisah dengan pengaturan dasar dan voice yang sama.
2. Dengarkan seluruh audio; periksa pelafalan, tempo, jeda, kelengkapan narasi, dan kualitas suara. Revisi input hanya jika hasil dengar menunjukkan masalah.
3. Periksa dan siapkan aset hujan, limpasan, pompa, visual sumur kering, serta penampang 2.5D. Validasi isi frame, crop 9:16, lisensi, kredit, dan kesesuaian konteks.
4. Audit sinkronisasi storyboard dan arahan animasi terhadap audio serta aset aktual; tentukan timing hanya setelah audio final tersedia.
5. Finalisasi caption dan timing dari audio final, lalu jalankan pemeriksaan pra-generate untuk narasi, aset, hak penggunaan, orientasi, subtitle, gerak, musik, ambience, SFX, dan mixing.
6. Setelah seluruh gerbang lulus, generate video dan periksa hasil render secara visual serta audio.
7. Evaluasi Analytics setelah publikasi; jangan mengarang metrik yang belum tersedia.

## Catatan sinkronisasi — 28 Desember 2026

- Naskah master dan riset tidak diubah. Naskah tetap memiliki enam segmen: hook, konteks, reveal, eskalasi, bukti, dan penutup.
- Riset S-01–S-04 mendukung tiga mekanisme utama: perbedaan infiltrasi/recharge dan pergerakan air tanah (K-01), limpasan pada permukaan kedap (K-02), serta penurunan muka air akibat pengambilan yang melampaui pengisian kembali (K-03).
- generate-aistudio.md dan generate-elevenlabs.md telah diaudit terhadap skill audio-voice-over dan dokumentasi provider: teks ucapan keduanya sama persis dengan naskah master. Format Google AI Studio diperbaiki dengan baris kosong setelah setiap label Style instructions: dan Text:. Voice utama tetap Riko; ElevenLabs tetap alternatif dan voice-nya belum dipilih. Instruksi Google AI Studio ditulis dalam bahasa Inggris dan menetapkan bahasa narasi Indonesia; ElevenLabs memakai tag [curious], [thoughtful], [intrigued], dan [peaceful].
- konsep-audio.md diperbarui agar istilah dan delivery sesuai topik sumur kering; referensi lama tentang pencemaran dihapus dari arahan pembawaan.
- caption-draf.md diperbarui dengan pemenggalan maksimal empat kata per tampilan; timing belum ditentukan.
- metadata-publikasi.md diperbarui dengan judul, deskripsi, tag, hashtag, dan teks sampul yang sesuai dengan hook serta tiga mekanisme utama.
- aset-visual.md dibersihkan dari rencana lama tentang sungai kering, siklus air global, dan pencemaran. Kandidat yang tersisa adalah hujan di aspal, limpasan jalan, aktivitas pompa, dan referensi diagram air tanah. Aset sumur kering dan penampang 2.5D tetap merupakan kebutuhan yang belum terpenuhi.
- arahan-video.md telah lulus audit kutipan terhadap naskah dan kedua input TTS; arahan-animasi.md telah lulus audit kelengkapan dokumen. Audio, gambar, animasi, dan video belum digenerate dalam pekerjaan ini.
- T06 lulus untuk audit dokumen input TTS; format label Google AI Studio telah dikoreksi sesuai skill; T07 lulus untuk audit storyboard dan kesesuaian kutipan; T08 lulus untuk audit dokumen animasi; T16 lulus untuk draf metadata/caption. Kelulusan dokumen tidak berarti audio, aset, atau video telah dibuat dan diuji.
