# Arsitektur Integrasi Referensi Animasi

## Tujuan

Menggabungkan keahlian dan standar produksi dari beberapa referensi tanpa melebur seluruh source code dan runtime menjadi satu sistem yang rapuh. Folder ini memuat peta dan keputusan; implementasi baru hanya dilakukan setelah prototipe membuktikan kebutuhan dan kompatibilitasnya.

## Alur utama

Permintaan konten
→ Produksi Video Konsisten
→ naskah dan voice final
→ arahan visual/shot list
→ pemilihan engine utama
→ karakter, acting, dunia, kamera, dan audio
→ quality control
→ render final
→ review dan perbaikan.

Peran sumber:

- Stickman Studio: calon fondasi engine dan sistem karakter/acting.
- Ricks Clips: tolok ukur visual dan metode quality control.
- Blender Agent Skills: spesialis teknis Blender sesuai kebutuhan.
- Oraurus-Yann: referensi desain wajah/karakter, dengan batas lisensi.

## Pembagian tanggung jawab

### Animation Director

Mengatur pemilihan teknik dan urutan kerja. Director membaca naskah, format, kebutuhan karakter/lingkungan, lalu memilih skill dan satu engine yang sesuai. Director tidak mengulang isi skill produksi, arahan video, arahan animasi, atau kode animasi yang sudah menjadi pemilik prosedurnya.

### Character System

Stickman menjadi kandidat pemilik character bible. Satu karakter harus memiliki identitas stabil: bentuk tubuh/wajah, warna, rambut, pakaian, aksesori, sifat, prop khas, tangan pemegang prop, seed, ekspresi yang boleh/tidak boleh, dan model sheet.

Peningkatan fitur wajah dapat mencakup mata/pupil, alis, hidung, mulut, kumis/jenggot, aksesori, dan ciri khas sesuai kebutuhan desain. Jangan memaksakan semua fitur ke setiap karakter. Pastikan wajah tetap terbaca pada ukuran output, tampak depan, sudut tiga perempat, dan saat kepala bergerak.

Oraurus-Yann hanya menjadi referensi variasi desain. Implementasi yang dipakai pada engine utama harus dikembangkan secara orisinal dan mengikuti batas lisensinya.

### Acting System

Gerakan utama disusun sebagai kondisi awal, anticipation, action, overshoot bila relevan, hold, dan settle. Setiap gerakan harus memiliki alasan naratif. Karakter pendengar dapat bereaksi, tetapi gerakan tidak boleh sekadar idle acak atau sinkron tanpa tujuan.

### Lip-sync dan waktu

- Naskah final adalah sumber kata yang diucapkan.
- Voice final adalah sumber timing kata.
- Timing minimal berisi token/word, waktu mulai, waktu selesai, dan basis FPS yang jelas.
- Konversi detik ke frame harus konsisten; uji awal/akhir kata, jeda, batas shot, dan frame terakhir.
- Mulut karakter yang tidak berbicara tetap pada ekspresi mendengar, kecuali ada reaksi yang diarahkan.
- Untuk bahasa Indonesia, uji pemetaan lip-sync `setLipLang('id')` pada engine Stickman.
- Jika voice berubah, hasilkan ulang timing dari voice terbaru; jangan menggeser timing lama dengan perkiraan.

### World dan visual

Bangun set sesuai kebutuhan cerita dengan siluet, material, tekstur, foreground/middle/background, pencahayaan, bayangan, haze, dan detail yang membuat lokasi mudah dikenali. Gunakan Ricks Clips untuk tolok ukur perbandingan, bukan daftar efek yang harus dipaksakan ke setiap shot.

### Camera dan editing

Setiap gerakan kamera harus memiliki tujuan: memperkenalkan lokasi, mengikuti aksi, mengungkap objek, atau menekankan emosi. Periksa framing subjek, safe area caption/UI, arah pandang, ruang gerak, kontinuitas antarshot, dan kehalusan lintasan.

### Blender specialists

Skill Blender tidak otomatis kompatibel dengan renderer Three.js/Remotion. Gunakan Blender ketika membutuhkan mesh, rig, shape keys, simulasi, NPR, lighting, render, atau QA aset 3D. Aset yang dipindahkan ke engine utama harus diekspor, diimpor, dan diuji kembali pada target sebenarnya.

### Quality Control

Gabungkan dua jenis pemeriksaan:

1. **Otomatis:** registry/continuity, prop hand, teleport, duplikasi, collision, framing, loop, timing, file/output.
2. **Visual dan audio:** model sheet, frame strip, side-by-side, sound-off test, sinkronisasi kata, keterbacaan aksi, level suara, dan review hasil pada resolusi target.

Setiap hasil harus melaporkan PASS/FAIL beserta bukti atau temuan spesifik. Angka lulus otomatis tidak menggantikan review visual.

## Kontrak data antarlapisan

| Data                  | Sumber kebenaran                     | Aturan                                                                           |
| --------------------- | ------------------------------------ | -------------------------------------------------------------------------------- |
| Ucapan                | naskah final                         | Engine visual tidak boleh menambahkan atau mengubah narasi.                      |
| Audio                 | voice final                          | Timing kata berasal dari audio yang benar-benar digunakan.                       |
| Timing kata           | hasil alignment voice                | FPS, format, dan konvensi frame harus eksplisit.                                 |
| Identitas karakter    | character bible/registry             | Satu definisi karakter dipakai lintas shot dan episode.                          |
| Arahan shot           | arahan-video                         | Kutipan voice identik, aksi, ekspresi, kamera, komposisi, dan kontinuitas.       |
| Gerak/audio pendukung | arahan-video                         | Tidak menduplikasi storyboard; pemicu SFX terikat ucapan mengikuti arahan-video. |
| Implementasi          | source code engine terpilih          | Ikuti struktur dan API aktual engine; contoh referensi bukan API proyek.         |
| Pemeriksaan           | gate/checker dan judge               | Hasil disertai bukti, temuan, dan status.                                        |
| Media final           | penyimpanan lokal di luar repository | Jangan simpan media hasil render ke repository.                                  |

## Prototipe wajib

### Tahap 1 — Character test

Satu karakter dengan beberapa variasi wajah dan ekspresi. Uji konsistensi identitas, model sheet, keterbacaan wajah, serta tampilan saat kepala bergerak dan berputar.

### Tahap 2 — Acting test

Satu adegan 5–10 detik: satu kalimat bahasa Indonesia, lip-sync dari voice final, satu gestur lengkap, satu karakter bereaksi, dan satu gerakan kamera yang bermakna.

### Tahap 3 — Visual/technical review

Periksa frame awal, tengah, akhir, strip gerakan, kamera, collision, kontinuitas, bayangan, pencahayaan, caption safe area, dan audio. Bandingkan dengan referensi pada ukuran yang sama.

### Tahap 4 — Keputusan integrasi

Tetapkan engine, API, format aset, modul yang benar-benar diperlukan, dan skill Claude Web berdasarkan hasil uji. Jangan melakukan perubahan engine produksi sebelum tahap ini.

## Batas lingkungan

Dokumentasi Stickman meminta render pada komputer pengguna, bukan mesin cloud. Karena itu, sebelum memilih jalur render, pastikan perangkat eksekusi memiliki Node.js, FFmpeg, dependency, dan kemampuan render yang dibutuhkan. Claude Web tidak otomatis memiliki akses ke lingkungan tersebut hanya karena skill diunggah.
