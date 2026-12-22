# Arahan Animasi — Angklung

**Status:** DRAF ARAHAN ANIMASI  
**Dokumen acuan:** `arahan-video.md` dan `naskah-voice.md`  
**Jumlah adegan:** 9  
**Durasi sasaran:** mengikuti audio final; estimasi storyboard saat ini 65–72 detik  
**Format:** vertikal 9:16  
**Gaya:** diorama miniatur 3D handcrafted, bukan LEGO dan bukan fotorealisme.

## Tujuan dokumen

Dokumen ini menerjemahkan storyboard menjadi instruksi gerak yang lebih spesifik: apa yang bergerak, bagaimana gerak dimulai dan berhenti, bagaimana kamera bergerak, serta bagaimana klip tersambung. Gunakan bersama `arahan-video.md`; dokumen ini tidak mengganti storyboard, tidak mengubah naskah, dan tidak menjadi bukti bahwa audit keselarasan tahap 3 sudah lulus.

Hasil gambar, keyframe, klip animasi, audio, dan render disimpan lokal di luar repository. Repository hanya menyimpan arahan tertulis dan potongan kode referensi.

## 1. Aturan animasi global

### Identitas visual yang harus tetap

- Pertahankan dunia diorama miniatur pedesaan Sunda dengan bahan bambu, kayu, tanah, kain, dan tanaman yang tampak dibuat tangan.
- Gunakan palet hijau padi, hijau daun, cokelat bambu, krem, warna tanah, dan cahaya emas hangat.
- Bentuk angklung harus konsisten: rangka bambu/kayu dengan tabung bambu gantung. Jangan mengubahnya menjadi gitar, seruling, gamelan, atau instrumen lain.
- Figur manusia berupa miniatur generik dengan proporsi, pakaian, dan detail yang konsisten. Jangan membuat potret realistis tokoh sejarah.
- Pertahankan pencahayaan lembut, kedalaman bidang miniatur, tekstur handcrafted, dan komposisi vertikal 9:16.
- Gerakan memiliki bobot dan inersia ringan. Hindari gerak patah, melayang, berubah bentuk, atau terlalu cepat.

### Prinsip gerakan

1. Satu klip memiliki satu aksi utama. Gerak sekunder hanya mendukung aksi utama.
2. Setiap aksi memiliki kondisi awal, gerakan, dan kondisi akhir yang jelas.
3. Mulai dan akhiri gerakan dengan easing lembut; hindari berhenti mendadak.
4. Gerak kamera lambat dan stabil. Jangan menggabungkan zoom, orbit, pan, dan tilt secara bersamaan.
5. Jangan membuat seluruh adegan bergerak terus-menerus. Sisakan jeda visual agar penonton dapat memahami objek.
6. Gunakan gerakan berulang hanya jika sesuai aksi, misalnya angklung digoyangkan atau padi tertiup angin.
7. Gerakan pemain angklung harus terkoordinasi, tetapi tidak semua pemain harus bergerak tepat serentak pada adegan yang menjelaskan kerja sama.
8. Jangan meminta generator membuat tulisan panjang. Tambahkan teks layar saat editing.
9. Jika klip dibuat dari image-to-video, gunakan keyframe yang sudah disetujui sebagai gambar awal dan referensi identitas. Jangan mengubah desain objek demi menghasilkan gerakan.
10. Jangan menambahkan kejadian, tokoh, atribut sejarah, detail upacara, atau simbol resmi yang tidak ada pada storyboard dan riset.

### Gerak yang dilarang

- Angklung melengkung, bertambah tabung, berubah ukuran, atau berubah menjadi alat musik lain.
- Tangan/jari menyatu, bertambah, menembus rangka, atau berpindah posisi secara ajaib.
- Figur berganti pakaian atau wajah di tengah klip.
- Kamera bergetar, berputar cepat, atau melakukan perpindahan ruang tanpa transisi.
- Objek muncul/hilang tanpa sebab visual.
- Gelombang suara, notasi, angka, atau label nada yang seolah-olah merupakan pengukuran faktual.
- Logo, sertifikat, atau dokumen resmi UNESCO palsu.

## 2. Panduan gerak objek berulang

