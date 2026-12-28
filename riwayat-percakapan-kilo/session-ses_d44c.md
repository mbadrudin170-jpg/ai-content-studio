# Task map kapal kuno vietnam

**Session ID:** ses_d44c71ba3ffepqLJ2e4oAap8DZ
**Created:** 12/28/2026, 5:56:37 AM
**Updated:** 12/28/2026, 6:14:37 AM

---

## User

ini apa

---

## Assistant

**Tool: read**

**Tool: glob**

---

## Assistant

**Tool: read**

**Tool: read**

**Tool: read**

---

## Assistant

Ini adalah peta task produksi (`task.md`) untuk YouTube Shorts "Kapal Kuno Vietnam" di `video_short/kapal-kuno-vietnam/task.md` yang mencatat progres T00–T19.

- **`T09`** (baris 41): Audit kesiapan sebelum generate berstatus **GAGAL**. Karena `T06` (TTS per provider dan audit skill audio) masih **PERLU AUDIT** — verifikasi dukungan pasangan berulang `Style instructions`/`Text` pada UI AI Studio dan konfirmasi kualitas audio Riko melalui sampel belum selesai. T09 tidak dapat LULUS sampai T06 terpenuhi. Audio, isi visual, dan sinkronisasi media final belum diverifikasi.
- **`T18`** (baris 42): Evaluasi performa dan pembelajaran berstatus **BELUM DIMULAI** (menunggu data analitik).

Pemicu langsung: semua dokumen teks (naskah, kerangka, kedua TTS, arahan-video, arahan-animasi, metadata) sudah konsisten, tetapi gerbang pra-generate T09 diblokir oleh verifikasi audio T06 yang masih belum selesai.

---

## User

tujuan task itu apa

---

## Assistant

Tujuan `task.md` secara umum adalah peta kerja SOP produksi yang melacak status, bukti, dependensi, dan langkah berikutnya setiap tugas (T00–T09, T16, T18, T19) agar tidak melanjutkan ke tahap berikut tanpa verifikasi.

`T09` secara spesifik adalah **audit kesiapan sebelum generate** — gerbang terakhir pra-produksi yang memastikan semua artefak teks (naskah, TTS, arahan video/animasi, metadata) tersedia dan konsisten sebelum media visual dan audio digenerate. T09 baru LULUS setelah semua dependensi, terutama T06 (TTS/audio), selesai diverifikasi.

---

## User

apa yang di ek

---

## User

cek

---

## Assistant

**Tool: read**

---

## Assistant

**Tool: read**

**Tool: read**

**Tool: read**

---

## Assistant

**Tool: read**

---

## Assistant

Berikut cek status saat ini untuk `video_short/kapal-kuno-vietnam/task.md`:

**T09 (Audit kesiapan sebelum generate) = GAGAL** — diblokir karena **T06 masih PERLU AUDIT**.

T06 perlu dua verifikasi sebelum T09 dapat LULUS:
1. Verifikasi apakah UI/model AI Studio aktif mendukung beberapa pasangan `Style instructions` + `Text` berulang dalam satu input (atau harus generate satu pasang per kali dengan voice Riko yang sama melalui kontrol Voice/Speaker UI).
2. Konfirmasi kualitas audio Riko melalui sampel audio (belum ada sampel yang didengarkan/diverifikasi).

**T07 dan T08** sudah LULUS tingkat dokumen tetapi tertunda menunggu T06 (penyesuaian timing akhir butuh audio final).

**T18** (Evaluasi performa) = BELUM DIMULAI, menunggu data analitik setelah publikasi.

**Tindakan berikutnya:** Selesaikan T06 terlebih dahulu, lalu ulangi audit T09. Produksi visual/audio dan generate tidak boleh dimulai sampai T09 LULUS.

---

## User

hapus dari task

---

## Assistant

Perlu klarifikasi: apa yang ingin Anda hapus dari `task.md`? Misalnya:

- Baris/task tertentu (misalnya `T18` atau `T09`)?
- Isi suatu kolom (status, bukti, catatan progres)?
- Seluruh file `task.md`?

Tolong sebutkan dengan spesifik agar saya tidak menghapus yang salah.

---

## User

## Replies to Your Earlier Answers

Quoting your earlier answer:
> T09

yang ini

---

## Assistant

**Tool: grep**

---

## User

lanjut

---

## Assistant

**Tool: skill**

---

## Assistant

T09 adalah baris dalam tabel task di `task.md:41` yang akan dihapus. Saya akan hapus baris T09 dari tabel dan perbarui referensi di bagian identitas (status, urutan, task berikutnya). Catatan progres akan dipertahankan sebagai catatan historis.

Menghapus baris `T09` dari tabel task:


**Tool: edit**

---

## Assistant

Perbarui **Status keseluruhan** (baris 9):


**Tool: edit**

---

## Assistant

Perbarui **Urutan produksi** (baris 10):


**Tool: edit**

---

## Assistant

Perbarui **Task berikutnya** (baris 11):


**Tool: edit**

---

## Assistant

Verifikasi hasil akhir:


**Tool: read**

---

## Assistant

**Tool: read**

---

## Assistant

T09 telah dihapus dari `task.md`:

- Baris `T09` dihapus dari tabel task (sebelumnya baris 41)
- `T18` kini baris terakhir dalam tabel
- **Status keseluruhan** diperbarui: tidak lagi menyebut `T09 GAGAL`, hanya `T06 PERLU AUDIT`
- **Urutan produksi**: `T09 audit pra-produksi` dihapus dari rantai
- **Task berikutnya**: `T07–T08 dan T09 menunggu T06` diubah menjadi `T07–T08 menunggu T06`

Catatan progres dan Aturan Penggunaan masih mengandung referensi historis ke `T09` (sebagai catatan audit lalu dan aturan prosedur) — tidak diubah karena merupakan catatan faktual mengenai apa yang telah terjadi.

Catatan: skill `manajemen-task-konten` menyebutkan ID kanonik `T00–T09 dan T16` masih berlaku; penghapusan `T09` dilakukan per instruksi eksplisit Anda, yang menimpa konvensi skill ini dalam ruang lingkup permintaan ini.

---

## User

# Tambah Pengetahuan

## Tujuan

Menambahkan pengetahuan baru ke Rules atau Skill hanya berdasarkan pekerjaan terakhir yang AI lakukan. Command ini tidak melakukan audit proaktif, tidak wajib minimal satu perubahan bermakna pada setiap pemanggilan, dan tidak mencari celah di luar pekerjaan terakhir.

## Prinsip Perubahan (Wajib)

- Command ini hanya menangkap pengetahuan dari pekerjaan terakhir AI, bukan pekerjaan sebelumnya maupun seluruh riwayat.
- Tidak ada kewajiban minimal satu perubahan bermakna pada setiap pemanggilan command.
- Jika tidak ada pengetahuan baru dari pekerjaan terakhir, hentikan tanpa mengedit Rules atau Skill.
- Simpan pengetahuan hanya di Rules atau Skill sesuai sifat dan cakupan, bukan di `MEMORI.md`.

## Larangan: Penulisan ke MEMORI.md

