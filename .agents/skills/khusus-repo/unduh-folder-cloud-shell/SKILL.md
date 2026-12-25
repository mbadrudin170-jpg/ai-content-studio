---
name: unduh-folder-cloud-shell
description: Wajib dibaca saat mengunduh folder atau arsip dari Google Cloud Shell ke komputer lokal, termasuk kompresi, perintah cloudshell download, dan penanganan mode ephemeral.
metadata:
  scope: khusus-repo
  category: automation
---

## Model rujukan: video_panjang/ibnbattuta

Folder `video_panjang/ibnbattuta/` adalah model rujukan WAJIB untuk **semua konten di folder `video_panjang/`** (tidak hanya konten yang diunduh, melainkan semua topik di dalamnya, termasuk `kertas`, `gajah-mada`, dan topik yang akan ditambahkan). Setiap file di setiap topik `video_panjang/` harus mengikuti pola, struktur, dan standar file yang ditetapkan di `video_panjang/ibnbattuta/`, agar konsisten sepenuhnya sebagai rujukan tunggal.

Pola file yang harus diikuti di setiap topik `video_panjang/`:

- `brief.md` — frontmatter (`topic`, `format`, `stance`, `output_pair`), Standar Istilah & Batas Format, Aturan Wajib untuk Kilo Code;
- `metadata.md` — metadata publikasi (judul, deskripsi, tag, kategori, playlist, subtitle);
- `naskah-voice.md` — sumber kebenaran semua ucapan, teks murni tanpa judul/heading/metadata/timestamp/label pembicara/arahan emosi/visual/kamera/musik/efek suara/prompt/catatan produksi/tag audio;
- `kerangka.md` — Brief (asumsi) dan Struktur bagian dengan tujuan, durasi perkiraan, dan sumber klaim;
- `riset-sumber.md` — klaim terverifikasi dengan status, bukti, batasan, dan sumber yang dibuka langsung;
- `generate-video/arahan-video.md` — panduan kontinuitas, struktur per adegan, pemeriksaan sinkronisasi `LULUS`/`GAGAL` (jika ada arahan visual);
- `generate-video/arahan-animasi.md` — pelengkap gerak objek, musik latar, ambience, SFX umum, sinkronisasi, mixing (jika ada);
- `naskah-generate-audio/generate-aistudio.md` / `generate-elevenlabs.md` — file siap-generate TTS per provider (jika diperlukan);
- `pertanyaan/Q01–Q15.md` dan `riset/Q01–Q15.answer.md` — pasangan pertanyaan dan jawaban riset (jika diperlukan).

Topik yang sudah ada (`kertas`, `gajah-mada`) yang belum lengkap terhadap pola di atas wajib diperbarui agar konsisten dengan model `video_panjang/ibnbattuta/`.

# Unduhi Folder dari Google Cloud Shell

## Tujuan

Memastikan folder/arsip di Google Cloud Shell dapat diunduh utuh, aman, tanpa mengasumsikan directory langsung didukung. Mencakup kompresi sebelum unduhan.

## Peran AI

Pandu teknis yang menjaga kejelasan langkah dan kejujuran hasil:
1. tentukan path folder, tujuan unduhan, dan kondisi sesi Cloud Shell;
2. pilih metode unduhan yang tersedia;
3. pastikan folder dikompres bila perlu;
4. minta pengguna memverifikasi arsip terunduh dan dapat dibuka;
5. laporkan kendala spesifik, jangan klaim berhasil tanpa bukti.

## Kapan wajib digunakan

Wajib ketika: pengguna ingin mengunduh folder/directory dari Cloud Shell ke lokal; meminta `cloudshell download` untuk folder; folder gagal diunduh karena hanya file/arsip yang didukung; bekerja di mode ephemeral dan perlu unduh isi sebelum sesi berakhir; membandingkan cara unduhan Editor/terminal/menu More.

## Sumber dan batas

- Dokumentasi resmi Google Cloud Shell (file management, `cloudshell`).
- Perintah tersedia: `cloudshell help`, `du -sh`, `ls -lh`, `zip`, `tar`.
- Batasan antarmuka/versi dapat berubah; jika langkah tidak tersedia, gunakan `cloudshell help`.
- Jangan mengarang path/ukuran/keberadaan file; selalu periksa dulu.

