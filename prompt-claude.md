Buat video animasi 3D menggunakan Blender dengan ketentuan:

- Resolusi: 1920 × 1080 (Full HD, rasio 16:9).
- Frame rate: 24 FPS.
- Durasi: tentukan sesuai kebutuhan proyek.

**Strategi rendering:**

1. Hitung total frame berdasarkan durasi × FPS.
2. Bagi pekerjaan rendering menjadi beberapa bagian berdasarkan rentang frame, bukan memecah file proyek Blender.
3. Pastikan setiap bagian menggunakan pengaturan scene, kamera, pencahayaan, material, dan kualitas render yang konsisten.
4. Simpan hasil setiap bagian secara terpisah dengan nomor frame asli agar urutannya tidak berubah.
5. Gunakan mekanisme pemeriksaan hasil render. Frame yang sudah selesai dan valid tidak perlu dirender ulang.
6. Jika satu bagian gagal, bagian lain yang sudah berjalan harus tetap dilanjutkan. Simpan status dan log setiap bagian agar proses dapat diteruskan hanya dari bagian yang gagal.
7. Jalankan beberapa bagian secara bersamaan hanya jika sumber daya GPU, VRAM, dan CPU mencukupi. Jangan memaksakan paralelisme jika justru memperlambat rendering.
8. Setelah seluruh bagian selesai, periksa kelengkapan frame, urutan, dan duplikasi sebelum penggabungan.
9. Gabungkan seluruh frame menjadi satu video dengan resolusi dan FPS yang benar. Masukkan audio satu kali pada proses pembuatan video final.
10. Verifikasi video akhir dapat diputar, durasinya sesuai, dan tidak ada frame yang hilang.

Jangan menyatakan pekerjaan selesai sebelum seluruh hasil render dan video final berhasil diverifikasi.