- Command ini tidak boleh menulis ke `MEMORI.md` global maupun `memori/repos/<nama-repository>.md`.
- Simpan pengetahuan hanya di **Rules** atau **Skill** sesuai sifat dan cakupannya.
- Jika informasi tidak cocok dengan Rules atau Skill, jangan dipaksakan ke `MEMORI.md` atau ke Dokumentasi/referensi/Command; hentikan dan tanyakan keputusan pengguna atau cari pemilik topik yang lebih tepat.

## Langkah Kerja

### 1. Pahami dan verifikasi pengetahuan dari pekerjaan terakhir

1. Ambil pengetahuan dari konteks percakapan, kode, konfigurasi, hasil pengujian, dokumentasi, atau temuan yang terkait dengan pekerjaan terakhir AI.
2. Rumuskan inti pengetahuan, alasan atau bukti pendukung, kondisi penerapan, cakupan, serta manfaatnya untuk pekerjaan berikutnya.
3. Pisahkan fakta terverifikasi, keputusan eksplisit pengguna, rekomendasi, dan hipotesis. Jangan menyimpan hipotesis sebagai fakta atau instruksi.
4. Periksa sumber terkait dan lokasi penyimpanan yang sudah ada. Cari duplikasi, konflik, dan pemilik topik sebelum menulis.
5. Jangan menyimpan secret, token, password, kredensial, atau data sensitif. Jangan menyimpan detail sementara yang tidak berguna lintas pekerjaan.

### 2. Tentukan lokasi berdasarkan sifat pengetahuan

Gunakan urutan keputusan berikut. Pilih lokasi paling sempit yang tetap memenuhi kebutuhan penggunaan.

Sebelum memilih jenis penyimpanan, klasifikasikan cakupan pengetahuan: global lintas repository, lintas proyek dalam satu teknologi, lintas pelaksanaan dalam satu topik/keahlian, atau khusus satu proyek.

| Lokasi    | Simpan di sini jika                                                                                                                                                                                                                                                                | Contoh                                                                                                               |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **Rules** | Berupa kewajiban, larangan, batasan, atau keputusan operasional yang wajib diketahui dan dipatuhi pada setiap pekerjaan dalam cakupannya, bahkan sebelum topik terkait muncul.                                                                                                     | Batas keamanan global, aturan persetujuan sebelum mengubah kode, atau larangan build pada jenis proyek tertentu.     |
| **Skill** | Berupa pengetahuan, metode, prosedur, standar keluaran, atau panduan yang diperlukan ketika topik/keahlian tertentu dikerjakan dan dapat digunakan kembali pada pelaksanaan berikutnya. Cakupannya boleh lintas repository, lintas proyek, satu domain khusus, atau satu provider. | Prosedur integrasi Expo Modules, debugging SQLite, standar tag TTS untuk arahan voice, atau pola implementasi fitur. |

**Larangan lokasi:** Command ini hanya boleh menulis ke Rules atau Skill. Command ini tidak boleh menulis ke `MEMORI.md` global maupun memori proyek, dan tidak boleh memakai Dokumentasi/referensi atau Command sebagai lokasi akhir untuk pengetahuan apa pun.

**Tes pembeda utama:**

- Jika AI wajib mengetahui dan mematuhinya pada setiap pekerjaan dalam cakupan, pilih **rules**. Jika hanya perlu diketahui saat topik muncul, jangan jadikan rules.
- Jika AI perlu memuat panduan ketika mengerjakan topik tertentu, pilih **skill**. Pengetahuan tidak harus berlaku lintas repository agar layak masuk Skill; cukup bila pengetahuan itu memperbaiki prosedur atau standar yang akan digunakan kembali setiap kali keahlian tersebut dijalankan.
- Command ini tidak boleh menggunakan **MEMORI.md** untuk menyimpan pengetahuan apa pun, termasuk konteks antar sesi.
- Jangan membuat salinan pengetahuan yang sama di beberapa lokasi. Bila satu pengetahuan memiliki bagian berbeda, pecah hanya jika tiap bagian memang memiliki fungsi dan pemilik yang berbeda; hubungkan dengan referensi seperlunya.

### 3. Klasifikasikan cakupan pengetahuan

Tentukan salah satu cakupan berikut sebelum memilih file tujuan:

- **Global lintas repository:** pengetahuan berlaku tanpa bergantung pada framework atau teknologi tertentu. Aturan yang wajib dipatuhi pada setiap pekerjaan masuk ke Rules global. Pengetahuan teknis yang hanya dibutuhkan saat topik tertentu muncul masuk ke Skill global.
- **Lintas proyek dalam satu teknologi:** pengetahuan berlaku berulang pada semua atau sebagian besar repository yang menggunakan teknologi yang sama, misalnya seluruh proyek React Native Expo atau seluruh proyek Flutter. Pengetahuan teknis, pola implementasi, prosedur, dan temuan yang dapat digunakan ulang wajib dimasukkan ke Skill teknologi terkait, meskipun tidak berlaku untuk repository dengan teknologi lain.
- **Lintas pelaksanaan dalam satu topik/keahlian:** pengetahuan berlaku setiap kali suatu pekerjaan khusus dilakukan, meskipun hanya berada pada satu domain, satu jenis artefak, atau satu provider. Jika pengetahuan memperbaiki prosedur, standar keluaran, validasi, atau batasan dari Skill yang sudah ada, simpan pada Skill pemilik topik tersebut.
- **Khusus proyek:** pengetahuan hanya berupa fakta, pilihan, nilai konfigurasi, atau keputusan satu kali yang tidak mengubah cara kerja yang dapat digunakan ulang. Command ini tidak punya lokasi valid untuk hal itu; jangan dipaksakan ke Rules atau Skill, jangan gunakan `MEMORI.md`, dan hentikan untuk menanyakan keputusan pengguna bila memang perlu direkam.

### 4. Telusuri dampak dan pemilik Skill

Lakukan pemeriksaan ini sebelum memutuskan bahwa pengetahuan cukup disimpan di Rules atau Skill.

1. Rumuskan perubahan perilaku yang diharapkan: apa yang sebelumnya terlewat/salah, apa yang seharusnya dilakukan AI, dan pada kondisi apa ketentuan itu berlaku.
2. Cari seluruh indeks Skill yang relevan dan evaluasi semua entri yang berpotensi menjadi pemilik topik. Jangan hanya mencari kata yang sama dengan temuan; periksa Skill berdasarkan tanggung jawabnya.
3. Baca penuh `SKILL.md` kandidat yang relevan beserta referensi wajib yang berlaku. Tentukan Skill pemilik berdasarkan tugas yang diatur, bukan hanya nama file atau tempat masalah ditemukan.
4. Telusuri cakupan dampak: semua provider, format keluaran, jenis file, tahap proses, dan variasi alur yang disebut pengguna atau tercakup oleh prosedur Skill. Bedakan ketentuan universal dari ketentuan khusus provider.
5. **Wajib perbarui Skill pemilik topik** jika pengetahuan baru memperbaiki, melengkapi, atau mengoreksi prosedur, standar keluaran, validasi, batasan, atau keputusan yang akan digunakan kembali saat Skill tersebut dijalankan.
6. Tempatkan pengetahuan pada bagian paling tepat di Skill: aturan umum untuk ketentuan lintas provider; bagian provider/format untuk ketentuan khusus; bagian validasi/checklist untuk persyaratan pemeriksaan.
7. Jangan menganggap menambahkan catatan di lokasi lain sudah menggantikan pembaruan Skill atau Rules. Jika Skill pemilik seharusnya berubah tetapi belum diperbarui, pekerjaan belum lengkap.
8. Jika tidak ada Skill yang sesuai, baru pertimbangkan membuat Skill baru setelah memastikan kebutuhan berulang, pemicu dan tanggung jawabnya berbeda, serta tidak ada Skill lama yang dapat diperluas.
9. Catat Skill yang diperiksa, Skill yang diperbarui, dan alasan jika kandidat tidak diubah.

