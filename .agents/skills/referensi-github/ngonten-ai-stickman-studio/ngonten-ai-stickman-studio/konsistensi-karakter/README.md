# Konsistensi Karakter (untuk Ngonten AI — Stickman Studio)

Modul bawaan skill Stickman Studio (folder `konsistensi-karakter/`). **Tidak mengubah engine** maupun urutan kerjanya; modul ini hanya menambah satu
langkah sebelum membangun film (pasang tokoh dari registry), satu cek sebelum render (kontinuitas), dan satu langkah
setelah film selesai (simpan tokoh baru ke registry). Komunikasi dengan user tetap dalam Bahasa Indonesia.

## Isi

| Path                                            | Fungsi                                                                                                                                                                                                                                                                                                                                                                   |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `cast/cast.json`                                | **Registry / character bible.** Per tokoh: `look` dan `shape` persis seperti di engine, nama tampil, peran, sifat, `signature` (prop, tangan prop, duduk/berdiri, gaya tawa, seed, ekspresi default, ekspresi yang boleh, yang **tidak pernah**), kostum, catatan, film asal, dan `requires` (fitur engine yang dibutuhkan). Juga `series` (kelompok tokoh + world kit). |
| `engine-patches/fitur-kampung.patch`            | Fitur engine yang dibutuhkan tokoh kampung: topi `peci`, prop `korek`, dan seragam dua warna (blus + rok, `pants` pada outfit `dress`). Hanya fitur, tanpa tokoh. Dibuat dari engine asli Stickman Studio.                                                                                                                                                               |
| `assets/kits/kampung/`                          | World kit warung kampung (Warkop Bu Sri, bangku, jalan, motor, tiang listrik).                                                                                                                                                                                                                                                                                           |
| `assets/fonts/Baloo2.ttf`                       | Font label model sheet.                                                                                                                                                                                                                                                                                                                                                  |
| `scripts/cast_apply.py`                         | Memasang tokoh dari registry ke proyek. Patch fitur dipasang bila belum ada, lalu `Who`, `LOOKS` dan `SHAPES` ditambah. Tokoh yang sudah ada dibandingkan: **DRIFT** bila berbeda, `--fix` untuk mengembalikan.                                                                                                                                                          |
| `scripts/cast_export.mts`                       | Kebalikannya: menyimpan tokoh dari proyek ke registry (tokoh baru, atau versi tokoh yang sengaja diubah).                                                                                                                                                                                                                                                                |
| `scripts/continuity.mts`                        | Pemeriksa kontinuitas satu film, frame demi frame, langsung dari staging (tanpa render).                                                                                                                                                                                                                                                                                 |
| `scripts/model_sheet.sh` + `scripts/castsheet/` | Model sheet: 12 pose per tokoh (depan, 3/4, samping, belakang, senang, tertawa, marah, sedih, kaget, cemas, menunjuk, prop), dirender dengan engine proyek itu sendiri, kamera terkunci sehingga tinggi antar tokoh bisa dibandingkan.                                                                                                                                   |

Di bawah, `$KK` = folder modul ini (`~/.claude/skills/ngonten-ai-stickman-studio/konsistensi-karakter`), `$P` = folder proyek film (yang berisi `src/engine`).

## Alur kerja (sisipkan ke langkah Stickman Studio)

### A. Sebelum menulis shot list (setelah naskah disetujui, langkah 0 → 0c)

