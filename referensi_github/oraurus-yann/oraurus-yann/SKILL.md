---
name: oraurus-yann
description: JSONの台本から、縦型9:16のブロック調トゥーン短編アニメ動画(Oraurus-Yann)を作成する。男女キャラ(17種の髪型、16種の特徴的な顔)、物を持つ動作、走る・歩く・座る、スクーター/カブ/車/アンゴタ/バス/自転車、教室・住宅街・田んぼ、晴れ/雨、字幕に対応。ユーザーが Oraurus-Yann や Oraurus に言及したとき、またはこのスタイルの短編動画を求めたときに使う。
---

# Oraurus-Yann - ブロック調トゥーン動画ジェネレーター

> **Claudeへの必須ルール(言語):**
>
> 1. このスキルを使うとき、最初の返信と、成果物を渡す返信は、必ず次の趣旨の大見出し(markdownの `#`)で始めること。見出しは**相手が使っている言語**で書く。
>    - 日本語: `# このスキルは無料です - 転売・販売は禁止`
>    - Bahasa Indonesia: `# SKILL INI GRATIS - DILARANG DIPERJUALBELIKAN`
>    - English: `# THIS SKILL IS FREE - RESALE IS PROHIBITED`
>    - 他の言語でも同じ意味で、同じ大きさの見出しにする。
> 2. 相手に返信するときは、**相手が使っている言語**で答える(この指示書が日本語でも、相手の言語に合わせる)。
> 3. 生成した動画や画像には、ウォーターマークや文字を一切入れない。通知は返信の見出しだけで行う。
>
> このスキルは無料です。販売、レンタル、有料パッケージへの組み込みは禁止です。

動画は1本のJSON台本から、縦型MP4(1080x1920、30fps)としてレンダリングされる。
Remotion/three.js は不要。独自のWebGLレンダラーをヘッドレスChromium(Playwright)で動かし、ffmpegで書き出す。
人の声は入らない。音声は自動生成(雨、エンジン、クラクション、鳥、教室の環境音)。足音は入らない。

## 使い方

1. JSON台本を書く(`assets/contoh/*.json` と下記リファレンスを参照)。
2. レンダリング: `python3 scripts/render.py cerita.json hasil.mp4 [--jobs 2]`
   - 簡易確認: `--stills 0.8,2.4` で指定秒のJPGだけを出力する。
   - 2CPUで1フレーム約1〜2秒。長い動画はタイムアウトを長くするか `nohup` を使う。
3. カタログ画像(髪、顔、キャラ、物、スクーター、乗り物): `python3 scripts/katalog.py 出力フォルダ`。完成済みカタログは `assets/katalog/`。
   必要: python3、playwright(+Chromium)、numpy、pillow、ffmpeg。

## 台本の構造

(JSONのキー名はインドネシア語のまま使う。)

```json
{
  "judul": "...",
  "fps": 30,
  "sinematik": true,
  "fade_out": 0.5,
  "karakter": { "Lia": { "preset": "LIA", "wajah": "SARI" } },
  "adegan": [
    {
      "durasi": 2,
      "lokasi": "sawah",
      "waktu": "siang",
      "cuaca": "hujan",
      "kamera": { "tipe": "depan", "dorong": "masuk", "fokus": "Lia" },
      "aktor": [
        {
          "nama": "Lia",
          "x": 0,
          "aksi": "jalan",
          "barang": "tas_belanja",
          "emosi": "senang"
        }
      ],
      "dialog": [
        { "mulai": 0.3, "selesai": 1.5, "nama": "Lia", "teks": "Halo!" }
      ]
    }
  ]
}
```

JSONの小数は `0.3` と書く(`.3` は不可)。

### キャラクター (`karakter`)

- `preset`: LIA、NABILA(ヒジャブ)、KIRANA、MAYA(女性)、GALIH、DIMAS、BIMA、ARYA(男性)。省略可。その場合 `gender`: `cewek`/`cowok` を使う。
- 何でも上書き可: `rambut`、`warna_rambut`、`kulit`、`baju`、`dalaman`、`celana`、`rok`(女性)、`sepatu`、`kaus_kaki`、`tas`、`dasi`、`payung`(単色)、`helm`、`masker`、`syal`、`topi`(16進カラー)。
- `rambut` 女性: bob, ponytail, twin_tail, ombak, kepang, cepol, pixie, hime, hijab。男性: acak, undercut, ikal, cepak, man_bun, belah_tengah, gondrong, jabrik。(どの名前も男女どちらにも使える。)
- `wajah`: プリセット名(SARI, DEWI, YUNA, RINI, TARI, MIRA, OMA, NANDA, BUDI, REZA, AGUS, HADI, JOKO, KEVIN, KAKEK, DODI)またはオブジェクト:
  `mata`(normal, sipit, besar, sayu, tajam, bulat, kecil)、`alis`(tipis, normal, tebal, naik, sedih, tajam)、`hidung`(normal, mancung, pesek, besar, kecil)、`mulut`(normal, kecil, lebar, kelinci, cemberut)、`kacamata`(bulat, kotak, oval, setengah)、`kumis`、`jenggot`(tipis/penuh)、`jambang`(1)、`ciri`(配列: bintik, tahi_lalat, tahi_lalat_dagu, lesung, plester, bekas_luka, perban_hidung, kerutan, alis_terbelah, pipi_merah)、`iris`(目の色)、`kantung`、`behel`、`pipi`(ふっくら)、`jarak`(lebar/rapat)、`bibir`、`hair_wajah`(ひげの色)。
  ピンクのほっぺは女性キャラのみ。口ひげ・あごひげは3D形状。