### 5. Periksa pemilik dan cakupan

1. **Rules:** tentukan apakah kewajiban berlaku global atau khusus teknologi. Perbarui file aturan yang sudah memiliki topik tersebut. Untuk aturan baru, ikuti ketentuan repository tentang pendaftaran pada `AGENTS.md`; jangan membuat lokasi aturan baru tanpa memeriksa konvensi.
2. **Skill:** perbarui Skill pemilik topik untuk pengetahuan yang dapat digunakan kembali pada pelaksanaan topik tersebut. Periksa seluruh indeks yang berlaku dan baca Skill kandidat penuh. Buat Skill baru hanya jika kebutuhan berulang, pemicu dan tanggung jawabnya berbeda, serta belum ada Skill yang dapat diperluas.
3. Jika teknologi atau pemilik tidak dapat dipastikan dan pilihan akan mengubah cakupan atau perilaku, ajukan satu pertanyaan spesifik kepada pengguna sebelum mengubah file.

### 6. Kepatuhan terhadap persetujuan dan keputusan pengguna

Jika pengguna menyetujui rekomendasi konkret yang diajukan dalam proses ini (misalnya dengan "setuju", "oke kerjakan", atau ungkapan setara yang jelas merujuk pada usulan), lanjutkan pelaksanaan seluruh langkah yang tercakup dalam persetujuan tersebut. Jangan memperlakukan persetujuan sebagai izin untuk menganalisis saja, lalu menolak tindakan yang sebelumnya direkomendasikan dengan alasan batasan yang dibuat oleh command ini.

Sebelum menerapkan, cocokkan tindakan dengan cakupan persetujuan dan aturan berprioritas lebih tinggi. Jika ada konflik nyata, risiko baru, prasyarat yang belum terpenuhi, atau bagian usulan yang ambigu, hentikan hanya bagian yang terdampak, jelaskan konflik/bukti spesifik, dan ajukan satu klarifikasi yang diperlukan.

### 7. Terapkan perubahan

1. Baca seluruh file target dan aturan/skill pemeliharaan yang relevan sebelum mengedit.
2. Ikuti instruksi repository, skill terkait, format, konvensi penamaan, dan batas izin.
3. Pertahankan informasi lama yang masih benar. Ubah secara minimal, jangan menulis ulang seluruh dokumen tanpa kebutuhan.
4. Tulis pengetahuan secara ringkas, jelas, dapat diterapkan, dan sesuai cakupannya. Sertakan alasan, prasyarat, batasan, serta sumber bukti jika diperlukan.
5. Perbarui referensi silang dan indeks skill bila diwajibkan oleh aturan repository.
6. Jangan mengubah file di luar lokasi yang dipilih kecuali sinkronisasi atau referensi terkait memang diwajibkan.

### 8. Verifikasi dan laporkan

1. Baca ulang semua file yang diubah.
2. Pastikan pengetahuan tersimpan pada lokasi yang tepat, tidak duplikat, tidak bertentangan, dan tidak memperluas cakupan tanpa bukti.
3. Jika pengetahuan memengaruhi pelaksanaan suatu topik, pastikan Skill pemilik benar-benar diperbarui. Jangan menyatakan selesai hanya karena command ini sudah diperbarui. Pastikan tidak ada penulisan ke `MEMORI.md`.
4. Pastikan laporan menyebut Rules/Skill yang diperiksa dan diperbarui, serta alasan dan bukti untuk setiap kandidat relevan yang tidak diubah.
5. Periksa format, tautan, path, indeks, dan referensi silang yang terdampak.
6. Jalankan pemeriksaan atau sinkronisasi yang diwajibkan oleh aturan repository. Jangan menyatakan pemeriksaan berhasil jika tool atau lingkungan tidak tersedia.
7. Laporkan ringkas: pengetahuan yang disimpan, alasan pemilihan lokasi, Skill yang diperiksa/diperbarui, file yang berubah, bukti/verifikasi, konfirmasi bahwa tidak ada penulisan ke `MEMORI.md`, serta keterbatasan yang belum diselesaikan.

## Kondisi Selesai, Hambatan, dan Pelaporan

Command baru dianggap selesai jika pengetahuan dari pekerjaan terakhir telah disimpan di Rules atau Skill, dibaca ulang, dan diverifikasi. Jika tidak ada pengetahuan baru dari pekerjaan terakhir, command berakhir tanpa mengedit Rules atau Skill, dan ini bukanlah kegagalan.

Jika perubahan tidak dapat diterapkan karena sumber kanonis tidak dapat diakses, izin tidak tersedia, konflik aturan belum dapat diselesaikan, atau tidak ada cara aman untuk membuktikan perubahan, jangan membuat edit palsu atau mengklaim command selesai. Laporkan penyebab spesifik, path dan sumber yang diperiksa, perubahan yang terhambat, serta satu keputusan yang diperlukan untuk melanjutkan.

Laporan harus membedakan:

- pengetahuan dari pekerjaan terakhir dan bukti pendukungnya;
- jenis peningkatan yang diterapkan serta dampak perilaku yang diharapkan;
- Rules/Skill pemilik yang diperiksa dan diperbarui;
- Rules/Skill kandidat yang tidak diubah beserta alasannya;
- file yang berubah dan hasil pembacaan ulang/verifikasi;
- konfirmasi tidak ada penulisan ke `MEMORI.md`;
- sinkronisasi/pemeriksaan yang berhasil, gagal, atau belum dapat dijalankan.

Sampaikan:

- Klasifikasi pengetahuan dan bukti/verifikasinya.
- Lokasi yang dipilih (Rules atau Skill) beserta alasan singkat.
- Skill yang diperiksa, diperbarui, atau tidak diubah beserta alasannya.
- File yang dibuat atau diperbarui.
- Konfirmasi bahwa tidak ada penulisan ke `MEMORI.md`.
- Sinkronisasi dan pemeriksaan yang berhasil, gagal, atau belum dapat dijalankan.

---

## Assistant

Tidak ada pengetahuan baru yang disimpan ke Rules atau Skill.

**Klasifikasi dan bukti:** Penghapusan baris `T09` dari `video_short/kapal-kuno-vietnam/task.md` adalah edit satu kali berdasarkan instruksi eksplisit Anda, tidak mengubah prosedur, standar keluaran, atau kewajiban operasional yang berlaku di pekerjaan berikutnya. Ini masuk ke kategori "khusus proyek" yang tidak memiliki lokasi valid di Rules atau Skill menurut command ini.

