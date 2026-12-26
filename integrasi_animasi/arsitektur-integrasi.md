# Arsitektur Integrasi Animasi

## Tujuan desain

Menggabungkan keahlian produksi tanpa menggabungkan semua engine. Director menentukan kebutuhan video, memilih satu engine utama, lalu memuat panduan atau spesialis yang relevan pada tahap yang tepat.

## Alur tingkat tinggi

Permintaan konten
→ Produksi Video Konsisten
→ Animation Director
→ Naskah final dan voice final
→ Rencana adegan serta shot
→ Engine animasi utama
→ Pemeriksaan karakter, acting, kamera, dunia, dan audio
→ Render
→ Review dan perbaikan
→ Persetujuan hasil.

Komponen referensi:
- Stickman Studio: calon engine utama dan implementasi karakter/acting.
- Ricks Clips: referensi visual, metode pengukuran, serta quality gate.
- Blender Agent Skills: spesialis teknis yang dipanggil saat kebutuhan Blender nyata.
- Oraurus-Yann: referensi desain karakter dan wajah, bukan runtime atau source code yang otomatis digabung.

## Pembagian lapisan

### 1. Animation Director

Tanggung jawab:
- membaca jenis konten, format, durasi, naskah, dan kebutuhan visual;
- menentukan apakah video memakai jalur animasi Stickman atau jalur lain yang sudah tersedia;
- memilih kemampuan berdasarkan masalah yang benar-benar muncul;
- mengatur urutan kerja dan memastikan satu engine render menjadi sumber hasil;
- mencatat keputusan, kekurangan, dan bukti pemeriksaan.

Director tidak membuat ulang seluruh prosedur yang sudah dimiliki skill produksi, arahan-video, arahan-animasi, dan kode-animasi. Director hanya mengarahkan pemakaian skill pemilik.

### 2. Character System

Stickman menjadi dasar registry karakter. Pertahankan satu definisi per karakter untuk:
- identitas, proporsi, bentuk tubuh, wajah, rambut, pakaian, dan aksesori;
- karakteristik ekspresi dan kepribadian;
- properti khas dan tangan yang memegangnya;
- seed atau parameter yang menjaga variasi gerak;
- ekspresi yang diizinkan dan dilarang;
- model sheet sebagai bukti tampilan.

Peningkatan sistem wajah harus dirancang sebagai kemampuan opsional dan konsisten dengan gaya visual. Kandidat fitur: mata dan pupil, alis, mulut, hidung, telinga, kumis/jenggot, serta ciri khusus. Jangan memaksakan semua fitur ke setiap karakter; buat sesuai kebutuhan desain dan keterbacaan pada ukuran video.

Sebelum mengubah struktur karakter, pastikan renderer mampu menampilkan fitur dari depan dan sudut tiga perempat, serta fitur tidak berubah posisi atau hilang saat karakter bergerak.

### 3. Acting dan ekspresi

Gunakan sistem pose/keyframe yang memiliki:
- kondisi awal;
- anticipasi;
- aksi utama;
- overshoot bila sesuai;
- hold atau reaksi;
- settle kembali.

Setiap gestur dan reaksi harus memiliki alasan pada adegan. Hindari idle movement yang terus-menerus dan gerak acak per frame. Perbedaan karakter harus terlihat melalui timing, pose, ekspresi, serta reaksi, bukan sekadar mengganti warna.

### 4. Lip-sync dan sumber waktu

Sumber kebenaran kata adalah naskah final dan voice final. Timing kata harus berasal dari voice yang benar-benar dipakai untuk render.

Kontrak minimum:
- simpan kata, waktu mulai, dan waktu selesai;
- tetapkan FPS dan aturan konversi detik ke frame;
- pastikan batas frame tidak hilang atau dobel;
- petakan fonem/bentuk mulut sesuai bahasa;
- tutup mulut ketika karakter selesai berbicara;
- jangan menggerakkan mulut karakter yang tidak berbicara kecuali ada reaksi yang memang diarahkan.

Untuk bahasa Indonesia, uji setLipLang('id') pada engine Stickman sebelum dianggap siap. Jika voice diubah, buat ulang timing dari voice final; jangan menggeser timing lama dengan perkiraan aritmetika.

### 5. World, lighting, dan visual style

Bangun dunia dan aset sesuai kebutuhan cerita:
- geometri dan siluet yang mudah dikenali;
- foreground, middle ground, background;
- material dan tekstur yang memiliki karakter;
- pencahayaan utama, fill, bayangan, haze, dan efek praktis;
- integrasi karakter dengan cahaya dan bayangan lingkungan.

Gunakan Ricks Clips sebagai tolok ukur visual yang dapat diukur. Bedakan keluarga gaya visual yang dipakai; jangan mencampur toon outline, PBR, warna, dan finishing secara acak.

### 6. Kamera dan editing

Kamera ditentukan oleh tujuan beat:
- siapa yang harus dilihat;
- apa informasi yang perlu terbaca;
- sudut yang mendukung emosi atau relasi;
- gerakan kamera dan titik tiba;
- ruang aman caption/UI;
- kesinambungan ruang saat berpindah shot.