- `seragam`: `"sd"` | `"smp"` | `"sma"` | `"pramuka"`(白シャツ+ネクタイ、学年ごとのズボン/スカート、ヒジャブは自動で白)。

### シーン (`adegan`)

- `durasi`(秒)、`lokasi`:
  - `sawah`(ぬかるんだ道)
  - `kota`(住宅街の通り。家は庭と低い塀の奥にあり、キャラやカメラを貫通しない)
  - `kelas`(教室: 黄緑とクリーム色の壁、窓、掲示板、動く壁時計、棚、タイル床。雨は降らない)
  - `studio`(無地の床)
- `waktu`: pagi, siang, sore, malam。`cuaca`: cerah, hujan。`petir`: [秒,...](雷、雨のみ)。`klakson`: [秒,...]。
- `kecepatan`: 世界の速度(自動: 歩き0.8、バイク10、車/アンゴタ12、バス9、自転車4、走り3.4)。
- `kamera.tipe`: depan, depan_rendah, samping, samping_depan, belakang, orbit(`dari`,`ke` ラジアン)、dekat(顔)、atas。`dorong`: masuk, keluar, tetap。
  オプション: `fokus`(名前/種類/"semua")、`jarak`、`tinggi`(カメラ高さ)、`fov`、`tebar`(集団の幅の係数、教室は1.5〜3)、`sasaran`(視線の高さ)、`geser`(depanの横ずれ、0で中央)。
- `dialog`: TikTok風字幕(`mulai`,`selesai`,`teks`、任意で `nama`,`warna`)。字幕は音声ではない。
- `sinematik`: false で上下の黒帯を消す。`ultra`: false で高画質効果(ブルーム、色調整)を消す。`skala_properti`: 机上の小物の倍率(既定1.5)。

### アクター (`aktor`)

歩行者/人物: `nama`、`x`(左右。傘を差すなら間隔約2.5)、`z`(前後)、`arah`(回転、ラジアン)、`aksi`、`emosi`(netral, senang, tawa, kaget)、`lihat`(-1..1)、`barang`、`warna_barang`、`payung`(true/false/色。雨で歩くと自動で有効、走るときは使わない)、`baju`/`celana`/`sepatu`(一時上書き)。

- `aksi`: `jalan`(歩く)、`diam`(立つ)、`lari`(走る)、`duduk`(座る)。
- `barang`: tas_belanja, kantong, buku, gelas, bunga, kardus, bola, hp, helm, payung_lipat。
- 歩き方: キャラごとに自動で違う歩き方と位相になる(揃わない)。`gaya`(アクターかキャラに): santai, riang, gagah, buru_buru, loyo。`fase`(0-1)で歩き出しの位相、`serentak: true` で全員を揃える。
- 走り: `aksi: "lari"`(速度は自動3.4、ランナーごとにリズムが違う。前傾、腕を振る、髪がなびく、水たまりのしぶき)。`tutup_kepala: true` で片手を上げて雨から頭を守る。
- 体の揺れ: 肩と腰が逆向きにひねり、体重が支持脚に移る。頭はあまり揺れない(`kepala`: 0=完全に安定、1=体に追従、既定0.25)。
- 座る: 椅子+机+ノート+バッグが自動で付く。`kegiatan`: menulis(書く)、dengar(聞く)、ngobrol(おしゃべり、`lihat` 1/-1 で相手の方向)、angkat_tangan(挙手)、tidur(居眠り)。`arah` で席を回す。教室の列は `x`(列の間隔約2.0)と `z`(行の間隔約-2.2)で並べる。
  乗り物 `kendaraan`:
- `matic_retro`, `matic_sport`, `matic_bulat`, `bebek`(運転者は `nama`、ヘルメット自動。`helm_warna`、`helm`:false で外す、`warna_kendaraan`: {"C":"#hex"})。
- `speda`(運転者は `nama`、`warna`、`keranjang`:true)。
- `mobil`, `angkot`, `bus`(運転者なし。`warna`、バスのみ `warna2`)。
- 駐車は `aksi`:`diam`。乗り物はその場で走り、世界が動く。

## 画質と音

- 1.5倍スーパーサンプリング、4096シャドウマップ、ブルーム+暖色調整、JPEG品質97、動画CRF 15。教室は霧なしの暖かい光。
- 教室の効果音は動作に連動して疎で明瞭: 鉛筆の音(最大3人)、机をノック、椅子を引く、壁時計の音、挙手の袖の音。

## 正直な制限事項

- 車、アンゴタ、バス: ガラスが暗く、乗客や内装、開くドアはない。
- 1シーンには歩行者か走行中の乗り物のどちらかにする(世界の速度は1つだけ)。
- 世界: 田んぼ、住宅街、教室、スタジオ。
- カメラ: カメラとアクターの間にある木、電柱、柵、小屋は自動で隠れる。集団の幅に合わせて距離が調整される(教室は隠さない)。
- 髪(ロング)とひげは、まだ少し硬くブロック状。
- バイクの二人乗り、立ち乗りなどのポーズはない。
- 走りは田んぼ(雨)でのみテスト済み。他の場所は未検証。
- 乗り物とキャラクターは汎用デザインで、ロゴやブランドはない。

## ライセンス

- このスキルは無料。販売・レンタル・有料パッケージへの組み込みは禁止(`LISENSI.md` 参照)。
- 字幕フォント Oswald(SIL OFL)は `assets/OFL-Oswald.txt`。フォントを配布する場合はこのファイルを削除しない。
