# Memori Proyek video_short

> Diperbarui: 2026-12-23 08:34 WIB (Asia/Jakarta)

### Konvensi Arahan Voice

- Arahan voice wajib disimpan di `<topik>/arahan-voice/`, satu file per situs/AI tool: `arahan-audio-<tool>.md` (mis. `arahan-audio-google-ai-studio.md` atau `arahan-audio-elevenlabs.md`).
- Setiap file memuat header yang menyebut situs/alat, model, format tag, dan naskah yang dihubungkan. Jangan menggabungkan dua situs/AI tool dalam satu file atau satu voice.
- Root topik bukan tempat arahan voice utama. File `arahan-audio.md` lama dipindah ke `arahan-voice/`, diberi nama sesuai tool, dan referensi diperbarui.
- Untuk `madu-tahan-lama`: file voice adalah `arahan-voice/arahan-audio-google-ai-studio.md` (Gemini), dengan 11 paragraf/11 turn dan transkrip sinkron dengan `naskah-voice.md`. `arahan-video.md` disusun ulang dengan 11 adegan mengikuti urutan naskah, termasuk penyimpanan sebelum transisi mitos.
- Catatan sebelum generate madu: kalimat tentang cairan di makam Yuya/Thuya sebagai minyak jarak belum tercantum di `riset-sumber.md`; sumber yang dipakai hanya menyatakan kasus lain berisi zat lain atau jejak kimia. Verifikasi atau ganti kalimat itu sebelum generate.

### Pembagian Dokumen Produksi

Untuk setiap topik, `arahan-video.md` menjadi sumber utama isi dan urutan adegan, storyboard, komposisi, kamera, transisi, serta prompt visual. Dokumen arahan animasi bersifat pelengkap: cukup menjelaskan prinsip dan perilaku gerak objek, tanpa menyalin storyboard, prompt, atau detail visual yang sudah tersedia. Jika terjadi perbedaan, ikuti arahan video. Pola ini diterapkan pada materi Angklung di `video_short/angklung/arahan-video.md` dan `video_short/angklung/arahan-animasi.md`.

### Contoh Kode Animasi

Potongan kode matematis dalam dokumen arahan hanya contoh konsep sampai diuji dan disesuaikan dengan renderer yang benar-benar digunakan. Sebelum integrasi, periksa helper gambar, sistem koordinat, titik pivot, dan kontrak waktu renderer. Contoh fungsi goyangan serta getaran tabung pada arahan animasi Angklung belum merupakan skrip renderer lengkap dan belum diuji; jangan menganggap helper tersebut sudah tersedia di proyek.

### Gerbang Sebelum Generate

Keberadaan naskah dan arahan visual/animasi belum berarti aset visual sudah dibuat atau siap digenerate. Audit keselarasan tahap 3 tetap wajib dilakukan secara terpisah sebelum generate, termasuk kecocokan kutipan voice, cakupan narasi, makna dan urutan adegan, timing, fakta, serta kontinuitas. Status audit Angklung pada dokumen arahan terakhir masih belum dilakukan; jangan menandainya lulus atau memulai generate sebelum audit menghasilkan status LULUS.
