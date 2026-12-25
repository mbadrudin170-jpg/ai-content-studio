---
name: kode-animasi
description: >-
  Wajib digunakan saat menulis, memodifikasi, mendebug, atau mengaudit kode animasi untuk engine video berbasis TypeScript/React/Three.js/Remotion, termasuk timeline, staging, kamera, set/props, karakter dan lip-sync, renderer, serta pemeriksaan frame. Skill ini memandu pemisahan data waktu dari perilaku, fungsi waktu deterministik, sinkronisasi suara dan kata, serta verifikasi batas frame tanpa mengarang API helper. Pemakaian ini tetap pada level kode dan struktur, bukan keputusan visual atau audio. Bukan untuk arahan visual, renderer Python Cairo, atau orkestrasi generate media; gunakan skill arahan dan renderer Cairo untuk itu.
metadata:
  scope: khusus-repo
  category: coding
---

# Kode Animasi

## Tujuan

Menjaga kode animasi deterministik, terbaca, dan sinkron dengan sumber kebenaran seperti naskah, voice, dan timing kata. Skill ini dipakai saat mengubah gerak, karakter, kamera, set, atau renderer agar terjadi di frame/waktu yang dimaksud, bukan sekadar membuat kode bisa dijalankan.

## Format yang dipakai

Contoh pemetaan file pada engine animasi berbasis TypeScript/React/Three.js/Remotion (mis. engine Stickman Studio) ini ilustrasi, bukan API yang wajib ada di proyek lain:

- `timeline.ts` — data kata, shot, caption, dan durasi; sering dihasilkan dari voice final.
- `stage.ts` — state per frame: karakter, posisi, ekspresi, prop, dan aksi.
- `set.tsx` — pemilihan set, props, material, dan objek latar.
- `takes.ts` — gerakan dan framing kamera.
- `look.ts` — mood, pencahayaan, dan suasana.
- `solids.ts` — geometri, pemeriksaan tabrakan, dan pengecualian gate.
- `engine/core/clock.ts` — pemetaan waktu, frame, dan referensi kata.
- `engine/chars/lipsync.ts` — bentuk mulut dan sinkronisasi bibir.
- `engine/render/Video.tsx` — composition dan jalur render.

## Pola

1. **Satu sumber waktu.** Tentukan apakah waktu diukur dari voice, klip, atau timeline global. Jangan campur basis waktu tanpa pemetaan eksplisit. Authoring biasanya memakai detik; render memakai frame, mis. `frame = Math.round(detik * fps)`. Tetapkan aturan inklusi/eksklusi konsisten agar tidak ada frame dobel atau frame hilang di batas adegan.
2. **Pisahkan data dari perilaku.** Data waktu di satu tempat; perilaku per frame di fungsi terpisah; konfigurasi set/kamera/look di file masing-masing. Hindari konstanta frame magic tersebar di banyak file.
3. **Fungsi waktu deterministik.** `stage(f)` atau setara seharusnya menghasilkan state yang sama untuk frame yang sama. Hindari `Math.random()`, `Date.now()`, jaringan, dan state mutable selama render. Jika ada state, nyatakan pembatasannya dan pastikan idempotent/reset jelas.
4. **Interpolasi dan easing.** Gunakan clamp dan easing yang eksplisit. Kunci gerakan kamera/aksi pada kata berstress atau beat penting, bukan sekadar waktu rata. Pastikan durasi transisi dan frame tiba terukur.
5. **Lip-sync.** Pakai rentang kata dari voice final, normalisasi token dan tanda baca saat mencocokkan, dan terapkan aturan bahasa yang benar (mis. bahasa non-Inggris). Pakai onset suku kata berstress untuk pemicu aksi/kamera bila perlu. Jika voice di-edit, hasilkan timing ulang dari voice final; jangan sekadar menambah offset ke angka lama.
6. **Kamera dan aksi.** Pastikan gerakan kamera benar-benar tiba pada frame target dan tidak menyembunyikan subjek kunci atau area caption. Periksa transisi/dissolve dengan frame kedua tak bernilai nol.
7. **Set dan props.** Beri ID stabil untuk objek yang bertahan; periksa transformasi, duplikat, teleport, dan kontinuitas. Gunakan geometri/solids yang ada untuk gate atau tabrakan, bukan asumsi.
8. **Render dan durasi.** Durasi komposisi harus konsisten dengan jumlah frame dan FPS; durasi audio harus cocok. Preview lebih rendah resolusi, HD penuh hanya untuk final. Simpan media di luar repository.
9. **Verifikasi frame.** Uji frame awal, akhir, awal shot, puncak kata, jeda/silence, dan frame terakhir. Periksa kata hilang/berlebih, tanda baca, batas caption, dan transisi.