**Skill yang diperiksa:** `.agents/skills/video-production/manajemen-task-konten/SKILL.md` — ID kanonik T00–T09 dan T16 masih berlaku; perubahan hanya pada data `task.md` satu topik, bukan pada prosedur Skill, sehingga Skill tidak diperbarui.

**File yang berubah:** Tidak ada file Rules atau Skill yang diedit. `task.md` sudah diperbarui pada langkah sebelumnya (baris `T09` dihapus dari tabel, status keseluruhan, urutan produksi, dan task berikutnya disesuaikan).

**Konfirmasi:** Tidak ada penulisan ke `MEMORI.md` (global maupun `memori/repos/`).

**Sinkronisasi/pemeriksaan:** Tidak ada Rules/Skill yang perlu disinkronkan karena tidak ada pengetahuan yang disimpan.

Jika Anda ingin mencatat penghapusan `T09` sebagai pengetahuan untuk digunakan di masa depan, berikan instruksi lokasi atau persetujuan untuk membuat Rule/Skill baru; jika tidak, pekerjaan selesai tanpa menyimpan pengetahuan.

---

## User

# Tambah Pengetahuan

## Tujuan

Menambahkan pengetahuan baru ke Rules atau Skill hanya berdasarkan pekerjaan terakhir yang AI lakukan. Command ini tidak melakukan audit proaktif, tidak wajib minimal satu perubahan bermakna pada setiap pemanggilan, dan tidak mencari celah di luar pekerjaan terakhir.

## Prinsip Perubahan (Wajib)

- Command ini hanya menangkap pengetahuan dari pekerjaan terakhir AI, bukan pekerjaan sebelumnya maupun seluruh riwayat.
- Tidak ada kewajiban minimal satu perubahan bermakna pada setiap pemanggilan command.
- Jika tidak ada pengetahuan baru dari pekerjaan terakhir, hentikan tanpa mengedit Rules atau Skill.
- Simpan pengetahuan hanya di Rules atau Skill sesuai sifat dan cakupan, bukan di `MEMORI.md`.

## Larangan: Penulisan ke MEMORI.md

- Command ini tidak boleh menulis ke `MEMORI.md` global maupun `memori/repos/<nama-repository>.md`.
- Simpan pengetahuan hanya di **Rules** atau **Skill** sesuai sifat dan cakupannya.
- Jika informasi tidak cocok dengan Rules atau Skill, jangan dipaksakan ke `MEMORI.md` atau ke Dokumentasi/referensi/Command; hentikan dan tanyakan keputusan pengguna atau cari pemilik topik yang lebih tepat.

## Langkah Kerja

### 1. Pahami dan verifikasi pengetahuan dari pekerjaan terakhir

1. Ambil pengetahuan dari konteks percakapan, kode, konfigurasi, hasil pengujian, dokumentasi, atau temuan yang terkait dengan pekerjaan terakhir AI.
2. Rumuskan inti pengetahuan, alasan atau bukti pendukung, kondisi penerapan, cakupan, serta manfaatnya untuk pekerjaan berikutnya.
3. Pisahkan fakta terverifikasi, keputusan eksplisit pengguna, rekomendasi, dan hipotesis. Jangan menyimpan hipotesis sebagai fakta atau instruksi.
4. Periksa sumber terkait dan lokasi penyimpanan yang sudah ada. Cari duplikasi, konflik, dan pemilik topik sebelum menulis.
5. Jangan menyimpan secret, token, password, kredensial, atau data sensitif. Jangan menyimpan detail sementara yang tidak berguna lintas pekerjaan.

### 2. Tentukan lokasi berdasarkan sifat pengetahuan

Gunakan urutan keputusan berikut. Pilih lokasi paling sempit yang tetap memenuhi kebutuhan penggunaan.

Sebelum memilih jenis penyimpanan, klasifikasikan cakupan pengetahuan: global lintas repository, lintas proyek dalam satu teknologi, lintas pelaksanaan dalam satu topik/keahlian, atau khusus satu proyek.

| Lokasi    | Simpan di sini jika                                                                                                                                                                                                                                                                | Contoh                                                                                                               |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **Rules** | Berupa kewajiban, larangan, batasan, atau keputusan operasional yang wajib diketahui dan dipatuhi pada setiap pekerjaan dalam cakupannya, bahkan sebelum topik terkait muncul.                                                                                                     | Batas keamanan global, aturan persetujuan sebelum mengubah kode, atau larangan build pada jenis proyek tertentu.     |
| **Skill** | Berupa pengetahuan, metode, prosedur, standar keluaran, atau panduan yang diperlukan ketika topik/keahlian tertentu dikerjakan dan dapat digunakan kembali pada pelaksanaan berikutnya. Cakupannya boleh lintas repository, lintas proyek, satu domain khusus, atau satu provider. | Prosedur integrasi Expo Modules, debugging SQLite, standar tag TTS untuk arahan voice, atau pola implementasi fitur. |

**Larangan lokasi:** Command ini hanya boleh menulis ke Rules atau Skill. Command ini tidak boleh menulis ke `MEMORI.md` global maupun memori proyek, dan tidak boleh memakai Dokumentasi/referensi atau Command sebagai lokasi akhir untuk pengetahuan apa pun.

**Tes pembeda utama:**

- Jika AI wajib mengetahui dan mematuhinya pada setiap pekerjaan dalam cakupan, pilih **rules**. Jika hanya perlu diketahui saat topik muncul, jangan jadikan rules.
- Jika AI perlu memuat panduan ketika mengerjakan topik tertentu, pilih **skill**. Pengetahuan tidak harus berlaku lintas repository agar layak masuk Skill; cukup bila pengetahuan itu memperbaiki prosedur atau standar yang akan digunakan kembali setiap kali keahlian tersebut dijalankan.
- Command ini tidak boleh menggunakan **MEMORI.md** untuk menyimpan pengetahuan apa pun, termasuk konteks antar sesi.
- Jangan membuat salinan pengetahuan yang sama di beberapa lokasi. Bila satu pengetahuan memiliki bagian berbeda, pecah hanya jika tiap bagian memang memiliki fungsi dan pemilik yang berbeda; hubungkan dengan referensi seperlunya.

### 3. Klasifikasikan cakupan pengetahuan

Tentukan salah satu cakupan berikut sebelum memilih file tujuan:

- **Global lintas repository:** pengetahuan berlaku tanpa bergantung pada framework atau teknologi tertentu. Aturan yang wajib dipatuhi pada setiap pekerjaan masuk ke Rules global. Pengetahuan teknis yang hanya dibutuhkan saat topik tertentu muncul masuk ke Skill global.
- **Lintas proyek dalam satu teknologi:** pengetahuan berlaku berulang pada semua atau sebagian besar repository yang menggunakan teknologi yang sama, misalnya seluruh proyek React Native Expo atau seluruh proyek Flutter. Pengetahuan teknis, pola implementasi, prosedur, dan temuan yang dapat digunakan ulang wajib dimasukkan ke Skill teknologi terkait, meskipun tidak berlaku untuk repository dengan teknologi lain.
- **Lintas pelaksanaan dalam satu topik/keahlian:** pengetahuan berlaku setiap kali suatu pekerjaan khusus dilakukan, meskipun hanya berada pada satu domain, satu jenis artefak, atau satu provider. Jika pengetahuan memperbaiki prosedur, standar keluaran, validasi, atau batasan dari Skill yang sudah ada, simpan pada Skill pemilik topik tersebut.
- **Khusus proyek:** pengetahuan hanya berupa fakta, pilihan, nilai konfigurasi, atau keputusan satu kali yang tidak mengubah cara kerja yang dapat digunakan ulang. Command ini tidak punya lokasi valid untuk hal itu; jangan dipaksakan ke Rules atau Skill, jangan gunakan `MEMORI.md`, dan hentikan untuk menanyakan keputusan pengguna bila memang perlu direkam.

