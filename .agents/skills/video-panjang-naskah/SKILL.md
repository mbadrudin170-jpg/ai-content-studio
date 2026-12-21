---
name: video-panjang-naskah
description: Wajib digunakan saat menyusun, menulis, atau merevisi naskah voice untuk video panjang.
---

# Skill Naskah Video Panjang

## Tujuan

Menghasilkan naskah panjang yang utuh, akurat, runtut, dan terdengar seperti seseorang sedang berbicara langsung kepada pendengar. Naskah ditujukan untuk didengarkan, bukan sekadar dibaca.

## Sumber dan ketergantungan

- Untuk klaim faktual, wajib gunakan `verifikasi-fakta-dan-sumber` sebelum finalisasi.
- Gunakan `peracikan-ucapan-natural` untuk memeriksa keluwesan ucapan.
- Ikuti alur empat tahap di `AGENTS.md`: selesaikan dan finalkan naskah sebelum arahan video dibuat. Jika naskah direvisi setelah arahan video tersedia, tandai analisis keselarasan tidak berlaku dan perbarui arahan yang terdampak pada tahap revisi.
- Ikuti `AGENTS.md` dan struktur topik repository.

## Perancangan isi

Sebelum menulis, pahami tujuan video, audiens, pertanyaan utama, cakupan, dan kesimpulan yang ingin dicapai. Susun kerangka agar ide berkembang secara bertahap.

Struktur umum yang dapat disesuaikan:
1. Pembuka: kenalkan persoalan, pertanyaan, atau konteks yang membuat penonton memahami alasan topik dibahas.
2. Landasan: jelaskan istilah, latar belakang, dan informasi dasar yang diperlukan.
3. Pembahasan: uraikan gagasan utama dalam urutan logis, satu bagian mengantar ke bagian berikutnya.
4. Pendalaman: gunakan contoh, data, perbandingan, atau penjelasan sebab-akibat yang relevan.
5. Nuansa dan batasan: jelaskan pengecualian, ketidakpastian, atau sudut pandang lain jika penting.
6. Penutup: rangkum inti dan berikan kesimpulan yang tidak melebihi bukti.

Jangan memaksakan struktur ini secara kaku. Sesuaikan dengan bentuk topik dan tujuan video.

## Gaya tutur

- Tulis seolah-olah pembicara sedang menjelaskan kepada seseorang.
- Gunakan bahasa Indonesia yang jelas, alami, dan mudah dipahami melalui suara.
- Hindari gaya artikel, makalah, laporan, ensiklopedia, dan presentasi formal.
- Gunakan pertanyaan, analogi, contoh, dan transisi percakapan bila membantu pemahaman.
- Variasikan panjang kalimat dan paragraf.
- Jelaskan istilah teknis sebelum menggunakannya berulang kali.
- Jangan memakai bahasa gaul, dramatisasi, atau CTA secara otomatis.
- Jangan mengulang gagasan hanya untuk menambah durasi.
- Jangan memotong konteks penting hanya agar naskah lebih singkat.

## Durasi dan ritme

Tidak ada batas durasi baku. Tentukan panjang naskah dari cakupan, kompleksitas, target audiens, tempo bicara, dan kebutuhan visual. Perkirakan durasi dari jumlah kata dan kecepatan bicara yang wajar, termasuk jeda.

Atur ritme dengan variasi kalimat, contoh, pertanyaan, dan jeda. Beri ruang bagi visual untuk menjelaskan sesuatu tanpa narasi yang terus-menerus. Hindari bagian panjang yang monoton atau dipenuhi fakta tanpa penjelasan.

## Akurasi dan kejelasan

- Jangan menambahkan klaim yang tidak didukung sumber.
- Bedakan fakta, opini, interpretasi, hipotesis, dan prediksi.
- Jelaskan periode dan konteks angka atau data.
- Jangan menyederhanakan hingga makna menjadi salah.
- Jika bukti belum cukup, hapus klaim atau nyatakan ketidakpastiannya.
- Gunakan analogi sebagai alat bantu, bukan pengganti fakta.

## File voice

File `naskah-voice.md` hanya berisi kata-kata yang diucapkan:
- tanpa judul, heading, metadata, timestamp, atau label adegan;
- tanpa label pembicara;
- tanpa arahan emosi, tempo, jeda dalam tanda kurung, atau visual;
- tanpa sumber, komentar penulis, musik, efek suara, dan catatan editing.

Gunakan paragraf dan tanda baca sewajarnya. Simpan kerangka, timestamp, dan catatan produksi pada dokumen terpisah.

## Alur kerja

1. Pahami brief, audiens, tujuan, dan batas cakupan.
2. Riset serta verifikasi klaim faktual.
3. Buat kerangka dan urutan pembahasan.
4. Susun naskah dari pembuka hingga kesimpulan.
5. Periksa transisi dan hubungan antarbagian.
6. Uji setiap paragraf dari perspektif pendengar audio.
7. Periksa durasi, pengulangan, istilah, pengucapan, dan jeda.
8. Finalkan teks ucapan saja dan tandai status `NASKAH_FINAL` di catatan kerja di luar file voice.
9. Jangan membuat atau memperbarui arahan video selama naskah masih direvisi. Setelah arahan video dibuat, setiap revisi naskah membatalkan kelulusan analisis keselarasan; perbarui bagian visual yang terdampak dan lakukan audit ulang sebelum generate.

## Pemeriksaan akhir

Naskah harus mudah diikuti tanpa melihat layar, memiliki pembahasan yang cukup dalam, tidak mengulang, tidak terasa seperti artikel, dan tidak menyampaikan klaim melampaui bukti.
