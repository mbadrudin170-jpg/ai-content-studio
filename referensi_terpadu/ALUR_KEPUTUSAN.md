# Alur Keputusan Pemilihan Referensi dan Engine

## Keputusan awal

1. Apakah pekerjaan adalah produksi cerita animasi utama? Mulai dari workflow produksi video yang sudah ada, lalu rencanakan adegan.
2. Apakah dibutuhkan karakter konsisten, acting, lip-sync, dan dunia 3D? Uji jalur Stickman Studio.
3. Apakah target visualnya gaya karakter 2D cut-out dalam dunia 3D seperti Ricks Clips? Gunakan Ricks Clips sebagai tolok ukur dan pilih bagian metodenya yang sesuai; jangan otomatis menjalankan engine kedua.
4. Apakah masalahnya berada pada mesh 3D, skeleton, skinning, shape keys, material, toon shading, atau render Blender? Muat hanya skill Blender spesialis untuk masalah tersebut.
5. Apakah kebutuhan hanya mencari desain wajah yang lebih kaya? Baca katalog dan parameter Oraurus-Yann sebagai referensi. Implementasikan desain orisinal pada engine utama; jangan menyalin aset/kode.
6. Apakah kebutuhan video POV bencana khusus? Itu jalur konten terpisah, bukan bagian dari engine animasi utama.

## Pemilihan skill Blender

| Masalah                                | Skill Blender yang dipertimbangkan                  |
| -------------------------------------- | --------------------------------------------------- |
| Memahami runner dan memilih tool       | `blender-core`                                      |
| Membuat bentuk organik                 | `blender-sculpting`                                 |
| Rigging, skinning, dan deformasi sendi | `blender-character-rigging`                         |
| Ekspresi/viseme pada mesh wajah        | `blender-facial-shapekeys`                          |
| Keyframe, retarget, bake, dan loop     | `blender-animation`                                 |
| Framing dan safe area kamera           | `blender-camera-framing`                            |
| Toon shading dan outline               | `blender-stylized-npr`                              |
| Pencahayaan dan material visual        | `blender-lighting-lookdev`, `blender-pbr-materials` |
| Render dan finishing                   | `blender-rendering`, `blender-compositing`          |
| Pemeriksaan aset                       | `blender-asset-qa`                                  |

Mulai dari satu spesialis yang sesuai. Muat spesialis tambahan ketika tahap pekerjaan benar-benar membutuhkannya. Jangan memuat semua skill sekaligus secara default.

## Urutan prototipe sebelum integrasi kode

1. **Satu karakter:** uji tampak depan dan tiga perempat, bentuk wajah, ekspresi, rambut/pakaian, proporsi, serta keterbacaan pada ukuran video.
2. **Satu adegan 5–10 detik:** uji voice Indonesia, lip-sync dari timing aktual, satu gestur lengkap, reaksi karakter lain, kamera, dan interaksi properti.
3. **Pemeriksaan:** bandingkan dengan acuan visual pada ukuran yang sama; periksa kontinuitas, framing, gerak, audio, dan collision.
4. **Iterasi:** perbaiki temuan yang nyata, render ulang, dan catat aturan/checker yang dapat diulang.
5. **Keputusan:** setelah bukti prototipe tersedia, tetapkan engine utama, fitur yang diadaptasi, kebutuhan Blender, dan skill yang dimuat Claude Web.

## Aturan pemilihan

- Satu video menggunakan satu engine render utama.
- Engine lain menjadi sumber teknik, pembuat aset yang kompatibel, atau referensi penilaian—bukan renderer paralel tanpa kontrak.
- Hasil dari Blender yang hendak dipakai di Three.js harus melalui format ekspor dan pemeriksaan impor yang nyata.
- Skill Claude Web hanya memberi instruksi dan pengetahuan; tidak otomatis memasang runtime, Blender, Node.js, Python, FFmpeg, atau memberi akses ke komputer pengguna.
- Jika tool/dependency tidak tersedia, jelaskan keterbatasan dan jangan mengklaim render atau pengujian selesai.

path: `referensi_terpadu/ALUR_KEPUTUSAN.md`
