---
name: unduh-folder-cloud-shell
description: Wajib dibaca saat mengunduh folder atau arsip dari Google Cloud Shell ke komputer lokal, termasuk kompresi, perintah cloudshell download, dan penanganan mode ephemeral.
metadata:
  scope: khusus-repo
  category: automation
---

# Unduhi Folder dari Google Cloud Shell

## Tujuan

Memastikan folder atau arsip di Google Cloud Shell dapat diunduh ke komputer pengguna dengan utuh, aman, dan tanpa mengasumsikan bahwa perunduhan dapat langsung menangani directory. Skill ini menjelaskan pilihan lewat Editor Cloud Shell maupun terminal, termasuk kompresi folder sebelum unduhan.

## Peran AI

Bertindak sebagai pandu teknis yang menjaga kejelasan langkah dan kejujuran hasil:

1. menentukan path folder, tujuan unduhan, dan kondisi sesi Cloud Shell;
2. memilih metode unduhan yang tersedia;
3. memastikan folder dikompres bila diperlukan;
4. meminta pengguna memverifikasi bahwa arsip terunduh dan dapat dibuka;
5. melaporkan kendala secara spesifik, bukan mengklaim berhasil tanpa bukti.

## Kapan wajib digunakan

Wajib dibaca dan diterapkan ketika:

- pengguna ingin mengunduh folder atau direktori dari Google Cloud Shell ke komputer lokal;
- pengguna meminta langkah `cloudshell download` untuk folder;
- folder gagal diunduh karena perintah hanya mendukung file atau karena format arsip;
- pengguna bekerja di mode ephemeral dan perlu mengunduh isi sebelum sesi berakhir;
- pengguna ingin membandingkan cara unduhan melalui Editor, terminal, atau menu More.

## Sumber dan batas

- Dokumentasi resmi Google Cloud Shell tentang mengelola file dan perintah `cloudshell`, termasuk opsi unduhan lewat Editor Explorer.
- Perintah yang tersedia di sesi: `cloudshell help`, `du -sh`, `ls -lh`, `zip`, dan `tar`.
- Batasan antarmuka Cloud Shell dan versi perintah dapat berubah. Jika langkah tidak tersedia, gunakan `cloudshell help` dan pilih opsi yang sesuai.
- Jangan mengarang path, ukuran, atau keberadaan file. Selalu periksa dulu.

## Alur kerja

### 1. Tentukan tujuan dan kondisi

1. Tentukan folder yang diunduh dan path absolutnya.
2. Tentukan di komputer pengguna file tersebut akan disimpan.
3. Periksa ukuran folder agar memadai ruang dan waktu unduhan:

```bash
du -sh "/path/ke/folder"
```

4. Perlu tahu apakah sesi memakai mode ephemeral. Dalam mode ephemeral, file dibuat selama sesi dapat terhapus ketika VM berakhir. Unduh lebih dulu dan jangan menunda sampai sesi akan ditutup.

### 2. Periksa kesiapan

Cek ketersediaan alat kompresi dan permission folder:

```bash
cd /path/ke/induk
ls -ld "nama-folder"
which zip || true
which tar || true
```

Jika folder memiliki nama dengan spasi, gunakan tanda kutip di semua perintah.

### 3. Kompres folder

Untuk mengunduh folder, caranya paling aman adalah membuat arsip lebih dulu. Perintah `cloudshell download` dirancang untuk file; jangan berasumsi ia menerima directory secara langsung.

Dengan `zip`:

```bash
cd /path/ke/induk
zip -r "nama-folder.zip" "nama-folder"
```

Jika `zip` tidak tersedia, gunakan `tar`:

```bash
cd /path/ke/induk
tar -czf "nama-folder.tar.gz" "nama-folder"
```

Periksa arsip yang dibuat:

```bash
ls -lh "nama-folder.zip"
```

Untuk mengecek integritas arsip zip:

```bash
unzip -t "nama-folder.zip"
```

Untuk arsip tar.gz:

```bash
tar -tzf "nama-folder.tar.gz" >/dev/null && echo "arsip valid"
```

### 4. Unduhan

#### Metode A — Editor Cloud Shell

1. Buka Cloud Shell lalu klik **Open Editor**.
2. Di panel **Explorer**, cari folder atau arsip yang diunduh.
3. Klik kanan folder/arsip tersebut.
4. Pilih **Download**.
5. Jika unduhan belum mulai, cek notifikasi atau blocker unduhan di browser.

Jika klik kanan langsung pada folder tidak menghasilkan unduhan yang diinginkan, kompres menjadi arsip dan unduh arsip tersebut lewat Explorer.

#### Metode B — Terminal

Setelah arsip dibuat, unduh dengan:

```bash
cloudshell download "$PWD/nama-folder.zip"
```

Jika perintah menolak path absolut atau meminta path relatif, jalankan dari direktori yang berisi arsip:

```bash
cd /path/ke/induk
cloudshell download "nama-folder.zip"
```

Perintah dapat menerima beberapa file dalam satu pemanggilan, contoh:

```bash
cloudshell download "file1.txt" "file2.txt"
```

Jika sintaks atau opsi berbeda pada versi yang dipakai, periksa:

```bash
cloudshell help
```

#### Metode C — Menu More

Di toolbar Cloud Shell, buka menu **More** atau ikon tiga titik. Cari opsi unduh/download file, lalu masukkan path arsip. Gunakan metode ini bila tombol unduhan di Editor tidak tersedia atau tidak berfungsi.

### 5. Verifikasi hasil

1. Pastikan file unduhan benar-benar ada di folder unduhan browser pengguna.
2. Periksa ukurannya; arsip kosong atau sangat kecil mungkin menandakan unduhan terpotong.
3. Buka atau ekstrak arsip di komputer.
4. Bandingkan jumlah/file penting dengan isi folder di Cloud Shell bila perlu.
5. Jangan mengklaim unduhan berhasil hanya karena perintah `cloudshell download` kembali tanpa error; pastikan file ada di perangkat.

Jika arsip gagal dibuka, ulangi kompresi dan unduhan. Pastikan folder sumber tidak berubah selama proses.

## Format keluaran

Sampaikan kepada pengguna:

- path folder dan nama arsip yang dibuat;
- ukuran arsip;
- metode unduhan yang dipakai;
- perintah yang perlu dijalankan bila pengguna mengerjakan sendiri;
- hasil verifikasi: arsip ada, ukuran wajar, dan dapat diekstrak/dibuka.

Jangan menyertakan isi file yang sensitif di luar konteks yang diminta.

## Gotchas

1. Menganggap `cloudshell download` langsung mendukung directory tanpa kompresi.
2. Menggunakan path folder/arsip yang salah atau tidak mengutip path yang mengandung spasi.
3. Menganggap unduhan berhasil hanya karena perintah selesai, tanpa memeriksa file di perangkat.
4. Menunda unduhan di mode ephemeral sampai sesi berakhir, sehingga file terhapus.
5. Kompres folder tanpa memeriksa ruang disk atau waktu; folder besar bisa memakan waktu lama.
6. Memakai tautan unduhan yang mudah diakses orang lain untuk data sensitif. Gunakan unduhan langsung bila ragu.
7. Menganggap antarmuka atau nama menu selalu sama; jika tampilan berbeda, gunakan `cloudshell help` dan pilih opsi unduhan yang tersedia.
8. Mengklaim arsip valid tanpa memeriksa isinya atau tanpa memeriksa ukuran.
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

Standar akhir: pengguna harus mendapatkan arsip yang utuh dan dapat dibuka, dengan langkah yang jujur terhadap metode yang benar-benar tersedia dan kondisi sesi Cloud Shell.