| Objek | Gerakan | Batas gerak |
|---|---|---|
| Angklung | Goyang kiri-kanan pada rangka; tabung bergetar kecil setelah rangka bergerak | Gerak utama berasal dari rangka/tangan; tabung tidak lepas atau berubah bentuk |
| Tangan pemain | Menggenggam rangka, mengangkat sedikit, lalu menggoyang dengan ritme teratur | Jari tetap menempel secara masuk akal; jangan menembus bambu |
| Pemain kelompok | Gerakan bergantian atau serempak sesuai fungsi adegan | Setiap figur mempertahankan instrumen dan posisi |
| Daun dan padi | Ayunan kecil yang searah seperti terkena angin lembut | Jangan bergerak seperti badai |
| Cahaya | Perubahan intensitas sangat halus untuk mengarahkan fokus | Jangan membuat kilatan dramatis atau aura fantasi |
| Kamera | Push-in, pull-back, pan, tilt, atau rack focus secara terpisah | Satu gerakan kamera utama per klip |
| Transisi | Match cut berdasarkan arah gerak, foreground wipe alami, atau dissolve lembut | Jangan gunakan transisi berlebihan atau efek glitch |

## 3. Arahan gerak per adegan

### Adegan 1 — Hook: angklung digoyangkan
**Rentang storyboard:** 0–6 detik  
**Aksi utama:** satu angklung bergoyang untuk memperlihatkan cara menghasilkan bunyi.

- **Kondisi awal:** angklung berdiri tegak di atas alas kayu; tabung diam; latar rumpun bambu blur.
- **Urutan gerak:** angklung miring sedikit ke kiri, melewati posisi tegak, lalu ke kanan. Tabung bambu memberi getaran kecil yang tertinggal sepersekian detik dari gerak rangka.
- **Kondisi akhir:** angklung kembali tegak dan getaran mereda.
- **Kamera:** close-up; push-in lambat sepanjang klip. Kamera tidak ikut bergoyang.
- **Gerak sekunder:** cahaya pagi berubah sangat halus; latar tetap tenang.
- **Sambungan:** akhiri dengan bentuk angklung tetap jelas di tengah frame. Gunakan bentuk rangka sebagai match cut ke adegan 2.
- **Prompt video:** `Animate the exact bamboo angklung from the reference image. It gently tilts left, passes through upright, then tilts right once. The suspended bamboo tubes vibrate subtly with a slight delayed response. The instrument remains structurally identical and firmly assembled. Slow controlled camera push-in, stable miniature diorama background, soft natural morning light, no camera shake, no deformation.`
- **Hindari:** angklung berputar penuh, tabung terlepas, atau gelombang suara yang tampak seperti hasil pengukuran.

### Adegan 2 — Angklung dan tanah Sunda
**Rentang storyboard:** 6–13 detik  
**Aksi utama:** kamera memperkenalkan lingkungan diorama lalu mengarahkan perhatian ke angklung.

- **Kondisi awal:** wide shot vertikal berisi rumah panggung, rumpun bambu, bukit hijau, dan angklung di foreground.
- **Urutan gerak:** kamera melakukan pan perlahan dari kiri ke kanan melewati lingkungan, kemudian berhenti dengan angklung sebagai fokus. Tanaman hanya bergerak sedikit.
- **Kondisi akhir:** angklung berada di area tengah-bawah frame, rumah panggung tetap terlihat sebagai konteks.
- **Kamera:** satu pan lembut; jangan menambahkan orbit atau zoom cepat.
- **Gerak sekunder:** daun bambu bergoyang pelan; tidak ada figur yang melakukan aksi baru.
- **Sambungan:** arahkan fokus ke tabung bambu untuk masuk ke close-up adegan 3.
- **Prompt video:** `Slowly pan across the same handcrafted miniature Sundanese village diorama, passing the stilt house and bamboo grove before settling on the unchanged bamboo angklung in the foreground. Only a faint breeze moves a few leaves. Preserve the exact layout, materials, colors, and vertical composition. Smooth single camera pan, no new buildings or signs.`
- **Hindari:** peta/lokasi spesifik, tulisan nama desa, atau bangunan yang diklaim sebagai tempat asal angklung.

