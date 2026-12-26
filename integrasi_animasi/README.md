# Integrasi Animasi

Status: rancangan awal; belum ada kode engine yang digabung atau diubah.

## Tujuan

Folder ini menjadi pusat perencanaan penggabungan kemampuan dari referensi animasi yang sudah disimpan di referensi_github/. Fungsinya adalah menghubungkan pengetahuan, menetapkan pembagian tanggung jawab, mencatat batas lisensi, dan merancang cara Claude memilih kemampuan yang tepat.

Folder ini bukan salinan kedua dari repository sumber. Semua kode, aset, contoh, dan dokumentasi asli tetap berada di referensi_github/ dan tidak ditimpa.

## Keputusan awal

1. Ngonten AI Stickman Studio menjadi calon fondasi engine pertama yang diuji karena sudah menyediakan karakter, rig, ekspresi, lip-sync, dunia 3D, kamera, serta pemeriksaan kontinuitas.
2. Ricks Clips menjadi tolok ukur visual dan quality gate, bukan engine kedua yang otomatis dijalankan bersamaan.
3. Blender Agent Skills menjadi kumpulan teknik tambahan yang dipilih sesuai kebutuhan, bukan 28 skill yang selalu dimuat sekaligus.
4. Oraurus-Yann menjadi referensi desain wajah dan karakter saja sampai batas lisensi serta hak penggunaan setiap aset dipastikan. Kode dan asetnya tidak disalin ke paket integrasi.
5. POV Video Generator tidak menjadi bagian jalur produksi animasi utama.

Keputusan tentang engine utama masih harus dibuktikan melalui prototipe. Jangan mengubah engine produksi hanya berdasarkan pembacaan dokumentasi.

## Isi folder

| File | Fungsi |
|---|---|
| peta-referensi.md | Inventaris kemampuan, bukti yang sudah dibaca, peran, dan status setiap referensi. |
| arsitektur-integrasi.md | Rancangan alur kerja, pembagian modul, kontrak data, dan tahapan prototipe. |
| lisensi-dan-batas-pemakaian.md | Catatan lisensi, atribusi, serta batas penyalinan dan distribusi. |

## Aturan integrasi

- Pertahankan seluruh folder dan arsip asli di referensi_github/.
- Ambil metode atau prinsip yang relevan; jangan mencampur seluruh source code, dependency, renderer, atau struktur file.
- Satu video memilih satu engine render utama. Kemampuan tambahan hanya menjadi modul atau panduan yang memang kompatibel.
- Jangan menganggap skill yang diunggah ke Claude Web otomatis memasang Blender, Node.js, Python, FFmpeg, atau memberi akses ke komputer pengguna.
- Jangan memasukkan kode atau aset ke proyek distribusi sebelum lisensi dan atribusinya diperiksa.
- Jangan menyimpan hasil render, audio, gambar, atau media produksi ke repository. Ikuti aturan penyimpanan proyek.
- Setiap adaptasi harus mencatat sumber, bagian yang diadaptasi, alasan, perubahan yang dibuat sendiri, dan hasil pengujian.

## Urutan kerja

1. Audit mendalam source code dan lisensi dari referensi yang akan dipakai.
2. Tetapkan kontrak karakter, ekspresi, gerakan, timeline, kamera, dan pemeriksaan.
3. Buat prototipe satu karakter dan satu adegan pendek menggunakan satu engine.
4. Bandingkan hasilnya dengan standar visual dan acting yang ditetapkan.
5. Perbaiki kekurangan dan ulangi pemeriksaan.
6. Setelah prototipe terbukti, baru susun skill Director untuk Claude Web dan dokumentasi pemuatan skill.

Tidak ada perubahan pada engine, skill produksi yang sudah ada, atau konfigurasi Claude dalam tahap dokumentasi awal ini.