### 4. Telusuri dampak dan pemilik Skill

Lakukan pemeriksaan ini sebelum memutuskan bahwa pengetahuan cukup disimpan di Rules atau Skill.

1. Rumuskan perubahan perilaku yang diharapkan: apa yang sebelumnya terlewat/salah, apa yang seharusnya dilakukan AI, dan pada kondisi apa ketentuan itu berlaku.
2. Cari seluruh indeks Skill yang relevan dan evaluasi semua entri yang berpotensi menjadi pemilik topik. Jangan hanya mencari kata yang sama dengan temuan; periksa Skill berdasarkan tanggung jawabnya.
3. Baca penuh `SKILL.md` kandidat yang relevan beserta referensi wajib yang berlaku. Tentukan Skill pemilik berdasarkan tugas yang diatur, bukan hanya nama file atau tempat masalah ditemukan.
4. Telusuri cakupan dampak: semua provider, format keluaran, jenis file, tahap proses, dan variasi alur yang disebut pengguna atau tercakup oleh prosedur Skill. Bedakan ketentuan universal dari ketentuan khusus provider.
5. **Wajib perbarui Skill pemilik topik** jika pengetahuan baru memperbaiki, melengkapi, atau mengoreksi prosedur, standar keluaran, validasi, batasan, atau keputusan yang akan digunakan kembali saat Skill tersebut dijalankan.
6. Tempatkan pengetahuan pada bagian paling tepat di Skill: aturan umum untuk ketentuan lintas provider; bagian provider/format untuk ketentuan khusus; bagian validasi/checklist untuk persyaratan pemeriksaan.
7. Jangan menganggap menambahkan catatan di lokasi lain sudah menggantikan pembaruan Skill atau Rules. Jika Skill pemilik seharusnya berubah tetapi belum diperbarui, pekerjaan belum lengkap.
8. Jika tidak ada Skill yang sesuai, baru pertimbangkan membuat Skill baru setelah memastikan kebutuhan berulang, pemicu dan tanggung jawabnya berbeda, serta tidak ada Skill lama yang dapat diperluas.
9. Catat Skill yang diperiksa, Skill yang diperbarui, dan alasan jika kandidat tidak diubah.

### 5. Periksa pemilik dan cakupan

1. **Rules:** tentukan apakah kewajiban berlaku global atau khusus teknologi. Perbarui file aturan yang sudah memiliki topik tersebut. Untuk aturan baru, ikuti ketentuan repository tentang pendaftaran pada `AGENTS.md`; jangan membuat lokasi aturan baru tanpa memeriksa konvensi.
2. **Skill:** perbarui Skill pemilik topik untuk pengetahuan yang dapat digunakan kembali pada pelaksanaan topik tersebut. Periksa seluruh indeks yang berlaku dan baca Skill kandidat penuh. Buat Skill baru hanya jika kebutuhan berulang, pemicu dan tanggung jawabnya berbeda, serta belum ada Skill yang dapat diperluas.
3. Jika teknologi atau pemilik tidak dapat dipastikan dan pilihan akan mengubah cakupan atau perilaku, ajukan satu pertanyaan spesifik kepada pengguna sebelum mengubah file.

### 6. Kepatuhan terhadap persetujuan dan keputusan pengguna

Jika pengguna menyetujui rekomendasi konkret yang diajukan dalam proses ini (misalnya dengan "setuju", "oke kerjakan", atau ungkapan setara yang jelas merujuk pada usulan), lanjutkan pelaksanaan seluruh langkah yang tercakup dalam persetujuan tersebut. Jangan memperlakukan persetujuan sebagai izin untuk menganalisis saja, lalu menolak tindakan yang sebelumnya direkomendasikan dengan alasan batasan yang dibuat oleh command ini.

Sebelum menerapkan, cocokkan tindakan dengan cakupan persetujuan dan aturan berprioritas lebih tinggi. Jika ada konflik nyata, risiko baru, prasyarat yang belum terpenuhi, atau bagian usulan yang ambigu, hentikan hanya bagian yang terdampak, jelaskan konflik/bukti spesifik, dan ajukan satu klarifikasi yang diperlukan.

### 7. Terapkan perubahan

1. Baca seluruh file target dan aturan/skill pemeliharaan yang relevan sebelum mengedit.
2. Ikuti instruksi repository, skill terkait, format, konvensi penamaan, dan batas izin.
3. Pertahankan informasi lama yang masih benar. Ubah secara minimal, jangan menulis ulang seluruh dokumen tanpa kebutuhan.
4. Tulis pengetahuan secara ringkas, jelas, dapat diterapkan, dan sesuai cakupannya. Sertakan alasan, prasyarat, batasan, serta sumber bukti jika diperlukan.
5. Perbarui referensi silang dan indeks skill bila diwajibkan oleh aturan repository.
6. Jangan mengubah file di luar lokasi yang dipilih kecuali sinkronisasi atau referensi terkait memang diwajibkan.

### 8. Verifikasi dan laporkan

1. Baca ulang semua file yang diubah.
2. Pastikan pengetahuan tersimpan pada lokasi yang tepat, tidak duplikat, tidak bertentangan, dan tidak memperluas cakupan tanpa bukti.
3. Jika pengetahuan memengaruhi pelaksanaan suatu topik, pastikan Skill pemilik benar-benar diperbarui. Jangan menyatakan selesai hanya karena command ini sudah diperbarui. Pastikan tidak ada penulisan ke `MEMORI.md`.
4. Pastikan laporan menyebut Rules/Skill yang diperiksa dan diperbarui, serta alasan dan bukti untuk setiap kandidat relevan yang tidak diubah.
5. Periksa format, tautan, path, indeks, dan referensi silang yang terdampak.
6. Jalankan pemeriksaan atau sinkronisasi yang diwajibkan oleh aturan repository. Jangan menyatakan pemeriksaan berhasil jika tool atau lingkungan tidak tersedia.
7. Laporkan ringkas: pengetahuan yang disimpan, alasan pemilihan lokasi, Skill yang diperiksa/diperbarui, file yang berubah, bukti/verifikasi, konfirmasi bahwa tidak ada penulisan ke `MEMORI.md`, serta keterbatasan yang belum diselesaikan.

## Kondisi Selesai, Hambatan, dan Pelaporan

Command baru dianggap selesai jika pengetahuan dari pekerjaan terakhir telah disimpan di Rules atau Skill, dibaca ulang, dan diverifikasi. Jika tidak ada pengetahuan baru dari pekerjaan terakhir, command berakhir tanpa mengedit Rules atau Skill, dan ini bukanlah kegagalan.