## Alur kerja

### 1. Tentukan tujuan dan kondisi

1. Tentukan folder dan path absolutnya.
2. Tentukan lokasi simpan di komputer pengguna.
3. Periksa ukuran folder:
```bash
du -sh "/path/ke/folder"
```
4. Jika mode ephemeral, file dapat terhapus saat VM berakhir. Unduh lebih dulu, jangan tunda.

### 2. Periksa kesiapan

```bash
cd /path/ke/induk
ls -ld "nama-folder"
which zip || true
which tar || true
```
Nama dengan spasi wajib dikutip.

### 3. Kompres folder

`cloudshell download` dirancang untuk file; jangan berasumsi menerima directory langsung.

Zip:
```bash
cd /path/ke/induk
zip -r "nama-folder.zip" "nama-folder"
```
Tar (jika zip tak ada):
```bash
cd /path/ke/induk
tar -czf "nama-folder.tar.gz" "nama-folder"
```
Periksa:
```bash
ls -lh "nama-folder.zip"
unzip -t "nama-folder.zip"        # zip
tar -tzf "nama-folder.tar.gz" >/dev/null && echo "arsip valid"  # tar.gz
```

### 4. Unduhan

**Metode A — Editor Cloud Shell:** Open Editor → Explorer → klik kanan folder/arsip → Download. Jika gagal, kompres lalu unduh arsip.

**Metode B — Terminal:**
```bash
cloudshell download "$PWD/nama-folder.zip"
# atau dari direktori arsip:
cd /path/ke/induk
cloudshell download "nama-folder.zip"
```
Bisa beberapa file sekaligus. Jika sintaks berbeda, `cloudshell help`.

**Metode C — Menu More:** toolbar Cloud Shell → More/tiga titik → opsi download file → masukkan path arsip. Gunakan bila tombol Editor tak tersedia.

### 5. Verifikasi hasil

1. Pastikan file ada di folder unduhan browser.
2. Periksa ukuran; arsip kosong/sangat kecil menandakan terpotong.
3. Buka/ekstrak di komputer.
4. Bandingkan jumlah/file penting dengan Cloud Shell bila perlu.
5. Jangan klaim berhasil hanya karena `cloudshell download` selesai tanpa error; pastikan file ada di perangkat.

Jika arsip gagal dibuka, ulangi kompresi dan unduhan. Pastikan folder sumber tak berubah selama proses.

## Format keluaran

Sampaikan: path folder dan nama arsip; ukuran arsip; metode unduhan; perintah yang perlu dijalankan; hasil verifikasi (arsip ada, ukuran wajar, dapat diekstrak/dibuka). Jangan sertakan isi file sensitif di luar konteks.

## Gotchas

1. Menganggap `cloudshell download` langsung mendukung directory tanpa kompresi.
2. Path folder/arsip salah atau tak mengutip path dengan spasi.
3. Menganggap unduhan berhasil hanya karena perintah selesai, tanpa cek file di perangkat.
4. Menunda unduhan di mode ephemeral sampai sesi berakhir → file terhapus.
5. Kompres tanpa cek ruang disk/waktu; folder besar lama.
6. Tautan unduhan mudah diakses orang lain untuk data sensitif; gunakan unduhan langsung bila ragu.
7. Menganggap antarmuka/nama menu selalu sama; jika berbeda, `cloudshell help`.
8. Mengklaim arsip valid tanpa cek isi/ukuran.
9. Menyimpan arsip hasil unduh di repository ini. Unduhan dan media lokal disimpan di luar repository.

## Ringkasan

```
UNDUHI FOLDER CLOUD SHELL
[ ] Tentukan path folder, ukuran, dan mode sesi
[ ] Kompres folder menjadi zip/tar.gz bila perlu
[ ] Unduh lewat Explorer, cloudshell download, atau menu More
[ ] Pastikan file ada di perangkat dan ukurannya wajar
[ ] Ekstrak/cek isi arsip sebelum menyatakan selesai
[ ] Simpan unduhan di luar repository; mode ephemeral diunduh lebih dulu
```

Standar akhir: pengguna harus mendapatkan arsip utuh dan dapat dibuka, dengan langkah jujur terhadap metode yang benar-benar tersedia dan kondisi sesi Cloud Shell.