### Adegan 3 — Detail bambu dan cara memegang
**Rentang storyboard:** 13–20 detik  
**Aksi utama:** tangan miniatur mengangkat dan menggoyangkan angklung satu kali.

- **Kondisi awal:** close-up detail serat bambu dan rangka; tangan berada dekat pegangan tetapi belum mengangkat.
- **Urutan gerak:** tangan menutup pegangan, mengangkat angklung sedikit dari posisi awal, menggoyangkannya sekali secara terkendali, lalu menahan posisi.
- **Kondisi akhir:** tangan tetap memegang rangka; angklung utuh dan stabil.
- **Kamera:** macro close-up; pull-back kecil untuk memperlihatkan bentuk alat secara utuh.
- **Gerak sekunder:** tabung bergetar ringan sesudah goyangan.
- **Sambungan:** arah gerak tangan berhenti, lalu potong ke tiga angklung berjajar pada adegan 4.
- **Prompt video:** `A pair of small handcrafted miniature hands carefully grips the angklung frame, lifts it slightly, gives it one gentle controlled shake, and holds it still. Keep finger count and hand anatomy stable. Bamboo tubes respond with a tiny delayed vibration. Subtle camera pull-back, crisp bamboo texture, no object morphing.`
- **Hindari:** jari tambahan, tangan menembus rangka, atau angklung berubah ukuran.

### Adegan 4 — Setiap angklung menghasilkan nada atau akor
**Rentang storyboard:** 20–28 detik  
**Aksi utama:** perhatian berpindah dari satu angklung ke angklung berikutnya.

- **Kondisi awal:** tiga angklung dengan konstruksi konsisten berjajar di atas meja kayu.
- **Urutan gerak:** angklung pertama bergoyang kecil; fokus berpindah ke angklung kedua; kemudian ke angklung ketiga. Perpindahan dilakukan satu per satu, bukan bersamaan.
- **Kondisi akhir:** ketiga angklung terlihat dalam satu komposisi dan kembali diam.
- **Kamera:** rack focus atau pergeseran fokus berurutan; kamera fisik tetap.
- **Gerak sekunder:** highlight cahaya lembut berpindah mengikuti fokus.
- **Sambungan:** komposisi tiga instrumen menjadi jembatan menuju beberapa pemain di adegan 5.
- **Prompt video:** `Three unchanged bamboo angklung instruments stand side by side. The first gives one small shake as focus rests on it, focus then shifts smoothly to the second and finally the third. Each instrument settles before the next becomes active. Static camera, subtle warm highlights, no musical notes, no labels, no extra instruments.`
- **Hindari:** menampilkan notasi, nama nada, atau klaim bahwa ukuran visual tertentu selalu berarti nada tertentu.

### Adegan 5 — Pemain bekerja sama
**Rentang storyboard:** 28–36 detik  
**Aksi utama:** sekelompok pemain menggoyangkan angklung secara terkoordinasi.

- **Kondisi awal:** figur miniatur berdiri berjajar; setiap pemain memegang satu angklung; semua instrumen dalam posisi siap.
- **Urutan gerak:** pemain di sisi kiri memulai goyangan pendek; pemain tengah menyusul; pemain kanan melengkapi gerak. Setelah rangkaian bergantian, kelompok melakukan satu goyangan bersama.
- **Kondisi akhir:** semua pemain menahan angklung pada posisi stabil; formasi kelompok tidak berubah.
- **Kamera:** medium frontal; kamera naik perlahan sedikit untuk memperlihatkan kelompok, tanpa mengubah sudut ekstrem.
- **Gerak sekunder:** tubuh pemain mengikuti gerak tangan secara ringan; jangan membuat tarian atau gerakan panggung yang tidak direncanakan.
- **Sambungan:** gerak kelompok mereda; gunakan foreground tanaman untuk transisi ke sawah.
- **Prompt video:** `A small ensemble of the same generic miniature performers plays together. The left player gently shakes first, the center player follows, then the right player, and finally all players make one coordinated shake. Each person keeps holding their own unchanged angklung. Slight natural body response, slow subtle camera rise, stable formation, no dancing or extra performers.`
- **Hindari:** satu pemain memainkan semua angklung, instrumen berpindah tangan, atau semua pemain bergerak tanpa koordinasi.