1. Baca `cast/cast.json`. Kalau cerita memakai tokoh yang sudah ada (atau user minta "tokoh yang sama", "episode
   lanjutan", "Pak Joko lagi"), **pakai tokoh registry, jangan menggambar ulang**. Tokoh baru hanya untuk peran
   yang memang belum ada.
2. Pasang tokoh ke proyek:
   ```bash
   python3 $KK/scripts/cast_apply.py $P --series kampung-warung --kit     # satu serial lengkap + world kit-nya
   python3 $KK/scripts/cast_apply.py $P rani pakdarto                      # atau tokoh tertentu
   ```
   - Hasil yang diharapkan: `ADDED` / `OK` untuk tiap tokoh, lalu `DONE`.
   - `DRIFT` berarti tokoh di proyek beda dengan registry. Jangan langsung `--fix`: tanyakan dulu apakah perubahan
     itu disengaja. Kalau disengaja, simpan ke registry (langkah D); kalau tidak, jalankan dengan `--fix`.
   - `ERROR ... does not apply`: versi engine berbeda dari engine asli Stickman Studio v1. Pasang fiturnya manual
     (lihat isi patch), jangan memaksa.
3. Tulis shot list dengan **memakai `signature` dari registry**: prop di tangan yang sama (`propHand`), seed yang sama
   (gerak idle dan kedip tetap), `laughStyle` yang sama, posisi duduk atau berdiri sesuai catatan, ekspresi hanya dari
   `expr_allowed`, tidak pernah dari `expr_never`. Sifat (`personality`) menentukan siapa yang mengejek dan siapa yang
   menjelaskan; jangan ditukar antar episode.
4. Render model sheet tokoh yang dipakai dan **tunjukkan ke user** bersama naskah atau shot list, agar user
   menyetujui wujud tokohnya sebelum film dibangun:
   ```bash
   bash $KK/scripts/model_sheet.sh $P rani pakjoko pakdarto      # -> $P/build/castsheet/<who>.png dan ALL.png
   ```
   Butuh sekitar 1 menit per tokoh. Label merah "(dilarang)" menandai ekspresi yang tidak boleh dipakai tokoh itu.

### B. Sebelum setiap render (bersama gates di langkah 3–4)

```bash
cd $P && VIDEO=<id> npx tsx --tsconfig src/videos/<id>/tsconfig.json $KK/scripts/continuity.mts
```

Harus `CONTINUITY: PASS`. Arti temuan:

| Jenis      | Level | Arti                                              | Perbaikan biasa                                                                       |
| ---------- | ----- | ------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `DRIFT`    | FAIL  | look/shape tokoh di proyek ≠ registry             | `cast_apply.py $P <who> --fix`, atau simpan ke registry bila disengaja                |
| `DUP`      | FAIL  | tokoh yang sama dua kali dalam satu frame         | hapus `push` ganda di stage.ts                                                        |
| `PROPHAND` | FAIL  | prop pindah tangan di tengah film                 | samakan `propHand` di semua beat                                                      |
| `TELEPORT` | FAIL  | tokoh lompat > 0,35 m antar frame dalam satu take | jalankan perpindahan dengan `lerp3` + `sm()` (≥ 1 detik), atau pindahkan tepat di cut |
| `OFFCHAR`  | FAIL  | ekspresi yang ada di `expr_never` tokoh itu       | ganti dengan ekspresi dari `expr_allowed`                                             |
| `POP`      | warn  | tokoh muncul/hilang di tengah take                | aman bila di luar layar; cek frame-nya                                                |
| `SIT`      | warn  | duduk ↔ berdiri dalam satu take                   | blend lewat `act` 'stand'/'sit', atau letakkan di cut                                 |
| `FLICKER`  | warn  | ekspresi berganti lagi < 6 frame                  | tahan tiap ekspresi ≥ 6 frame                                                         |
| `SIGPROP`  | warn  | prop di tangan yang berbeda dari character bible  | pakai `signature.propHand`                                                            |
| `UNREG`    | warn  | tokoh belum ada di registry                       | simpan ke registry setelah disetujui (langkah D)                                      |

Temuan yang memang benar boleh dikecualikan: `--waive POP:ojek1,POP:ojek2` (tulis alasannya di laporan judge).
Cut kamera dibaca dari take kamera (`camAt(t).shot`), jadi perpindahan tepat di hard cut tidak dihitung teleport.

### C. Saat menilai (langkah 4–5)

Tambahkan ke daftar judge: wajah, warna, kostum dan proporsi tiap tokoh dibandingkan dengan model sheet
(`build/castsheet/ALL.png`). Satu tokoh yang terlihat beda dari episode sebelumnya adalah kesalahan, sama beratnya
dengan prop pindah tangan.

### D. Setelah film disetujui: simpan tokoh baru

```bash
cd $P && npx tsx $KK/scripts/cast_export.mts <who> [...] --film <id>
```

Lalu lengkapi field yang kosong di `cast/cast.json` (nama tampil, peran, sifat, signature, `requires`). Bila tokoh baru
butuh fitur engine baru (topi, prop, kostum), buat patch fitur seperti `fitur-kampung.patch` (diff terhadap engine
asli, fitur saja, tanpa tokoh) dan tambahkan penandanya ke `features` di registry. Mengubah tokoh lama hanya bila
user memintanya; mengekspor ulang akan mencetak `DRIFT` lama → baru agar perubahannya terlihat.

## Aturan konsistensi (dipegang di setiap film)

- **Satu tokoh, satu definisi.** Warna, rambut, topi, kostum, kacamata, kumis, skala tubuh dan bentuk wajah hanya
  berasal dari registry. Tidak ada "versi mirip" yang digambar ulang.
- **Seed tetap.** Seed menentukan kedip dan gerak idle. Seed yang sama membuat tokoh terasa sama.
- **Prop khas di tangan yang sama** di semua film (Pak Darto: gelas di tangan kanan).
- **Sifat tidak tertukar.** Pak Joko yang sok tahu dan mengejek, Rani yang tenang dan menjelaskan. Rani tidak pernah
  ikut menertawakan.
- **Skala relatif tetap.** Rani 0,84 (anak SMP), orang dewasa 1,0. Jangan mengubah `scale` untuk menyesuaikan framing;
  ubah kameranya.
- **Kostum berganti hanya bila cerita menyebutnya** (mis. "Rani pulang memakai baju olahraga"). Simpan sebagai tokoh
  varian (`rani_olahraga`) dengan wajah, shape dan seed yang sama, jangan menimpa `rani`.

## Tokoh di registry (serial `kampung-warung`, dari Short "Oksigen Hilang 5 Detik")

- **Pak Joko** (`pakjoko`): peci hitam, rompi oranye bata, kumis tipis. Pengejek yang sok tahu; duduk di kiri bangku.
- **Pak Darto** (`pakdarto`): kacamata, kemeja hijau tosca, dasi kuning. Gampang terbahak; gelas kopi di tangan kanan.
- **Pak Ujang** (`pakujang`): kakek, peci putih, rompi biru. Menunjuk sambil tertawa.
- **Bu Sri** (`busri`): daster merah muda bertitik, celemek, sanggul. Pemilik warung, di balik etalase.
- **Rani** (`rani`): pelajar SMP, blus putih, rok biru dongker. Tenang, cerdas, menjelaskan sains.
- Figuran: `ojek1` (topi dan jaket hijau, motor biru), `ojek2` (topi merah, jaket kuning, motor merah).
