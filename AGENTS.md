# AGENTS.md

Ini adalah instruksi global untuk agen yang bekerja di repositori `video_short`. Aturan ini berlaku untuk seluruh direktori dan semua naskah video pendek (short-form video) yang dibuat di repo ini.

## Tujuan Repositori

Repositori ini digunakan untuk pengelolaan dan pembuatan banyak naskah video pendek (short-form video) dalam berbagai topik. Naskah disimpan dalam format Markdown.

## Aturan Global (Berlaku Seluruh Repo)

1. Sebelum melakukan tugas apa pun terkait repositori, baca `AGENTS.md` pada root dan setiap `AGENTS.md` yang berlaku di direktori induk atau direktori target.
2. Jika file `AGENTS.md` tidak ditemukan atau gagal dibaca, laporkan dan hentikan pekerjaan yang bergantung padanya.
3. Jangan mengandalkan ingatan atau menganggap file sudah dibaca.
4. Semua komunikasi — termasuk naskah video, ide, diskusi, dan balasan kepada pengguna — harus selalu dalam Bahasa Indonesia. Jangan menggunakan bahasa Inggris.
5. Semua pesan commit harus dalam Bahasa Indonesia, satu baris, singkat dan jelas.
6. Setiap naskah video disusun dalam Bahasa Indonesia, satu pembicara (solo), target audiens umum, durasi under 1 menit, kecuali terdapat instruksi lain dari pengguna.
7. Jangan melakukan commit tanpa persetujuan dari pengguna.
8. Sebelum mengedit atau menambah sebuah file, wajib memuat skill yang relevan dengan tugas tersebut terlebih dahulu.
9. AI dilarang berhalusinansi dan dilarang berasumsi. Hanya tulis atau ubah berdasarkan informasi yang tertulis dalam file yang ada, atau instruksi eksplisit dari pengguna.
10. Setiap naskah wajib mengikuti gaya tutur alami: tulis seolah-olah pembicara sedang berbicara langsung kepada pendengarnya, bukan membacakan artikel, laporan, atau tulisan formal.
11. Saat menulis atau merevisi naskah, wajib terapkan `.agents/skills/peracikan-ucapan-natural/SKILL.md` bersama `.agents/skills/video-short-naskah/SKILL.md`. Jangan hanya mengandalkan tata bahasa; uji hasilnya dari sudut pandang pendengar yang hanya mendengar suara.

## Penggunaan Skill

- Untuk tugas ide, konsep, naskah, storyboard, prompt adegan AI, perencanaan voice-over/audio, subtitle, atau timeline editing, baca dan ikuti `.agents/skills/video-short-naskah/SKILL.md` sebelum bekerja.
- Untuk setiap tugas yang menghasilkan atau merevisi narasi, dialog, voice-over, atau kalimat yang akan diucapkan, baca dan ikuti `.agents/skills/peracikan-ucapan-natural/SKILL.md` bersama skill naskah.
- Untuk klaim faktual, angka, data, sejarah, sains, keuangan, atau informasi pengetahuan umum, gunakan juga `.agents/skills/verifikasi-fakta-dan-sumber/SKILL.md`.
- Gunakan skill tersebut sebagai panduan perencanaan produksi berbasis teks. Batas repositori tetap berlaku: jangan membuat atau merender video, animasi, gambar, audio, atau media lain.

## Konvensi Naskah (Global)

- Judul naskah ditulis di bagian atas file sebagai heading (`# Judul`).
- Struktur naskah: Pembuka → Isi → Penutup.
- Tandai waktu (timestamp) untuk setiap adegan jika diperlukan.
- Gunakan Bahasa Indonesia yang baik dan benar, tetapi jangan mengorbankan kealamian bahasa lisan demi gaya formal.
- Setiap topik video disimpan dalam direktori sendiri atau file Markdown terpisah dengan nama yang jelas.

## Izin

- Perintah shell umum (tsc, eslint, rg, grep, git, dll.) diizinkan untuk agen `ask`.
- Jangan mengubah file `.env`.
- Jangan mengubah konfigurasi di `.kilo2/kilo2.json` tanpa instruksi eksplisit dari pengguna.
- Jangan menjadikan `.kilo2` sebagai symlink; biarkan tetap berupa direktori biasa.

## Cakupan Kerja Repositori

Repositori ini hanya digunakan untuk membuat naskah, ide, dan ekspresi lewat teks (Markdown). Kami tidak menghasilkan video, animasi, atau media lain di sini.