### Adegan 6 — Hubungan dengan tradisi pertanian
**Rentang storyboard:** 36–45 detik  
**Aksi utama:** perpindahan visual dari menanam padi ke kelompok pemain angklung.

- **Kondisi awal:** close-up tangan petani miniatur menempatkan bibit padi di lumpur sawah.
- **Urutan gerak:** tangan menekan bibit perlahan ke tanah; kamera bergeser melewati beberapa rumpun padi; komposisi beralih ke kelompok kecil yang memainkan angklung di dekat sawah.
- **Kondisi akhir:** kelompok dan lingkungan sawah terlihat bersama sebagai ilustrasi hubungan budaya dan pertanian.
- **Kamera:** gunakan satu gerak tracking pendek. Bila generator tidak mampu menjaga dua aksi dalam satu klip, pecah menjadi dua klip dan sambungkan saat rumpun padi memenuhi frame.
- **Gerak sekunder:** daun padi bergoyang lembut; air sawah hanya memiliki riak kecil.
- **Sambungan:** satu helai padi melintas di foreground untuk masuk ke adegan 7.
- **Prompt video:** `Begin with miniature hands gently planting one rice seedling in a handcrafted rice-field diorama. The camera tracks slowly past the rice plants and reveals a small group playing angklung nearby. Keep the planting action simple and the performers in the background. Respectful cultural illustration, soft breeze, no elaborate ritual, no invented ceremonial props.`
- **Hindari:** menampilkan satu upacara tertentu, kostum ritual spesifik, atau lokasi historis yang tidak didukung sumber.

### Adegan 7 — Simbol penghormatan kepada Dewi Sri
**Rentang storyboard:** 45–51 detik  
**Aksi utama:** kamera bergerak melewati padi keemasan menuju angklung.

- **Kondisi awal:** bulir padi keemasan memenuhi foreground; angklung tampak di bagian depan bawah; siluet simbolis berada sangat halus di latar.
- **Urutan gerak:** padi bergoyang pelan; cahaya hangat menyapu latar; kamera glide perlahan menuju angklung.
- **Kondisi akhir:** angklung menjadi fokus utama; siluet tetap abstrak dan tidak berubah menjadi potret manusia realistis.
- **Kamera:** glide maju yang sangat halus; tanpa orbit.
- **Gerak sekunder:** perubahan cahaya lembut, bukan efek magis.
- **Sambungan:** cahaya emas meningkat sedikit dan menjadi transisi ke adegan perkembangan angklung.
- **Prompt video:** `Golden rice plants sway gently in a calm handcrafted miniature diorama. A faint symbolic silhouette remains abstract and softly integrated into the background, never becoming a realistic person. The camera glides slowly toward the bamboo angklung in the foreground. Respectful cultural symbolism, warm natural light, restrained motion, no fantasy effects.`
- **Hindari:** menggambarkan Dewi Sri sebagai potret historis, menambahkan atribut keagamaan yang tidak diriset, atau membuat efek supranatural berlebihan.

### Adegan 8 — Angklung diatonis diperkenalkan pada 1938
**Rentang storyboard:** 51–60 detik  
**Aksi utama:** kamera mengungkap susunan angklung yang lebih lengkap dan figur generik yang memperkenalkannya.

- **Kondisi awal:** figur pria generik terlihat dari belakang; satu set angklung tersusun rapi di hadapannya.
- **Urutan gerak:** kamera bergerak perlahan dari bahu figur menuju susunan instrumen; figur mengangkat satu tangan untuk menunjuk set; pemain lain bersiap memegang instrumen.
- **Kondisi akhir:** susunan angklung menjadi fokus; figur tetap membelakangi kamera.
- **Kamera:** dolly/push-in pelan, lalu tahan pada instrumen.
- **Gerak sekunder:** pemain latar hanya menyesuaikan posisi tangan; tidak ada dialog atau gestur berlebihan.
- **Teks editing:** `1938 — Angklung diatonis` dan penanda `Ilustrasi sejarah`. Tambahkan setelah render, bukan melalui generator video.
- **Sambungan:** arah pandang figur mengarahkan perhatian ke set angklung; match cut ke kelompok pertunjukan pada adegan 9.
- **Prompt video:** `A historical educational miniature diorama, clearly an illustration rather than archival footage. A generic male figure seen from behind slowly gestures toward a neatly arranged diatonic angklung set. The camera gently pushes from the figure's shoulder toward the instruments while a few players prepare in the background. Keep the figure anonymous and period-neutral. No facial close-up, no invented documents, no text generation.`
- **Hindari:** wajah Daeng Soetigna yang direka, pakaian atau lokasi spesifik yang tidak diverifikasi, dan dokumen sejarah palsu.