Gerakan kamera tidak digunakan untuk menutupi acting atau komposisi yang lemah. Periksa frame awal, tengah, batas shot, dan akhir.

### 7. Blender specialists

Panggil skill Blender hanya jika kebutuhan memang berupa pekerjaan Blender:
- blender-core: lingkungan, runner, dan alur alat;
- blender-sculpting: bentuk organik;
- blender-character-rigging: skeleton, skinning, dan deformasi;
- blender-facial-shapekeys: ekspresi dan viseme pada mesh wajah;
- blender-animation: keyframe, retarget, bake, dan loop;
- blender-camera-framing: framing dan safe area;
- blender-stylized-npr: toon shading dan outline;
- blender-lighting-lookdev / blender-rendering / blender-compositing: look, render, finishing;
- blender-asset-qa: pemeriksaan aset.

Jangan memuat seluruh daftar secara default. Skills Blender ini bukan otomatis kompatibel dengan engine Three.js/Remotion; hasilnya perlu diekspor dan diverifikasi sebelum dipakai pada engine utama.

### 8. Quality Control

Gunakan dua lapisan yang saling melengkapi:
1. Pemeriksaan teknis/otomatis: kontinuitas karakter, duplikasi, teleport, pergantian prop, collision, framing, batas shot, loop, dan file output.
2. Review visual/audio: strip frame, model sheet, sinkronisasi kata, keterbacaan aksi tanpa suara, keseimbangan audio, serta perbandingan dengan referensi.

Ricks Clips GATE.md adalah referensi pemeriksaan yang rinci. Pilih item yang relevan dengan gaya dan adegan; setiap pengecualian harus punya alasan. Laporan harus menyebut PASS/FAIL dan bukti, bukan hanya "terlihat bagus".

## Kontrak antarbagian

| Data/hasil | Pemilik | Ketentuan |
|---|---|---|
| Naskah ucapan | naskah.md / naskah-voice.md sesuai pola proyek | Hanya kata yang diucapkan; tidak ditulis ulang oleh engine visual. |
| Voice final | file audio final di luar repository | Sumber timing kata dan pemeriksaan pengucapan. |
| Timing kata | hasil alignment dari voice final | Format kata, mulai, selesai; FPS dan batas frame eksplisit. |
| Character bible | registry karakter | Identitas dan signature stabil di semua episode. |
| Shot list | arahan-video.md | Kutipan voice identik, aksi, kamera, komposisi, kontinuitas, dan batasan fakta. |
| Arahan gerak/audio pendukung | arahan-animasi.md | Tidak mengulang storyboard; mengikuti pemicu SFX yang ditetapkan arahan-video. |
| Data animasi | file timeline/stage/takes/set/look engine | Struktur mengikuti engine aktual, bukan menyalin nama file contoh secara buta. |
| Hasil pemeriksaan | laporan gate dan judge | Menyertakan bukti visual/angka dan daftar perbaikan. |
| Media final | penyimpanan lokal di luar repository | Repository menyimpan dokumentasi/kode teks sesuai aturan proyek, bukan media hasil render. |

## Rencana prototipe

### Tahap A — Satu karakter

Buat satu karakter uji yang punya tampilan dasar dan variasi wajah. Uji:
- tampak depan dan tiga perempat;
- mata, alis, hidung, mulut, dan telinga bila desain membutuhkannya;
- ekspresi netral, senang, marah, takut, terkejut, sedih;
- konsistensi bentuk dan pakaian antarpose;
- keterbacaan wajah pada resolusi target.

### Tahap B — Satu adegan pendek

Buat adegan 5–10 detik yang berisi:
- satu kalimat voice Indonesia;
- lip-sync berdasarkan timing dari voice final;
- satu gestur dengan anticipasi, aksi, hold, dan settle;
- satu karakter lain memberi reaksi;
- satu gerakan kamera yang memiliki tujuan;
- properti yang disentuh/dipegang tanpa menembus tangan atau tubuh.

### Tahap C — Review terukur

Bandingkan render dengan standar Ricks Clips pada ukuran yang sama. Periksa wajah, acting, camera, world, lighting, shadow, collision, timing, caption safe area, dan audio. Jalankan beberapa putaran perbaikan, lalu catat masalah yang berulang sebagai aturan/checker.

### Tahap D — Keputusan engine

Baru setelah hasil prototipe terbukti:
- putuskan apakah Stickman tetap menjadi engine utama;
- putuskan fitur wajah mana yang perlu diimplementasikan;
- tentukan apakah Blender diperlukan untuk aset tertentu;
- catat metode yang diadaptasi dan pengujian kompatibilitas;
- buat skill Director Claude Web yang hanya merutekan pekerjaan dan membaca referensi relevan.

## Hal yang belum boleh diasumsikan

- Skill terpasang tidak berarti dependency atau aplikasi terpasang.
- Blender Skill tidak otomatis mengendalikan renderer Three.js/Remotion.
- Shape key kosong tidak sama dengan ekspresi wajah yang selesai.
- Kode yang berjalan pada satu engine tidak otomatis dapat dipindahkan ke engine lain.
- Lolos pemeriksaan otomatis tidak menggantikan review visual dan audio.
- Rancangan ini belum menjadi implementasi sampai prototipe diuji.
