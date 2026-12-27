# クイックガイド - Oraurus-Yann

## 内容

- `SKILL.md` - 台本フォーマットの完全リファレンス。
- `scripts/` - `style3d.html` + `style3d_scenes.js`(レンダリングエンジン)、`render.py`(動画レンダリング)、`katalog.py`(カタログ画像の生成)。
- `assets/contoh/` - すぐ使える台本サンプル: hujan_berdua、kota_kendaraan、pegang_barang、kelas_ramai、lari_hujan。
- `assets/katalog/` - 髪、顔、キャラ、物、スクーター、乗り物の画像。

## 手順

1. 準備: Python 3、`pip install playwright numpy pillow`、`playwright install chromium`、ffmpeg。
2. `python3 scripts/render.py assets/contoh/hujan_berdua.json hasil.mp4`
3. サンプルJSONをコピーして、キャラとシーンを変更し、再レンダリング。

## ヒント

- 先に `--stills 1.0,3.0` で確認すると、フルレンダリングを待たずに済む。
- `--jobs` をCPU数に合わせて増やすと速くなる。
- 二人で傘: キャラ間の `x` を2.5以上にする。
- 乗り物の色: 車/アンゴタ/バス/自転車は `"warna":"#2f6fb5"`、バイクは `"warna_kendaraan":{"C":"#hex"}`。
- 顔と個性を見せるなら `dekat`(クローズアップ)カメラが最適。