Ilustrasi pola murni (bukan API proyek):

```ts
const frame = (detik: number, fps: number) => Math.round(detik * fps);
const clamp = (nilai: number, min: number, max: number) =>
  Math.min(max, Math.max(min, nilai));
const smooth = (x: number) => x * x * (3 - 2 * x);
```

## Langkah

1. Tentukan jenis tugas dan lapisan yang berubah: data timeline, staging, kamera, set/props, karakter/lip-sync, look, atau renderer.
2. Baca `AGENTS.md`, aturan `.agents/rules/`, indeks skill, dan seluruh `SKILL.md` yang relevan. Baca file kode aktual dan kontrak helper/API yang benar-benar tersedia; jangan menyimpulkan dari nama file atau contoh.
3. Tetapkan sumber kebenaran dan basis waktu. Pastikan tahu apakah timeline dihasilkan manual atau dari voice, serta versi engine/fps.
4. Rencanakan perubahan minimal. Petakan pemanggil dan penerima yang terdampak; jangan mengubah API publik tanpa alasan dan pemeriksaan semua pemakaian.
5. Implementasikan berlapis: data → staging → kamera/set/look → render/pemeriksaan. Gunakan alat edit bawaan, bukan skrip pengganti.
6. Untuk perubahan perilaku, tambah `log.debug` pada jalur/data/transformasi/cabang yang relevan sesuai panduan log. Jangan memlogging setiap frame atau fungsi yang tidak berhubungan.
7. Uji skenario batas dan jalankan pemeriksaan non-build yang aman (typecheck/lint/probes). Jangan build, render, atau memicu workflow tanpa izin.
8. Audit diff, identifier, media biner, dan status commit. Laporkan asumsi, batasan, dan bagian yang belum terbukti.

## Pemicu penggunaan

- Meminta menulis atau mengubah kode animasi: gerak, pose, ekspresi, kamera, set, prop, lip-sync, atau efek.
- Memperbaiki sinkronisasi, frame hilang/dobel, gerakan melompat, karakter teleported, atau kamera tidak tepat.
- Mendebug frame kosong, gambar salah, timing tidak cocok, atau performa render buruk.
- Merefactor timeline/stage/renderer atau menambah kit/prop/karakter baru.
- Memeriksa apakah kode animasi mematuhi prinsip deterministik dan pemisahan data/perilaku.

## Yang tidak dilakukan

- Jangan menulis storyboard/arahan visual; gunakan skill arahan animasi/video yang relevan.
- Jangan menulis renderer Python Cairo; gunakan skill renderer Cairo.
- Jangan mengenerate suara TTS atau mengorkestrasi generate media; gunakan skill voice/generate video yang relevan.
- Jangan mengubah naskah, voice, atau timing tanpa alasan dan persetujuan yang diperlukan.
- Jangan mengarang nama helper, parameter, atau API; jangan menganggap contoh/referensi adalah kode teruji.
- Jangan menambahkan `any`, cast paksa, suppression, atau fallback aman untuk menyembunyikan error.
- Jangan menyimpan media biner di repository, commit tanpa izin, atau memicu build/CI tanpa izin.

## Aturan wajib

- [ ] Sumber kebenaran dan basis waktu sudah ditetapkan sebelum mengedit.
- [ ] File aktual dan kontrak helper/API dibaca; tidak ada asumsi tak berbukti.
- [ ] Data waktu, perilaku, dan konfigurasi terpisah; fungsi waktu deterministik.
- [ ] Frame awal, akhir, batas shot, kata kunci, jeda, dan frame terakhir diuji.
- [ ] Perubahan perilaku punya log verifikasi yang sesuai jalur; log tidak berlebihan.
- [ ] Pemeriksaan non-build dijalankan atau hambatannya dilaporkan jujur.
- [ ] Tidak ada build/render/CI, commit, atau media biner di repository tanpa izin.
- [ ] Identifier baru memakai Bahasa Indonesia yang alami kecuali istilah teknis atau nama API eksternal yang wajib tetap.
- [ ] Diferensiasi dengan skill arahan, renderer Cairo, voice, generate video, dan gate produksi jelas.

## Verifikasi akhir

- [ ] Kode diuji pada frame batas, bukan hanya frame tengah.
- [ ] Sinkronisasi suara/kata dan aturan bahasa lip-sync sesuai.
- [ ] Tidak ada perubahan perilaku di luar lingkup yang disepakati.
- [ ] Hasil dilaporkan sebagai terbukti, diasumsikan, atau belum diuji.
- [ ] Batasan alat, dependensi, dan lingkungan disebutkan.
