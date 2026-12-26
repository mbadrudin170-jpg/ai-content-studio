# Arahan Animasi — Gajah Mada dan Sumpah Palapa (Shorts)

## Tujuan dan batas dokumen

Dokumen ini mengatur musik latar, ambience, SFX, sinkronisasi, dan mixing untuk video sekitar dua menit. Arahan visual, storyboard, prompt, dan gerakan kamera berada di \`arahan-video.md\`.

Audio narasi final adalah jalur utama. Seluruh elemen audio lain harus mendukung dan tidak boleh menutupi ucapan.

## Musik latar

Arah musik: instrumental bernuansa Nusantara modern, memadukan warna bunyi gamelan secara ringan dengan tekstur ambient/electronic yang halus. Musik adalah interpretasi modern, bukan rekonstruksi musik Jawa abad ke-14.

- Suasana: historis, reflektif, penuh rasa ingin tahu, dan sedikit misterius.
- Tempo awal yang disarankan: 70–80 BPM; sesuaikan agar narasi tetap dominan.
- Gunakan satu tema musik yang konsisten. Variasi dilakukan melalui intensitas dan lapisan instrumen, bukan pergantian genre mendadak.
- Mulai musik pada awal video atau sedikit sebelum narasi pertama.
- Musik berjalan di bawah narasi dengan ducking/automation.
- Hindari hentakan trailer, klimaks perang, atau musik kemenangan berlebihan.
- Mulai turunkan intensitas pada kalimat "Gajah Mada memang tokoh penting Majapahit". Pertahankan musik sangat pelan selama kalimat terakhir, lalu fade-out setelah voice-over selesai.
- Sisakan tail musik sekitar 1–2 detik setelah voice-over berakhir.

## Alur musik

| Bagian narasi | Arahan |
|---|---|
| Hook dan identitas | Lembut, membangun rasa ingin tahu. |
| Pararaton, tahun, dan makna sumpah | Tenang dan informatif; sisakan ruang untuk penekanan dua tahun yang berbeda. |
| Sepuluh nama wilayah | Sedikit lebih terbuka, tetapi tidak terlalu ramai saat nama-nama dibacakan. |
| Ekspansi dan hubungan politik | Intensitas sedang, ritme terasa tetapi tetap terkendali. |
| Pasunda-Bubat dan perbedaan sumber | Reflektif dan serius, bukan musik perang. |
| Akhir jabatan dan hidup | Turunkan intensitas, beri ruang pada ketidakpastian. |
| Wajah dan penutup | Tenang dan sederhana; kalimat akhir menjadi fokus. |

Perubahan intensitas mengikuti audio final, bukan durasi perkiraan tiap bagian.

## Ambience

- Default tanpa ambience kontinu.
- Gunakan ambience sangat halus dan hanya bila sesuai dengan visual, misalnya udara terbuka pada lanskap.
- Jangan menambahkan keramaian istana, pertempuran, hujan, atau suasana lokasi yang tidak terlihat dalam visual.
- Matikan ambience otomatis dari generator bila tidak diminta.
- Jangan membuat ilustrasi AI terdengar seperti rekaman suara asli abad ke-14.

## Efek suara (SFX)

SFX tidak wajib pada setiap adegan. Gunakan hanya jika memperjelas aksi visual.

| Pemicu visual | SFX | Batas penggunaan |
|---|---|---|
| Tampilan keraton | Satu aksen gong lembut | Jangan terlalu megah. |
| Manuskrip dibuka atau ditutup | Gesekan lembaran yang halus | Hanya bila gerakannya tampak. |
| Peta atau perpindahan antarpulau | Aksen perkusi rendah atau whoosh lembut | Hindari suara kapal yang terlalu spesifik. |
| Pergantian sumber Pararaton, Carita Parahyangan, dan Kidung Sunda | Gesekan lembaran/transisi halus | Jangan gunakan bunyi pertempuran atau jeritan. |
| Penutup | Resonansi lembut atau tanpa SFX | Jangan gunakan efek abstrak yang tidak jelas. |

Aturan umum:
- SFX harus singkat, tidak berulang tanpa alasan, dan tidak lebih menonjol daripada voice-over.
- Jangan menambahkan suara yang menyiratkan aksi di luar visual atau naskah.
- Catat timecode aktual ketika editing, bukan berdasarkan perkiraan.

## Sinkronisasi

1. Letakkan audio voice-over final sebagai track utama.
2. Susun visual mengikuti perubahan gagasan, jeda, dan tekanan narasi.
3. Tambahkan musik setelah level voice-over stabil; gunakan ducking saat narator berbicara.
4. Letakkan SFX hanya pada aksi visual yang benar-benar terlihat.
5. Jangan menentukan timecode sebelum audio final tersedia.
6. Saat sepuluh nama wilayah dibacakan, kurangi kepadatan musik agar setiap nama terdengar jelas.
7. Pada bagian Pasunda-Bubat, jangan membangun klimaks audio yang lebih tegas daripada tingkat kepastian sumber.
8. Pada kalimat penutup, musik tetap pelan sampai voice-over selesai, lalu fade-out dengan tail sekitar 1–2 detik.

## Mixing

Urutan prioritas: voice-over, musik, SFX, lalu ambience.

- **Voice-over:** paling jelas dan paling depan. Hindari clipping, distorsi, atau perubahan volume mendadak.
- **Musik:** mulai sebagai acuan sekitar 18–20 dB di bawah rata-rata level voice-over. Turunkan lagi bila kata atau konsonan sulit dipahami.
- **SFX:** mulai sekitar 22–26 dB di bawah rata-rata level voice-over. Sesuaikan frekuensi agar tidak menutupi ucapan.
- **Ambience:** jika digunakan, letakkan jauh di bawah narasi dan musik; default dimatikan.
- Gunakan ducking/automation saat musik lebih padat.
- Periksa hasil melalui speaker ponsel dan headphone pada volume normal.
- Kejelasan informasi lebih penting daripada intensitas musik.

## Pemeriksaan audio sebelum ekspor

- [ ] Durasi voice-over mendekati dua menit tanpa pemotongan kalimat.
- [ ] Musik tidak menutupi kata pertama atau daftar nama wilayah.
- [ ] Musik tidak berhenti sebelum kalimat terakhir selesai.
- [ ] Fade-out selesai setelah voice-over, dengan tail yang wajar.
- [ ] Tidak ada SFX tanpa pemicu visual.
- [ ] Bagian Pasunda-Bubat tidak diberi dramatisasi audio berlebihan.
- [ ] Tidak ada ambience otomatis yang tidak diperlukan.
- [ ] Voice-over jelas melalui speaker ponsel dan headphone.
- [ ] Tidak ada clipping, distorsi, desis mengganggu, atau lonjakan volume.
- [ ] Audio final disimpan secara lokal di luar repository.

## Catatan

File ini hanya mengatur musik, ambience, SFX, sinkronisasi, dan mixing. Kutipan dan timing harus dicocokkan dengan audio hasil generate, bukan hanya naskah tertulis.