### Adegan 9 — Pengakuan UNESCO dan pesan harmoni
**Rentang storyboard:** 60–72 detik  
**Aksi utama:** kamera menarik diri dari satu angklung untuk memperlihatkan seluruh kelompok.

- **Kondisi awal:** close-up angklung di depan panggung miniatur; pemain lain tampak samar di latar.
- **Urutan gerak:** angklung bergerak lembut; kamera pull-back perlahan untuk memperlihatkan kelompok; para pemain mengangkat dan menggoyangkan instrumen bersama satu kali.
- **Kondisi akhir:** seluruh kelompok terlihat seimbang dalam wide shot vertikal; gerakan berhenti dan komposisi ditahan sejenak sebelum fade out.
- **Kamera:** satu pull-back lambat; jangan mengorbit panggung.
- **Gerak sekunder:** cahaya panggung hangat meningkat tipis; peta Indonesia jika digunakan tetap berupa siluet sederhana dan tidak bergerak.
- **Teks editing:** `Diakui UNESCO, 2010`, lalu `Harmoni lahir dari kerja sama`. Jangan membuat logo atau sertifikat.
- **Sambungan/akhir:** tahan frame akhir sekitar satu detik bila durasi audio memungkinkan, kemudian fade out.
- **Prompt video:** `Start close on the unchanged bamboo angklung, then slowly pull back to reveal the full miniature ensemble. All performers raise and gently shake their own instruments together once, then settle into a balanced final pose. Warm handcrafted diorama lighting, stable vertical composition, subtle camera movement, hold the final group composition before a soft fade. No UNESCO logo or official certificate.`
- **Hindari:** peta administratif detail, logo UNESCO, dokumen palsu, atau tulisan otomatis yang tidak terbaca.

## 4. Potongan kode referensi gerak Python Cairo

Potongan berikut hanya contoh matematis untuk menjelaskan gerak yang halus dan berbasis waktu. Ini bukan skrip renderer lengkap, bukan hasil render teruji, dan bukan perintah untuk mengganti generator 3D/image-to-video. Sebelum Claude Code mengadaptasinya, periksa renderer dan helper yang benar-benar tersedia. Jika proyek tidak memakai Cairo, pertahankan prinsip matematisnya dan gunakan API animasi yang sesuai.

```python
import math


def halus_masuk_keluar(progres):
    progres = max(0.0, min(1.0, progres))
    return progres * progres * (3.0 - 2.0 * progres)


def sudut_goyang_angklung(waktu, frekuensi=2.0, amplitudo=0.10):
    return amplitudo * math.sin(2.0 * math.pi * frekuensi * waktu)


def faktor_getaran_tabung(waktu, waktu_mulai, durasi_getar=0.45):
    progres = (waktu - waktu_mulai) / durasi_getar
    if progres < 0.0 or progres > 1.0:
        return 0.0

    redaman = 1.0 - halus_masuk_keluar(progres)
    return redaman * math.sin(2.0 * math.pi * 9.0 * progres)


def gambar_angklung_bergerak(ctx, gambar_angklung, x, y, skala, waktu):
    sudut = sudut_goyang_angklung(waktu)

    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(sudut)
    ctx.scale(skala, skala)
    gambar_angklung(ctx)
    ctx.restore()
```

