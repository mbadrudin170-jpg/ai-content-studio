# Perbandingan Detail Referensi Animasi

| Aspek                | Blender Agent Skills                                            | Ricks Clips Style Shorts                                                | Ngonten AI Stickman Studio                                                 | Oraurus-Yann                                                                      |
| -------------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Tujuan utama         | Keahlian teknis Blender                                         | Shorts karakter 2D di dunia 3D                                          | Produksi cerita animasi dengan tim agen dan konsistensi karakter           | Video toon vertikal dari naskah JSON                                              |
| Teknologi            | Blender 5.2 LTS/5.3, Python, headless tools                     | Remotion + Three.js; studio memakai Blender di belakang layar           | Three.js, React Three Fiber, Remotion, TypeScript                          | WebGL di headless Chromium/Playwright + FFmpeg                                    |
| Karakter             | Mesh 3D, armature, shape keys                                   | Kartu karakter 2D dengan outline tebal                                  | Karakter stickman 2D dalam lingkungan 3D                                   | Karakter toon 3D berbentuk blok dengan preset                                     |
| Wajah                | Shape keys/deformasi mesh; perlu mesh dan bentuk ekspresi nyata | Mata/alis/mulut sederhana; desain standar tidak memakai hidung          | Sistem wajah, ekspresi, lip-sync, dan acting yang dikembangkan di engine   | Preset mata, alis, hidung, mulut, rambut, kacamata, kumis/jenggot, dan ciri wajah |
| Acting               | Keyframe, retarget, bake, loop check                            | Anticipation, action, hold, settle, reaksi                              | Lip-sync, gestur, ekspresi, reaksi, acting per karakter                    | Aksi dasar seperti jalan, lari, duduk, dan emosi preset                           |
| Konsistensi karakter | Membantu rig/mesh dan QA teknis                                 | Banyak bergantung pada aset dan pemeriksaan manual                      | Registry/character bible, model sheet, seed, signature, continuity checker | Preset karakter dan konfigurasi JSON                                              |
| Dunia dan cahaya     | Modeling, material, lighting, NPR, compositing                  | Dunia 3D bergaya lukisan/toon dengan pengukuran visual                  | Set 3D dan kit lingkungan sesuai engine                                    | Set terbatas seperti sawah, kota, kelas, dan studio                               |
| Kamera               | Framing dan safe-area audit                                     | Kamera sinematik dan smooth-camera checks                               | Camera takes dan analis kamera                                             | Beberapa tipe kamera dan parameter framing                                        |
| Audio                | Tidak menjadi fokus utama                                       | Dapat memakai voice dan audio eksternal                                 | Lip-sync dari timing voice; alur produksi audio terpisah                   | Efek lingkungan otomatis; tidak menyediakan suara manusia                         |
| Quality control      | Asset QA, rig checks, loop/render/export checks                 | Gate visual per shot, collision, held pose, warna, kamera, side-by-side | Gates, continuity checker, judge loop, pemeriksaan suara                   | Pemeriksaan still dan validasi JSON                                               |
| Peran integrasi      | Spesialis opsional                                              | Tolok ukur dan quality gate                                             | Calon engine utama untuk diuji                                             | Referensi desain, bukan jalur utama                                               |

## Temuan penting

### Karakter dan wajah

- Stickman Studio memiliki struktur karakter dan acting yang lebih dekat dengan kebutuhan cerita animasi: rig, pose, gaze, grip, mulut, ekspresi, serta modul konsistensi karakter.
- Oraurus-Yann memberi referensi pilihan desain wajah yang lebih beragam, termasuk hidung. Gunakan sebagai bahan analisis desain, bukan izin menyalin source code/aset.
- Blender Facial Shape Keys bekerja pada mesh. Perintah membuat channel ARKit atau viseme hanya menambah nama channel dengan nilai awal nol; bentuk deformasinya tetap harus dibuat dan diuji.
- Ricks Clips sengaja memakai wajah sederhana dan tanpa hidung sebagai bagian dari desain. Jangan menjadikannya satu-satunya acuan bila tujuan karakter membutuhkan wajah lebih lengkap.

### Acting dan lip-sync

- Laporan karakter Stickman/Ricks menguraikan mouth shapes, timing fonem, ekspresi, gestur, anticipation, snap, hold, settle, serta reaksi pendengar.
- Stickman `CODE_README.md` menyebut dukungan `setLipLang('id')` untuk pemetaan ejaan bahasa Indonesia. Ini tetap harus diuji pada voice final, bukan dianggap pasti benar hanya karena tersedia.
- Timing kata harus diambil dari voice final. Jika audio diubah, timing harus dibuat ulang dari audio terbaru.

### Visual dan kamera

- Ricks Clips mengukur pencahayaan, warna, outline, kedalaman, kepadatan set, gerak kamera, dan keterbacaan visual.
- GATE Ricks Clips memeriksa karakter, animasi, kamera, dunia, warna/cahaya, sinkronisasi, dan review frame. Pilih pemeriksaan yang sesuai dan satukan hasilnya; jangan menggandakan gate dengan definisi berbeda.
- Blender NPR bisa menjadi rujukan untuk cel shading/outline pada aset mesh 3D, tetapi tidak otomatis dapat dipasang ke renderer Three.js Stickman.

## Rekomendasi

Uji Stickman Studio sebagai fondasi pertama karena menyediakan lebih banyak bagian workflow produksi dan karakter. Gunakan Ricks Clips untuk mengukur hasil. Panggil Blender hanya ketika ada kebutuhan Blender yang nyata. Gunakan Oraurus-Yann untuk mempelajari pilihan desain wajah, dengan batas lisensi yang berlaku.
