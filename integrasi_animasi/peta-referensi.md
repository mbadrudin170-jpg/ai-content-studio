# Peta Referensi Integrasi Animasi

## Ringkasan

Referensi dipakai berdasarkan kepemilikan kemampuan. Sumber asli tetap di referensi_github/; tabel ini hanya menentukan apa yang dipelajari dan bagaimana menggunakannya.

| Referensi | Bukti utama yang sudah dibaca | Peran integrasi | Cara penggunaan |
|---|---|---|---|
| Ngonten AI Stickman Studio | SKILL.md, CODE_README.md, TEAM-template.md, STYLE-BIBLE.md, laporan karakter, README konsistensi karakter, brief faces-and-acting | Calon engine utama untuk prototipe karakter dan adegan | Adaptasi alur karakter, acting, lip-sync, kontinuitas, pembagian tugas, dan checker. Audit lisensi sebelum menyalin kode atau aset. |
| Ricks Clips Style Shorts | SKILL.md, PROMPTS.md, STYLE-BIBLE.md Stickman, STYLE_NUMBERS.md/GATE.md terkait sumber, README puppets | Tolok ukur visual dan standar pemeriksaan | Ambil prinsip pengukuran, staging, pencahayaan, kamera, gerakan, collision check, frame review, dan quality gate. Jangan menjalankan renderer terpisah untuk video yang sama. |
| Blender Agent Skills | README.md, AGENTS.md, blender-core, facial-shapekeys, character-rigging, animation, camera-framing, stylized-npr | Keahlian teknis opsional | Muat spesialis sesuai kebutuhan modeling, rigging, ekspresi 3D, animasi, kamera, toon shading, rendering, dan QA. Jangan memuat semuanya tanpa alasan. |
| Oraurus-Yann | SKILL.md, PANDUAN.md, LISENSI.md, katalog wajah/karakter dan deskripsi parameter | Referensi desain wajah dan karakter | Pelajari variasi mata, alis, hidung, mulut, rambut, dan identitas visual. Implementasi harus dibuat sendiri pada engine utama; jangan menyalin kode/aset sebelum hak penggunaannya jelas. |

## Pemetaan kemampuan

### 1. Karakter dan identitas

Pemilik utama: Stickman Studio.

Bukti penting:
- CODE_README.md menjelaskan sistem karakter, bagian tubuh, wajah, 16 ekspresi, rig, gaze, grip, dan mouth.
- Modul konsistensi-karakter memiliki registry/cast bible, signature tokoh, seed, prop hand, ekspresi yang diizinkan/dilarang, model sheet, dan pemeriksa kontinuitas.
- faces-and-acting-engine.md menjabarkan kebutuhan lip-sync, ekspresi, gestur, serta reaksi karakter.

Tambahan dari Oraurus-Yann hanya menjadi referensi pilihan bentuk fitur wajah. Jangan mengubah model karakter menjadi sistem 3D penuh hanya karena referensi tersebut memiliki fitur wajah lebih lengkap.

### 2. Wajah dan ekspresi

Pembagian:
- Stickman menjadi dasar implementasi wajah dan ekspresi yang berjalan di engine utama.
- Oraurus menjadi referensi desain variasi mata, alis, hidung, mulut, ciri wajah, rambut, serta aksesori.
- Blender Facial Shape Keys hanya digunakan bila karakter benar-benar memakai mesh wajah 3D yang membutuhkan deformasi.

Catatan teknis penting: Blender Facial Shape Keys dapat membuat nama/channel ekspresi, tetapi channel baru bernilai nol sampai bentuk deformasinya benar-benar dibuat. Pembuatan daftar ARKit atau viseme saja tidak otomatis menghasilkan wajah atau ekspresi.

### 3. Acting dan lip-sync

Pemilik utama: Stickman Studio, dengan prinsip pengukuran dari laporan Ricks Clips dan disiplin timing dari kode-animasi.

Kemampuan yang diprioritaskan:
- anticipasi, aksi utama, overshoot, hold, dan settle;
- gestur yang memiliki alasan dalam cerita;
- reaksi pendengar, bukan hanya karakter yang sedang berbicara;
- bentuk mulut berdasarkan fonem dan timing kata dari voice final;
- ekspresi berubah pada beat yang disengaja;
- gerakan tidak acak pada setiap frame.

Untuk bahasa Indonesia, CODE_README.md Stickman menyebut setLipLang('id') sebelum penggunaan lipTrack/lipAt. Ini harus diuji pada voice Indonesia yang benar-benar dipakai.

### 4. Dunia, pencahayaan, dan gaya visual

Pemilik engine: Stickman Studio sebagai calon basis. Tolok ukur: Ricks Clips.

Ricks Clips menekankan karakter cut-out 2D dalam dunia 3D yang kaya detail, pencahayaan yang membangun suasana, material/tekstur, depth, shadow, foreground, dan kamera yang bermakna. Gunakan pengukuran dan perbandingan frame untuk menemukan kekurangan; jangan hanya menambahkan efek dekoratif.

Blender dapat dipakai untuk membuat atau memperbaiki aset 3D tertentu jika memang dibutuhkan. Jangan menjadikan Blender wajib untuk setiap adegan sebelum pipeline dan lingkungan render terbukti.

### 5. Kamera, efek, dan pemeriksaan

- Stickman: staging, camera takes, frame gates, dan continuity checker.
- Ricks Clips: pemeriksaan framing, smooth camera, held pose, collision/pass-through, warna tanah, side-by-side, dan gate kualitas per shot.
- Blender Agent Skills: camera framing, rendering, compositing, stylized NPR, asset QA, dan simulasi sebagai spesialis tambahan.

Gabungkan hasil pemeriksaan yang sejenis pada satu laporan. Jangan membuat dua gate yang memeriksa hal sama dengan definisi berbeda tanpa alasan.

## Prinsip keputusan

| Kategori | Makna |
|---|---|
| Dipakai sebagai fondasi | Menjadi sumber implementasi utama setelah audit kompatibilitas dan lisensi. |
| Diadaptasi | Prinsip atau metode dipakai, tetapi implementasi mengikuti engine utama. |
| Tolok ukur | Dipakai untuk membandingkan hasil dan memeriksa kualitas. |
| Referensi desain | Dipakai untuk ide visual; kode/aset tidak otomatis boleh disalin. |
| Terpisah | Memiliki genre, tujuan, atau runtime berbeda dan tidak dimuat dalam jalur utama. |

## Bagian yang belum diaudit mendalam

Pembacaan saat ini berfokus pada dokumentasi utama, skill utama, beberapa laporan analisis, dan spesialis Blender yang paling relevan. Belum seluruh source code, dependency, aset, lisensi pihak ketiga, serta semua skrip dari setiap referensi diperiksa satu per satu.

Jangan mengklaim integrasi teknis selesai sebelum audit lanjutan dan prototipe berhasil.
