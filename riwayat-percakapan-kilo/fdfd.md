# Pencarian ide konten skill

**Session ID:** ses_d33f74fceffe05ht9n5gUfv32O
**Created:** 12/31/2026, 12:17:33 PM
**Updated:** 12/31/2026, 12:20:18 PM

---

## User

apakah ada command atau skill mengenai mencari ide konten

---

## Assistant

Tidak ada command atau skill khusus untuk mencari ide konten.

Skill yang paling mendekati yang tersedia:

- `riset` — menyusun/memeriksa jawaban riset di folder `riset/`, bukan untuk menghasilkan ide konten.
- `verifikasi-fakta-dan-sumber` — memverifikasi klaim faktual, bukan untuk ide konten.

Jika ingin menambahkan skill atau command untuk mencari ide konten, perlu dibuat baru sesuai panduan `panduan-pembuatan-skill` atau `panduan-pembuatan-command`.

---

## User

buat skill baru mengenai mencari ide konten

---

## Assistant

**Tool: read**

**Tool: glob**

**Tool: read**

**Tool: read**

**Tool: glob**

---

## Assistant

**Tool: read**

**Tool: glob**

**Tool: glob**

---

## Assistant

**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

---

## Assistant

**Tool: read**

**Tool: read**

**Tool: glob**

**Tool: glob**

---

## Assistant

**Tool: glob**

**Tool: read**

**Tool: read**

**Tool: read**

---

## Assistant

**Tool: glob**

---

## Assistant

**Tool: read**

---

## Assistant

**Tool: read**

**Tool: glob**

---

## Assistant

**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

---

## Assistant

Saya telah membaca semua aturan terkait pembuatan skill, termasuk `panduan-pembuatan-skill`, `skill-index`, dan `pemuatan_skill`. Sekarang saya akan membuat skill baru `pencarian-ide-konten` dengan scope `khusus-repo` dan mencatatnya ke `skill_index`.


**Tool: write**

---

## Assistant

Sekarang saya akan menambahkan entri skill baru ke `skill_index/khusus-repo.md`.


**Tool: edit**

---

## Assistant

Skill baru `pencarian-ide-konten` telah dibuat dan terdaftar.

- File: `.agents/skills/khusus-repo/pencarian-ide-konten/SKILL.md`
- Scope: `khusus-repo`, kategori: `content-ideation`
- Terdaftar di: `.agents/rules/skill_index/khusus-repo.md`

Skill ini digunakan untuk mencari, mengembangkan, dan mengevaluasi ide konten YouTube Shorts dari topik baru sebelum produksi dimulai. Hasilnya adalah shortlist ide yang menunggu pilihan pengguna, bukan keputusan final. Skill ini tidak menggantikan `verifikasi-fakta-dan-sumber`, `riset`, atau `naskah`.

Setelah pengguna memilih ide dari shortlist, lanjutkan dengan `/siapkan-task-konten` sebelum memulai produksi.

---

