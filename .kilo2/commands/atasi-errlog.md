---
description: Baca, telusuri, perbaiki, dan bersihkan entri pada errlog.md tanpa mengubah fakta atau menambah klaim tanpa verifikasi.
---

# Perintah: Atasi Errlog

## Tujuan

Menangani file `errlog.md` (atau path yang diberikan) dengan cara: membaca entri kesalahan, menelusuri akar masalah di file/kode/dokumen terkait, menerapkan perbaikan yang aman, lalu memperbarui `errlog.md` agar hanya menyisakan entri yang benar-benar belum terselesaikan.

Contoh pemanggilan:

- `/atasi-errlog` — proses `errlog.md` di root repository.
- `/atasi-errlog path/ke/errlog.md` — proses file errlog tertentu.
- `/atasi-errlog video_panjang/nama-topik` — cari `errlog.md` di folder target.

## Prasyarat

1. Baca `AGENTS.md`, `README.md`, `MEMORI.md`, dan aturan yang berlaku.
2. Pastikan root repository dan working directory diketahui.
3. Jika target tidak ditemukan atau ambigu, minta satu klarifikasi; jangan menebak.

## Prosedur

1. Tentukan file `errlog.md` target. Jika tidak ada, laporkan `BELUM TERSEDIA`; jangan membuat file baru.
2. Baca seluruh isi `errlog.md` secara utuh. Catat setiap entri, tanggal, path terkait, dan statusnya.
3. Untuk setiap entri, telusuri file/kode/dokumen yang disebutkan atau yang paling relevan. Jangan mengandalkan ingatan.
4. Jika entri terkait TTS/audio, pastikan file provider memisahkan arahan style/delivery dari teks ucapan sesuai provider resmi: untuk Google AI Studio/Gemini, arahan pada `Style instructions:` dan narasi pada `Text:` di `generate-aistudio.md`; ElevenLabs memakai narasi + tag inline. Jangan menambah tag/arahan yang tidak didukung dokumentasi.
5. Tentukan akar masalah. Bedakan:
   - sudah teratasi;
   - bisa diperbaiki sekarang dengan perubahan minimal;
   - perlu keputusan pengguna;
   - tidak dapat diverifikasi dengan sumber yang tersedia.
6. Terapkan perbaikan hanya pada sumber masalah yang jelas dan dalam cakupan entri. Jangan memperluas perubahan ke file tidak terkait.
7. Setelah perbaikan, verifikasi dengan pemeriksaan yang sesuai (analisis statis, tes yang relevan, atau pembacaan ulang file). Jangan klaim berhasil tanpa bukti.
8. Perbarui `errlog.md`:
   - hapus entri yang sudah teratasi dan terverifikasi;
   - pertahankan entri yang belum terselesaikan;
   - tambahkan catatan singkat hasil verifikasi bila perlu;
   - jangan menghapus riwayat yang masih relevan tanpa bukti.
9. Jangan mengubah fakta, menambah klaim, atau mengarang hasil. Jika perbaikan memerlukan data yang tidak tersedia, laporkan sebagai `PERLU KEPUTUSAN` atau `BELUM TERSEDIA`.

## Batas perubahan

- Jangan commit, push, merge, atau memicu workflow.
- Jangan build lokal.
- Jangan menghapus `errlog.md`.
- Jangan mengosongkan seluruh file bila masih ada entri belum terselesaikan.
- Jangan mengubah file tidak terkait sebagai efek samping.

## Format laporan

1. File errlog yang diproses.
2. Jumlah entri dibaca, terselesaikan, tersisa, dan perlu keputusan.
3. Perubahan yang diterapkan beserta path file.
4. Hasil verifikasi.
5. Entri yang masih belum terselesaikan, beserta alasan dan langkah lanjut.