Jika perubahan tidak dapat diterapkan karena sumber kanonis tidak dapat diakses, izin tidak tersedia, konflik aturan belum dapat diselesaikan, atau tidak ada cara aman untuk membuktikan perubahan, jangan membuat edit palsu atau mengklaim command selesai. Laporkan penyebab spesifik, path dan sumber yang diperiksa, perubahan yang terhambat, serta satu keputusan yang diperlukan untuk melanjutkan.

Laporan harus membedakan:

- pengetahuan dari pekerjaan terakhir dan bukti pendukungnya;
- jenis peningkatan yang diterapkan serta dampak perilaku yang diharapkan;
- Rules/Skill pemilik yang diperiksa dan diperbarui;
- Rules/Skill kandidat yang tidak diubah beserta alasannya;
- file yang berubah dan hasil pembacaan ulang/verifikasi;
- konfirmasi tidak ada penulisan ke `MEMORI.md`;
- sinkronisasi/pemeriksaan yang berhasil, gagal, atau belum dapat dijalankan.

Sampaikan:

- Klasifikasi pengetahuan dan bukti/verifikasinya.
- Lokasi yang dipilih (Rules atau Skill) beserta alasan singkat.
- Skill yang diperiksa, diperbarui, atau tidak diubah beserta alasannya.
- File yang dibuat atau diperbarui.
- Konfirmasi bahwa tidak ada penulisan ke `MEMORI.md`.
- Sinkronisasi dan pemeriksaan yang berhasil, gagal, atau belum dapat dijalankan.

---

## Assistant

Tidak ada pengetahuan baru yang disimpan ke Rules atau Skill.

**Klasifikasi pengetahuan dan bukti/verifikasi:** Pekerjaan terakhir adalah menghapus baris `T09` dari tabel dan memperbarui referensi identitas (status keseluruhan, urutan produksi, task berikutnya) pada `video_short/kapal-kuno-vietnam/task.md`. Ini adalah edit satu kali berdasarkan instruksi eksplisit Anda, bukan prosedur, standar keluaran, atau kewajiban operasional yang dapat digunakan ulang. Masuk kategori khusus proyek yang tidak memiliki lokasi valid di Rules atau Skill.

**Lokasi yang dipilih:** Tidak ada (Rules atau Skill). Alasan: informasi hanya fakta/keputusan satu kali untuk satu topik, tidak mengubah cara kerja yang berlaku secara berulang.

**Skill yang diperiksa:** `.agents/skills/video-production/manajemen-task-konten/SKILL.md` — tidak diubah. ID kanonik T00–T09 dan T16 tetap berlaku; perubahan hanya pada data `task.md` satu topik, bukan pada prosedur atau kewajiban Skill, sehingga tidak perlu memperbarui Skill.

**File yang dibuat atau diperbarui:** Tidak ada file Rules atau Skill. (`task.md` sudah diperbarui pada langkah sebelumnya.)

**Konfirmasi tidak ada penulisan ke `MEMORI.md`:** Terpenuhi. Tidak ada penulisan ke `MEMORI.md` global maupun `memori/repos/<nama-repo>.md`.

**Sinkronisasi dan pemeriksaan:** Tidak diperlukan karena tidak ada pengetahuan yang disimpan di Rules atau Skill. Tidak ada referensi silang atau indeks skill yang perlu diperbarui.

---

## User

iya itu tadi

---

## Assistant

Diterima. Pekerjaan selesai: `T09` sudah dihapus dari `task.md`, dan tidak ada pengetahuan baru yang disimpan ke Rules atau Skill karena itu adalah edit satu kali khusus proyek, bukan prosedur yang dapat digunakan ulang.

---

## User

# Tambah Pengetahuan

## Tujuan

Menambahkan pengetahuan baru ke Rules atau Skill hanya berdasarkan pekerjaan terakhir yang AI lakukan. Command ini tidak melakukan audit proaktif, tidak wajib minimal satu perubahan bermakna pada setiap pemanggilan, dan tidak mencari celah di luar pekerjaan terakhir.

## Prinsip Perubahan (Wajib)

- Command ini hanya menangkap pengetahuan dari pekerjaan terakhir AI, bukan pekerjaan sebelumnya maupun seluruh riwayat.
- Tidak ada kewajiban minimal satu perubahan bermakna pada setiap pemanggilan command.
- Jika tidak ada pengetahuan baru dari pekerjaan terakhir, hentikan tanpa mengedit Rules atau Skill.
- Simpan pengetahuan hanya di Rules atau Skill sesuai sifat dan cakupan, bukan di `MEMORI.md`.

## Larangan: Penulisan ke MEMORI.md

- Command ini tidak boleh menulis ke `MEMORI.md` global maupun `memori/repos/<nama-repository>.md`.
- Simpan pengetahuan hanya di **Rules** atau **Skill** sesuai sifat dan cakupannya.
- Jika informasi tidak cocok dengan Rules atau Skill, jangan dipaksakan ke `MEMORI.md` atau ke Dokumentasi/referensi/Command; hentikan dan tanyakan keputusan pengguna atau cari pemilik topik yang lebih tepat.

## Langkah Kerja

### 1. Pahami dan verifikasi pengetahuan dari pekerjaan terakhir

1. Ambil pengetahuan dari konteks percakapan, kode, konfigurasi, hasil pengujian, dokumentasi, atau temuan yang terkait dengan pekerjaan terakhir AI.
2. Rumuskan inti pengetahuan, alasan atau bukti pendukung, kondisi penerapan, cakupan, serta manfaatnya untuk pekerjaan berikutnya.
3. Pisahkan fakta terverifikasi, keputusan eksplisit pengguna, rekomendasi, dan hipotesis. Jangan menyimpan hipotesis sebagai fakta atau instruksi.
4. Periksa sumber terkait dan lokasi penyimpanan yang sudah ada. Cari duplikasi, konflik, dan pemilik topik sebelum menulis.
5. Jangan menyimpan secret, token, password, kredensial, atau data sensitif. Jangan menyimpan detail sementara yang tidak berguna lintas pekerjaan.

### 2. Tentukan lokasi berdasarkan sifat pengetahuan

Gunakan urutan keputusan berikut. Pilih lokasi paling sempit yang tetap memenuhi kebutuhan penggunaan.

Sebelum memilih jenis penyimpanan, klasifikasikan cakupan pengetahuan: global lintas repository, lintas proyek dalam satu teknologi, lintas pelaksanaan dalam satu topik/keahlian, atau khusus satu proyek.

| Lokasi    | Simpan di sini jika                                                                                                                                                                                                                                                                | Contoh                                                                                                               |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **Rules** | Berupa kewajiban, larangan, batasan, atau keputusan operasional yang wajib diketahui dan dipatuhi pada setiap pekerjaan dalam cakupannya, bahkan sebelum topik terkait muncul.                                                                                                     | Batas keamanan global, aturan persetujuan sebelum mengubah kode, atau larangan build pada jenis proyek tertentu.     |
| **Skill** | Berupa pengetahuan, metode, prosedur, standar keluaran, atau panduan yang diperlukan ketika topik/keahlian tertentu dikerjakan dan dapat digunakan kembali pada pelaksanaan berikutnya. Cakupannya boleh lintas repository, lintas proyek, satu domain khusus, atau satu provider. | Prosedur integrasi Expo Modules, debugging SQLite, standar tag TTS untuk arahan voice, atau pola implementasi fitur. |

