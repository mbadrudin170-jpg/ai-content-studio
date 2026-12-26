# Referensi Terpadu — AI Content Studio

Folder ini adalah pusat peta dan keputusan penggunaan referensi animasi. Sumber asli tetap disimpan di `../referensi_github/`; symlink di folder ini hanya memudahkan akses. Tidak ada source code atau aset dari referensi yang dipindahkan ke sini.

## Sumber referensi

| Referensi                  | Lokasi sumber                                                               | Peran                                                                                                              |
| -------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Blender Agent Skills       | `../referensi_github/blender-agent-skills/blender-skills-main`              | Spesialis teknis Blender: modeling, rigging, wajah 3D, animasi, kamera, shading, rendering, QA.                    |
| Ricks Clips Style Shorts   | `../referensi_github/ricksclips-style-shorts/ricksclips-style-shorts`       | Tolok ukur visual karakter 2D di dunia 3D, prompt produksi, pengukuran, dan quality gate.                          |
| Ngonten AI Stickman Studio | `../referensi_github/ngonten-ai-stickman-studio/ngonten-ai-stickman-studio` | Calon fondasi engine produksi: karakter, acting, lip-sync, dunia 3D, kamera, konsistensi karakter, dan judge loop. |
| Oraurus-Yann               | `../referensi_github/oraurus-yann/oraurus-yann`                             | Referensi desain karakter/wajah dan pipeline toon berbasis JSON; bukan engine utama yang otomatis digabung.        |

Symlink yang dipertahankan: `blender-agent-skills`, `ricksclips-style-shorts`, `ngonten-ai-stickman-studio`, dan `oraurus-yann`.

## Pilih sumber sesuai kebutuhan

| Kebutuhan                                                                | Sumber utama                                                    |
| ------------------------------------------------------------------------ | --------------------------------------------------------------- |
| Membuat Short dengan karakter dan acting ekspresif                       | Stickman Studio                                                 |
| Menjaga identitas karakter lintas adegan/episode                         | Modul konsistensi-karakter Stickman Studio                      |
| Mengukur kualitas visual, gerak, cahaya, dan kamera                      | Ricks Clips                                                     |
| Memperbaiki rig atau membuat karakter mesh 3D                            | Blender Agent Skills                                            |
| Membuat ekspresi/deformasi wajah pada mesh 3D                            | Blender Facial Shape Keys, setelah mesh wajah tersedia          |
| Mencari variasi desain mata, alis, hidung, mulut, rambut, dan ciri wajah | Oraurus-Yann sebagai referensi desain; perhatikan batas lisensi |
| Membuat video POV bencana khusus                                         | Bukan jalur utama integrasi ini                                 |

## Prinsip penggabungan

1. **Satu video, satu engine render utama.** Jangan merender video yang sama sekaligus melalui Remotion/Three.js, Blender, dan WebGL Oraurus tanpa kebutuhan dan kontrak integrasi yang terbukti.
2. **Stickman Studio adalah calon fondasi, bukan keputusan permanen.** Uji satu karakter dan satu adegan terlebih dahulu sebelum mengubah pipeline produksi.
3. **Ricks Clips adalah tolok ukur, bukan engine kedua.** Ambil metode pengukuran, staging, kamera, visual, dan pemeriksaan yang relevan; hindari membuat checker duplikat.
4. **Blender dipanggil sesuai kebutuhan.** Jangan memuat semua 28 skill dalam setiap pekerjaan.
5. **Oraurus-Yann tetap sebagai referensi terpisah.** Jangan menyalin kode atau asetnya ke paket integrasi sebelum hak penggunaan dan distribusi dipastikan.
6. **Jaga sumber kebenaran.** Naskah final menjadi sumber ucapan; voice final menjadi sumber timing kata; character bible menjadi sumber identitas tokoh; shot list menjadi sumber arahan visual.
7. **Sumber asli tidak ditimpa.** Adaptasi harus mencatat sumber, bagian yang dipelajari, perubahan orisinal, batas lisensi, dan hasil pengujian.

## Dokumen di folder ini

- `PERBANDINGAN.md` — perbandingan kemampuan, teknologi, keterbatasan, dan peran.
- `ALUR_KEPUTUSAN.md` — cara memilih engine atau skill sesuai tugas.
- `ARSITEKTUR_INTEGRASI.md` — pembagian lapisan, kontrak data, dan rencana prototipe.
- `LISENSI_DAN_BATAS_PEMAKAIAN.md` — catatan lisensi dan aturan sebelum adaptasi/distribusi.

## Batas audit

Dokumentasi utama dan beberapa implementasi/skill kunci sudah dibaca. Belum seluruh source code, dependency, aset pihak ketiga, dan seluruh tool pada setiap referensi diaudit. Jangan menyatakan integrasi teknis selesai sampai prototipe dan pemeriksaan lisensi selesai.