**Kontrak helper `gambar_angklung(ctx)`:** menggambar satu angklung lengkap dengan titik acuan di pusat rangka, menghadap kamera, menggunakan Cairo context yang diberikan. Helper harus mempertahankan jumlah tabung, bentuk rangka, proporsi, dan palet yang sama pada semua frame. Jangan membuat helper pengganti sebelum memeriksa apakah renderer sudah memiliki fungsi gambar angklung.

Contoh pemakaian fungsi gerak:

```python
waktu_lokal = max(0.0, waktu_global - awal_adegan)

gambar_angklung_bergerak(
    ctx,
    gambar_angklung,
    x=lebar_kanvas * 0.5,
    y=tinggi_kanvas * 0.55,
    skala=1.0,
    waktu=waktu_lokal,
)
```

Variabel `waktu_global`, `awal_adegan`, `lebar_kanvas`, dan `tinggi_kanvas` adalah nilai yang harus dipetakan ke kontrak renderer aktual. Jangan menganggap nama tersebut sudah tersedia di repository.

## 5. Instruksi kerja untuk Claude Code

Gunakan instruksi berikut saat mengerjakan implementasi atau menyusun prompt final generator:

> Baca `naskah-voice.md`, `arahan-video.md`, dan `arahan-animasi.md` secara lengkap sebelum bekerja. Jadikan naskah sebagai sumber kebenaran ucapan, storyboard sebagai sumber urutan dan isi visual, serta dokumen animasi ini sebagai sumber detail gerak.
>
> Kerjakan klip secara terpisah per adegan. Pertahankan desain angklung, figur, latar, bahan, palet, pencahayaan, dan komposisi yang sama dengan keyframe referensi. Setiap klip hanya memiliki satu aksi utama, dengan kondisi awal, urutan gerak, dan kondisi akhir yang jelas. Gunakan gerakan kamera yang disebutkan; jangan menambahkan gerakan lain tanpa alasan.
>
> Jangan menulis ulang narasi, menambah dialog, mengubah fakta, membuat detail sejarah, atau membuat teks resmi. Semua teks layar ditambahkan pada tahap editing. Jika generator mendukung image reference, gunakan referensi visual yang sama untuk seluruh klip.
>
> Jika menggunakan Python Cairo, periksa dahulu renderer, helper, struktur waktu, FPS, dan kontrak fungsi yang sudah ada. Adaptasikan potongan kode referensi ke implementasi aktual; jangan mengasumsikan helper atau variabel yang belum diperiksa. Jangan membuat skrip produksi lengkap kecuali diminta. Jika menggunakan generator video AI, ubah instruksi gerak tiap adegan menjadi prompt image-to-video dan pertahankan keyframe sebagai referensi.
>
> Sebelum menyatakan selesai, periksa setiap klip terhadap kondisi awal/akhir, jumlah dan bentuk tabung angklung, tangan, identitas figur, konsistensi latar, gerak kamera, serta kecocokan dengan narasi. Laporkan klip yang gagal dan penyebabnya; jangan menutupi perubahan bentuk atau artefak visual dengan klaim bahwa klip sudah konsisten.

## 6. Pemeriksaan sebelum generate

- [ ] Keyframe angklung utama sudah dipilih sebagai referensi tetap.
- [ ] Bentuk dan proporsi angklung konsisten pada seluruh keyframe.
- [ ] Figur pemain dan tangan memiliki desain yang konsisten.
- [ ] Setiap adegan memiliki satu aksi utama yang dapat dibaca.
- [ ] Kondisi awal dan akhir klip dapat disambungkan.
- [ ] Prompt tidak meminta gerakan kamera yang saling bertentangan.
- [ ] Adegan tradisi pertanian dan Dewi Sri tetap berupa ilustrasi budaya.
- [ ] Adegan 1938 tidak merekayasa wajah atau detail biografi Daeng Soetigna.
- [ ] Teks layar akan ditambahkan saat editing.
- [ ] Audio final tersedia untuk penyesuaian durasi dan titik potong.
- [ ] Audit keselarasan tahap 3 dilakukan terpisah dan berstatus LULUS sebelum generate.

**Status saat dokumen ini dibuat:** arahan animasi sudah dirinci, tetapi keyframe belum dipilih, klip belum dibuat, dan audit keselarasan tahap 3 masih belum dilakukan.