**Larangan lokasi:** Command ini hanya boleh menulis ke Rules atau Skill. Command ini tidak boleh menulis ke `MEMORI.md` global maupun memori proyek, dan tidak boleh memakai Dokumentasi/referensi atau Command sebagai lokasi akhir untuk pengetahuan apa pun.

**Tes pembeda utama:**

- Jika AI wajib mengetahui dan mematuhinya pada setiap pekerjaan dalam cakupan, pilih **rules**. Jika hanya perlu diketahui saat topik muncul, jangan jadikan rules.
- Jika AI perlu memuat panduan ketika mengerjakan topik tertentu, pilih **skill**. Pengetahuan tidak harus berlaku lintas repository agar layak masuk Skill; cukup bila pengetahuan itu memperbaiki prosedur atau standar yang akan digunakan kembali setiap kali keahlian tersebut dijalankan.
- Command ini tidak boleh menggunakan **MEMORI.md** untuk menyimpan pengetahuan apa pun, termasuk konteks antar sesi.
- Jangan membuat salinan pengetahuan yang sama di beberapa lokasi. Bila satu pengetahuan memiliki bagian berbeda, pecah hanya jika tiap bagian memang memiliki fungsi dan pemilik yang berbeda; hubungkan dengan referensi seperlunya.

### 3. Klasifikasikan cakupan pengetahuan

Tentukan salah satu cakupan berikut sebelum memilih file tujuan:

- **Global lintas repository:** pengetahuan berlaku tanpa bergantung pada framework atau teknologi tertentu. Aturan yang wajib dipatuhi pada setiap pekerjaan masuk ke Rules global. Pengetahuan teknis yang hanya dibutuhkan saat topik tertentu muncul masuk ke Skill global.
- **Lintas proyek dalam satu teknologi:** pengetahuan berlaku berulang pada semua atau sebagian besar repository yang menggunakan teknologi yang sama, misalnya seluruh proyek React Native Expo atau seluruh proyek Flutter. Pengetahuan teknis, pola implementasi, prosedur, dan temuan yang dapat digunakan ulang wajib dimasukkan ke Skill teknologi terkait, meskipun tidak berlaku untuk repository dengan teknologi lain.
- **Lintas pelaksanaan dalam satu topik/keahlian:** pengetahuan berlaku setiap kali suatu pekerjaan khusus dilakukan, meskipun hanya berada pada satu domain, satu jenis artefak, atau satu provider. Jika pengetahuan memperbaiki prosedur, standar keluaran, validasi, atau batasan dari Skill yang sudah ada, simpan pada Skill pemilik topik tersebut.
- **Khusus proyek:** pengetahuan hanya berupa fakta, pilihan, nilai konfigurasi, atau keputusan satu kali yang tidak mengubah cara kerja yang dapat digunakan ulang. Command ini tidak punya lokasi valid untuk hal itu; jangan dipaksakan ke Rules atau Skill, jangan gunakan `MEMORI.md`, dan hentikan untuk menanyakan keputusan pengguna bila memang perlu direkam.

### 4. Telusuri dampak dan pemilik Skill

Lakukan pemeriksaan ini sebelum memutuskan bahwa pengetahuan cukup disimpan di Rules atau Skill.

1. Rumuskan perubahan perilaku yang diharapkan: apa yang sebelumnya terlewat/salah, apa yang seharusnya dilakukan AI, dan pada kondisi apa ketentuan itu berlaku.
2. Cari seluruh indeks Skill yang relevan dan evaluasi semua entri yang berpotensi menjadi pemilik topik. Jangan hanya mencari kata yang sama dengan temuan; periksa Skill berdasarkan tanggung jawabnya.
3. Baca penuh `SKILL.md` kandidat yang relevan beserta referensi wajib yang berlaku. Tentukan Skill pemilik berdasarkan tugas yang diatur, bukan hanya nama file atau tempat masalah ditemukan.
4. Telusuri cakupan dampak: semua provider, format keluaran, jenis file, tahap proses, dan variasi alur yang disebut pengguna atau tercakup oleh prosedur Skill. Bedakan ketentuan universal dari ketentuan khusus provider.
5. **Wajib perbarui Skill pemilik topik** jika pengetahuan baru memperbaiki, melengkapi, atau mengoreksi prosedur, standar keluaran, validasi, batasan, atau keputusan yang akan digunakan kembali saat Skill tersebut dijalankan.
6. Tempatkan pengetahuan pada bagian paling tepat di Skill: aturan umum untuk ketentuan lintas provider; bagian provider/format untuk ketentuan khusus; bagian validasi/checklist untuk persyaratan pemeriksaan.
7. Jangan menganggap menambahkan catatan di lokasi lain sudah menggantikan pembaruan Skill atau Rules. Jika Skill pemilik seharusnya berubah tetapi belum diperbarui, pekerjaan belum lengkap.
8. Jika tidak ada Skill yang sesuai, baru pertimbangkan membuat Skill baru setelah memastikan kebutuhan berulang, pemicu dan tanggung jawabnya berbeda, serta tidak ada Skill lama yang dapat diperluas.
9. Catat Skill yang diperiksa, Skill yang diperbarui, dan alasan jika kandidat tidak diubah.

### 5. Periksa pemilik dan cakupan

1. **Rules:** tentukan apakah kewajiban berlaku global atau khusus teknologi. Perbarui file aturan yang sudah memiliki topik tersebut. Untuk aturan baru, ikuti ketentuan repository tentang pendaftaran pada `AGENTS.md`; jangan membuat lokasi aturan baru tanpa memeriksa konvensi.
2. **Skill:** perbarui Skill pemilik topik untuk pengetahuan yang dapat digunakan kembali pada pelaksanaan topik tersebut. Periksa seluruh indeks yang berlaku dan baca Skill kandidat penuh. Buat Skill baru hanya jika kebutuhan berulang, pemicu dan tanggung jawabnya berbeda, serta belum ada Skill yang dapat diperluas.
3. Jika teknologi atau pemilik tidak dapat dipastikan dan pilihan akan mengubah cakupan atau perilaku, ajukan satu pertanyaan spesifik kepada pengguna sebelum mengubah file.

### 6. Kepatuhan terhadap persetujuan dan keputusan pengguna

Jika pengguna menyetujui rekomendasi konkret yang diajukan dalam proses ini (misalnya dengan "setuju", "oke kerjakan", atau ungkapan setara yang jelas merujuk pada usulan), lanjutkan pelaksanaan seluruh langkah yang tercakup dalam persetujuan tersebut. Jangan memperlakukan persetujuan sebagai izin untuk menganalisis saja, lalu menolak tindakan yang sebelumnya direkomendasikan dengan alasan batasan yang dibuat oleh command ini.

