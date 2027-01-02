# Scene 01 — [HOOK | MASUK KE IMAJINASI]

## Narasi

> "Bagaimana kalau aku bisa kembali ke masa lalu? Kalau benar-benar bisa, aku tahu apa yang ingin kulakukan."
> "Aku mau kembali ke hari pertama menerima gaji."

## Elemen yang Dianimasikan

- `TOKOH_PRIA` (gaya *Stylized 3D Character / vinyl toy* sesuai `umum.md`) berada dalam `POSISI_DUDUK_SILA` santai; tatapan menerawang sejenak ke atas, lalu senyum kecil muncul dan berkembang menjadi ekspresi antusias.
- `EFFECT_IMAJINASI` (partikel cahaya biru muda lembut dengan *Compositor Glare / FOG_GLOW*, tanpa garis kurva kawat) muncul halus di sekitar tokoh; palet dunia tetap cerah dan tidak memudar.
- Nada bicara berubah dari penasaran/menerawang menjadi antusias dan yakin.
- Detail pose: pinggul menapak penuh di lantai (`Z = 0`), kaki kiri dilipat sila rata di lantai, lutut kanan naik dengan telapak kaki kanan menapak lantai, siku tangan kanan bertumpu wajar di lutut kanan, ujung jari telunjuk dan jari tengah tangan kanan menyentuh pelipis kanan di perbatasan rambut secara rileks, kepala lurus namun agak terangkat menerawang ke atas, dan `HP` (layar mati) dipegang santai oleh tangan kiri di pangkuan tokoh.

## Kata Kunci Referensi Visual

tokoh stylized 3d duduk santai; tatapan menerawang; senyum kecil ke antusias; partikel cahaya imajinasi lembut; ruangan kontrakan terang bersih.

## Tata Letak dan Posisi Objek

- `TOKOH_PRIA` dengan `POSISI_DUDUK_SILA`: di tengah *frame*, duduk menapak penuh di lantai (`Z = 0`) dengan kaki kiri sila dan lutut kanan naik.
- `EFFECT_IMAJINASI`: sebaran partikel cahaya biru muda kecil melayang halus di sekitar tokoh, volume ringan, diproses lewat *Compositor Glare (`FOG_GLOW`)*.
- Kamera: di depan tokoh pada sudut tingkat mata (*eye-level*), rasio vertikal `9:16`.
- `HP`: layar mati, bertepi *bevel* halus, dipegang tangan kiri di pangkuan tokoh.
- `LANTAI_UBIN`: keramik kotak putih bersih dengan nat tipis di ketinggian `Z = 0`.
- `KONTRAKAN`: ruang sederhana bergaya *Stylized 3D* tanpa jendela, lengkap dengan dinding putih hangat, plafon putih di ketinggian ±2.8–3.0 m, dan plint lantai (*baseboard*) tipis; pintu kayu di sisi kiri berjarak ±2 meter dari tokoh, dan tembok kanan berjarak ±30 cm dari sisi kanan bahu tokoh.
- `CAHAYA_KENYATAAN`: pencahayaan 3 titik (*Key*, *Fill*, dan *Ceiling Bounce* menggunakan `AREA` light lembut) sehingga ruangan dan plafon tampak terang alami tanpa bintik (*noise*).

## Shot

### CAM_01 — Tokoh Duduk dan Menerawang

- **Naskah:** "Bagaimana kalau aku bisa kembali ke masa lalu? Kalau benar-benar bisa, aku tahu apa yang ingin kulakukan."
- **Fokus visual:** tubuh bagian atas hingga wajah `TOKOH_PRIA`, tatapan menerawang ke atas
- **Posisi kamera:** depan tokoh
- **Sudut kamera:** tingkat mata (*eye-level*)
- **Jenis shot:** MEDIUM (menampilkan tokoh duduk sila dari lantai hingga ruang kepala atas, serta memperlihatkan konteks pintu kiri dan tembok kanan)
- **Gerakan kamera:** statis
- **Aksi visual:** `TOKOH_PRIA` (gaya *Stylized 3D Character* murni bawaan Blender) dalam `POSISI_DUDUK_SILA` duduk santai menapak lantai (`Z = 0`) dengan kaki kiri sila rata di lantai dan lutut kanan naik. Mata kartun (dengan *catchlight*) menatap menerawang sejenak ke atas, lalu senyum tipis muncul. Siku tangan kanan bertumpu di lutut kanan, ujung jari telunjuk dan tengah menyentuh pelipis kanan secara rileks, kepala lurus namun agak terangkat. `HP` mati dipegang tangan kiri di pangkuan tokoh. Partikel `EFFECT_IMAJINASI` mulai berpendar lembut di sekitar tokoh.
- **Output file:** `SC01_CAM_01.blend` dan `SC01_CAM_01_FRAME_0001.png`

