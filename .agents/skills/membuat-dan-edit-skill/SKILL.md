---
name: membuat-dan-edit-skill
description: Wajib dibaca sebelum membuat skill baru, mengedit skill yang ada, atau mengubah .agents/rules/SKILL_INDEX.md; menjelaskan kapan skill harus dibaca dan dipakai agar daftar skill selalu aktual.
---

# Membuat dan Edit Skill

## Tujuan

Menjadikan pembuatan dan pengeditan skill di repositori terstruktur, terdokumentasi, dan selalu tercantum dalam daftar skill resmi agar tidak ada skill yang terlewat atau tidak dikenali oleh AI.

Skill ini berlaku untuk seluruh operasi terkait file skill di `.agents/skills/` dan daftarnya di `.agents/rules/SKILL_INDEX.md`.

## Peran AI

Bertindak sebagai pemelihara sistem skill, bukan hanya penulis file isolasi.

- Setiap skill baru harus memiliki file `SKILL.md` sendiri di direktori `.agents/skills/<id>/`.
- Setiap skill baru wajib didaftarkan ke `.agents/rules/SKILL_INDEX.md`.
- Setiap perubahan deskripsi atau nama skill harus diperbarui juga di index.
- Jangan membuat skill tanpa mendaftarkannya ke index.
- Jangan menghapus skill dari index tanpa menghapus file skillnya (atau sebaliknya) kecuali ada instruksi eksplisit.

## Kapan wajib digunakan

Gunakan skill ini ketika:

- Membuat skill baru untuk tugas atau topik baru.
- Mengedit deskripsi, nama, atau isi skill yang sudah ada.
- Menambahkan, memindahkan, atau menghapus entri skill di `SKILL_INDEX.md`.
- Memastikan konsensi antara file skill fisik dan daftar skill resmi.

## Format file skill

Setiap skill disimpan sebagai:

```
.agents/skills/<id>/SKILL.md
```

Isi minimal `SKILL.md`:

```markdown
---
name: id-skill-deskriptif
description: Wajib dibaca saat [kondisi spesifik]; menjelaskan kapan skill ini harus digunakan dan mengapa AI tidak boleh melewatinya.
---

# Nama Skill

## Tujuan

...

## Peran AI

...

## Kapan wajib digunakan

## Gotchas

...

[Bagian lain sesuai kebutuhan]
```

- `id` = nama folder, huruf kecil, gunakan tanda hubung.
- `name` di front matter = nama skill yang digunakan dalam pemanggilan.
- `description` di front matter **wajib** menyebutkan kapan skill ini wajib dibaca oleh AI, misalnya "Wajib dibaca saat membuat animasi Cairo" atau "Wajib dibaca sebelum mengedit naskah video panjang". Deskripsi ini muncul di `SKILL_INDEX.md` dan berfungsi sebagai petunjuk kapan AI harus memuat skill tersebut.

## Pendaftaran ke SKILL_INDEX.md

File index berada di:

```
.agents/rules/SKILL_INDEX.md
```

Format baris tabel:

```markdown
| # | Nama Skill | Deskripsi |
|---|------------|-----------|
| 11 | render-animasi-cairo | Wajib digunakan saat ... |
```

Langkah pendaftaran:

1. Tentukan nomor urut berikutnya (max nomor saat ini + 1).
2. Tambahkan baris baru di akhir tabel.
3. Kolom "Nama Skill" = nilai `name` dari front matter `SKILL.md`.
4. Kolom "Deskripsi" = nilai `description` dari front matter `SKILL.md` (ringkas jika terlalu panjang).

## Edit skill yang ada

1. Buka seluruh isi `SKILL.md` skill yang akan diedit.
2. Perbaiki atau tambahkan konten sesuai kebutuhan.
3. Jika `name` atau `description` di front matter berubah, perbarui juga baris yang sesuai di `SKILL_INDEX.md`.
4. Jika struktur atau prosedur berubah secara signifikan, sebutkan catatan versi atau tanggal perubahan di akhir file jika diperlukan.

## Aturan utama

- Jangan membuat skill tanpa mendaftarkannya ke `SKILL_INDEX.md`.
- Jangan mengedit `SKILL_INDEX.md` tanpa file skill fisik yang sesuai (kecuali memperbaiki penulisan atau urutan).
- Jangan melewati pembacaan `SKILL.md` yang sudah ada sebelum mengeditnya.
- Jangan mengaku telah memuat skill yang file-nya tidak ditemukan atau gagal dibaca.
- Setiap skill **wajib** menyertakan di `description` (front matter) kapan skill tersebut wajib dibaca oleh AI. Tanpa penjelasan kapan wajib dibaca, skill tidak dianggap lengkap.
- Setiap skill **wajib** menyertakan bagian `## Kapan wajib digunakan` (When to Use) yang menjelaskan kapan skill harus dibaca/diterapkan. Tanpa bagian ini, skill tidak dianggap lengkap.
- Setiap skill **wajib** menyertakan bagian `## Gotchas` yang berisi perangkap/kesalahan umum yang perlu dihindari. Tanpa bagian ini, skill tidak dianggap lengkap.
- Selalu ikuti `AGENTS.md` dan semua file di `.agents/rules/`.

## Alur kerja wajib

1. Tentukan apakah tugas adalah membuat skill baru atau mengedit yang ada.
2. Baca `SKILL.md` terkait (jika mengedit) atau periksa daftar skill saat ini (jika membuat baru).
3. Buat atau perbarui file `SKILL.md` di `.agents/skills/<id>/`.
4. Daftarkan atau perbarui entri di `.agents/rules/SKILL_INDEX.md`.
5. Verifikasi bahwa nama di front matter, nama folder, dan nama di index konsisten.
6. Jika ada perubah
an yang memengaruhi penggunaan skill oleh AI lain, jelaskan perubahan tersebut.

## Jika file tidak ditemukan atau gagal dibaca

Jelaskan keterbatasan tersebut. Jangan mengaku telah memuat atau menerapkan skill yang belum dibaca atau tidak tersedia.