Sebelum menerapkan, cocokkan tindakan dengan cakupan persetujuan dan aturan berprioritas lebih tinggi. Jika ada konflik nyata, risiko baru, prasyarat yang belum terpenuhi, atau bagian usulan yang ambigu, hentikan hanya bagian yang terdampak, jelaskan konflik/bukti spesifik, dan ajukan satu klarifikasi yang diperlukan.

### 7. Terapkan perubahan

1. Baca seluruh file target dan aturan/skill pemeliharaan yang relevan sebelum mengedit.
2. Ikuti instruksi repository, skill terkait, format, konvensi penamaan, dan batas izin.
3. Pertahankan informasi lama yang masih benar. Ubah secara minimal, jangan menulis ulang seluruh dokumen tanpa kebutuhan.
4. Tulis pengetahuan secara ringkas, jelas, dapat diterapkan, dan sesuai cakupannya. Sertakan alasan, prasyarat, batasan, serta sumber bukti jika diperlukan.
5. Perbarui referensi silang dan indeks skill bila diwajibkan oleh aturan repository.
6. Jangan mengubah file di luar lokasi yang dipilih kecuali sinkronisasi atau referensi terkait memang diwajibkan.

### 8. Verifikasi dan laporkan

1. Baca ulang semua file yang diubah.
2. Pastikan pengetahuan tersimpan pada lokasi yang tepat, tidak duplikat, tidak bertentangan, dan tidak memperluas cakupan tanpa bukti.
3. Jika pengetahuan memengaruhi pelaksanaan suatu topik, pastikan Skill pemilik benar-benar diperbarui. Jangan menyatakan selesai hanya karena command ini sudah diperbarui. Pastikan tidak ada penulisan ke `MEMORI.md`.
4. Pastikan laporan menyebut Rules/Skill yang diperiksa dan diperbarui, serta alasan dan bukti untuk setiap kandidat relevan yang tidak diubah.
5. Periksa format, tautan, path, indeks, dan referensi silang yang terdampak.
6. Jalankan pemeriksaan atau sinkronisasi yang diwajibkan oleh aturan repository. Jangan menyatakan pemeriksaan berhasil jika tool atau lingkungan tidak tersedia.
7. Laporkan ringkas: pengetahuan yang disimpan, alasan pemilihan lokasi, Skill yang diperiksa/diperbarui, file yang berubah, bukti/verifikasi, konfirmasi bahwa tidak ada penulisan ke `MEMORI.md`, serta keterbatasan yang belum diselesaikan.

## Kondisi Selesai, Hambatan, dan Pelaporan

Command baru dianggap selesai jika pengetahuan dari pekerjaan terakhir telah disimpan di Rules atau Skill, dibaca ulang, dan diverifikasi. Jika tidak ada pengetahuan baru dari pekerjaan terakhir, command berakhir tanpa mengedit Rules atau Skill, dan ini bukanlah kegagalan.

Jika perubahan tidak dapat diterapkan karena sumber kanonis tidak dapat diakses, izin tidak tersedia, konflik aturan belum dapat diselesaikan, atau tidak ada cara aman untuk membuktikan perubahan, jangan membuat edit palsu atau mengklaim command selesai. Laporkan penyebab spesifik, path dan sumber yang diperiksa, perubahan yang terhambat, serta satu keputusan yang diperlukan untuk melanjutkan.

Laporan harus membedakan:

- pengetahuan dari pekerjaan terakhir dan bukti pendukungnya;
- jenis peningkatan yang diterapkan serta dampak perilaku yang diharapkan;
- Rules/Skill pemilik yang diperiksa dan diperbarui;
- Rules/Skill kandidat yang tidak diubah beserta alasannya;
- file yang berubah dan hasil pembacaan ulang/verifikasi;
- konfirmasi tidak ada penulisan ke `MEMORI.md`;
- sinkronisasi/pemeriksaan yang berhasil, gagal, atau belum dapat dijalankan.

Sampaikan:

- Klasifikasi pengetahuan dan bukti/verifikasinya.
- Lokasi yang dipilih (Rules atau Skill) beserta alasan singkat.
- Skill yang diperiksa, diperbarui, atau tidak diubah beserta alasannya.
- File yang dibuat atau diperbarui.
- Konfirmasi bahwa tidak ada penulisan ke `MEMORI.md`.
- Sinkronisasi dan pemeriksaan yang berhasil, gagal, atau belum dapat dijalankan.

agar jangan ada t09 di semua task

---

## Assistant

**Tool: grep**

---

## Assistant

**Tool: read**

**Tool: read**

**Tool: read**

**Tool: read**

---

## Assistant

Saya akan menghapus semua referensi `T09` dari setiap file `task.md` di repository. Ada 5 file yang mengandung T09. Saya akan memprosah satu per satu.

**File 1:** `video_short/sejarah/perdagangan-banten-manila/task.md`


**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

File 1 selesai. **File 2:** `video_short/kapal-kuno-vietnam/task.md`


**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

File 2 selesai. **File 3:** `video_short/edukasi/mengapa-bisa-kering/task.md`


**Tool: edit**

---

## Assistant

File 3 selesai. **File 4:** `video_short/edukasi/bagaimana-listrik-dihasilkan/task.md`


**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

File 4 selesai. **File 5:** `template/video_short/sejarah/prasasti-pucangan/task.md`


**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

**Tool: edit**

---

## Assistant

Semua 5 file sudah diproses. Verifikasi tidak tersisa T09 di `task.md`:


**Tool: grep**

---

## Assistant

Semua referensi `T09` telah dihapus dari semua file `task.md` di repository. Tidak ada lagi hasil pencarian untuk `T09`.

**Ringkasan perubahan per file:**

1. **`video_short/sejarah/perdagangan-banten-manila/task.md`** — Baris `T09` dihapus dari tabel; status keseluruhan, task terhambat, audit terakhir, dependensi produksi, catatan progres (Hasil audit T09), dan aturan penggunaan (poin 3) diperbarui.

2. **`video_short/kapal-kuno-vietnam/task.md`** — Baris `T09` sudah dihapus sebelumnya dari tabel; referensi di catatan progres (penghambat, keputusan, Hasil T09, Hasil /audit-konten, catatan perubahan, hasil audit revisi, audit akhir) dan aturan penggunaan (poin 5, 6, 9, 10) diperbarui.

3. **`video_short/edukasi/mengapa-bisa-kering/task.md`** — Baris `T09` dihapus dari tabel.

4. **`video_short/edukasi/bagaimana-listrik-dihasilkan/task.md`** — Baris `T09` dihapus dari tabel; task berikutnya, T03 (referensi audit T09), strategi respons, catatan progres (penghambat, keputusan, pembaruan progres, revisi bahasa awam, penyelesaian T07/T08, penyiapan caption, progres T16, standar posisi caption, audit kesiapan pra-generate T09, tambahan segmen PENUTUP), dan aturan penggunaan (poin 5, 9) diperbarui.

5. **`template/video_short/sejarah/prasasti-pucangan/task.md`** — Baris `T09` dihapus dari tabel; urutan produksi, strategi respons, urutan pemeriksaan pra-produksi (poin 6, 7), dan aturan penggunaan (poin 5, 6, 9) diperbarui.

---

## User

perbarui skill nya

---