### CAM_02 — Ekspresi Antusias

- **Naskah:** "Aku mau kembali ke hari pertama menerima gaji."
- **Fokus visual:** wajah `TOKOH_PRIA`, senyum semakin lebar dan bersemangat
- **Posisi kamera:** depan tokoh
- **Sudut kamera:** tingkat mata (*eye-level*)
- **Jenis shot:** CLOSE-UP (membingkai dada/bahu atas hingga kepala, dengan tangan kanan yang menyentuh pelipis kanan tetap masuk dalam *frame*)
- **Gerakan kamera:** statis
- **Aksi visual:** Memuat ulang file scene `SC01_CAM_01.blend` sehingga seluruh tubuh, pakaian, ruangan, pencahayaan, dan `POSISI_DUDUK_SILA` tetap 100% identik. Perubahan hanya pada ekspresi wajah kartun `TOKOH_PRIA`: senyum tipis berkembang menjadi **senyum lebar antusias dan yakin**, alis terangkat ceria, arah wajah tetap sedikit mendongak ke atas, dan `EFFECT_IMAJINASI` tetap berpendar lembut di sekitar tokoh.
- **Output file:** `SC01_CAM_02.blend` dan `SC01_CAM_02_FRAME_0001.png`

## Konsistensi Objek

- **`TOKOH_PRIA`:** model *Stylized 3D Character* menyatu (*Skin Modifier + Subdivision Surface + Shade Smooth*), kulit sawo matang *matte* (`Roughness 0.55`), kaus polos biru keabuan dan celana pendek abu-abu gelap berketebalan (*Solidify*), rambut hitam pahatan halus berponi rapi.
- **`EFFECT_IMAJINASI`:** sebaran titik cahaya emisif biru muda lembut + *Compositor Glare (`FOG_GLOW`)*, tanpa objek kurva kawat padat.
- **`HP`:** ponsel hitam sederhana *bevel* halus dengan layar mati, dipegang tangan kiri di pangkuan tokoh, posisi tetap.
- **`LANTAI_UBIN` & `KONTRAKAN`:** keramik kotak putih bersih (`Z = 0`), dinding putih hangat berplint lantai, plafon putih cerah, pintu kayu kiri (±2 m), tembok kanan (±30 cm).
- **Pose:** `POSISI_DUDUK_SILA` konsisten 100% antara `CAM_01` dan `CAM_02`.

## Kontinuitas Antar-Shot

- `CAM_02` wajib membuka file `SC01_CAM_01.blend` agar bentuk karakter, pose tubuh, posisi tangan, properti, pencahayaan, dan ruangan tidak berubah sama sekali.
- `EFFECT_IMAJINASI` muncul di `CAM_01` dan bertahan hingga `CAM_02` dengan intensitas stabil.
- Tidak menambahkan elemen visual di luar naskah.

## Timing dan Durasi

- Status durasi: belum dikunci (menunggu audio narasi TTS final).
- Dasar timing: dihitung dari panjang audio narasi final + jeda transisi ±3 detik ke `scene-02`.
- Transisi: *fade/dissolve* halus dari kenyataan menuju masa lalu/imajinasi; kecepatan animasi mengikuti ritme suara final.

## Resolusi & Kualitas Render

- **Pratinjau / Review:** `360×640` (vertikal `9:16`), Cycles GPU (`OPTIX`/`CUDA`), minimal 64 samples, `use_denoising = True`, Color Management `AgX` (`Medium High Contrast`).
- **Final Animasi:** `720×1280` (720p vertikal `9:16`), 24 FPS, minimal 128 samples, `use_denoising = True`.

## Transisi ke Imajinasi (Menuju Scene 02)

- Tokoh di `KONTRAKAN` dengan `CAHAYA_KENYATAAN` sedang merenung sebelum masuk ke ingatan masa lalu.
- `EFFECT_IMAJINASI` berpendar lembut di sekitar tokoh; warna dunia tetap cerah dan tidak berubah menjadi hitam-putih atau abu-abu.
- Transisi halus (*fade/dissolve*) menuju `scene-02` (latar masa lalu tetap cerah, momen pertama kali menerima gaji).
- Audio: mainkan SFX transisi lembut (*whoosh / soft riser*) saat transisi; audio narasi TTS dijeda hingga transisi selesai.
