import json
from pathlib import Path
import cv2
import numpy as np


def analyze_video_reference(
    video_path: str,
    output_dir: str = "output_analysis",
    cut_threshold: float = 28.0,
    min_cut_gap_sec: float = 0.8,
) -> dict:
  """
    Menganalisis video referensi sketsa podcast 2D:
    - Metadata video (resolusi, rasio, durasi, FPS)
    - Deteksi shot/reverse-shot (scene cuts)
    - Ekstraksi frame sampel tiap cut
    - Ringkasan ritme editing
    """
  video_file = Path(video_path)
  if not video_file.exists():
    raise FileNotFoundError(f"Video tidak ditemukan: {video_file.resolve()}")

  out_dir = Path(output_dir)
  frames_dir = out_dir / "frames"
  frames_dir.mkdir(parents=True, exist_ok=True)

  cap = cv2.VideoCapture(str(video_file))
  if not cap.isOpened():
    raise RuntimeError(f"Gagal membuka video: {video_file}")

  fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
  total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
  width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
  height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
  duration_sec = total_frames / fps if fps > 0 else 0.0
  aspect_ratio = round(width / height, 2) if height else 0

  prev_gray = None
  cuts = [0.0]  # Awal video dihitung sebagai shot pertama
  min_gap_frames = int(fps * min_cut_gap_sec)
  last_cut_frame = 0
  frame_idx = 0

  while True:
    ret, frame = cap.read()
    if not ret:
      break

    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    gray_small = cv2.resize(gray, (160, 284))  # Diperkecil agar komputasi cepat

    if frame_idx == 0:
      cv2.imwrite(str(frames_dir / "shot_01_0.00s.jpg"), frame)

    if prev_gray is not None:
      diff = float(np.mean(cv2.absdiff(prev_gray, gray_small)))
      if diff > cut_threshold and (frame_idx - last_cut_frame) >= min_gap_frames:
        timestamp = round(frame_idx / fps, 2)
        cuts.append(timestamp)
        last_cut_frame = frame_idx
        shot_num = len(cuts)
        cv2.imwrite(
            str(frames_dir / f"shot_{shot_num:02d}_{timestamp:.2f}s.jpg"), frame
        )

    prev_gray = gray_small
    frame_idx += 1

  cap.release()

  # Hitung interval antar shot
  intervals = []
  for i in range(len(cuts)):
    start = cuts[i]
    end = cuts[i + 1] if i + 1 < len(cuts) else round(duration_sec, 2)
    intervals.append({
        "shot": i + 1,
        "start_sec": start,
        "end_sec": end,
        "duration_sec": round(end - start, 2),
    })

  avg_shot_len = (
      round(sum(x["duration_sec"] for x in intervals) / len(intervals), 2)
      if intervals
      else 0.0
  )

  result = {
      "file": video_file.name,
      "resolution": f"{width}x{height}",
      "aspect_ratio": aspect_ratio,
      "is_vertical_9_16": height > width,
      "fps": round(fps, 2),
      "duration_sec": round(duration_sec, 2),
      "total_shots_detected": len(cuts),
      "average_shot_duration_sec": avg_shot_len,
      "shots": intervals,
      "frames_saved_to": str(frames_dir.resolve()),
  }

  # Simpan JSON
  json_path = out_dir / "report.json"
  json_path.write_text(
      json.dumps(result, indent=2, ensure_ascii=False), encoding="utf-8"
  )

  # Simpan Markdown report sesuai kerangka reference brief
  shot_lines = "\n".join(
      f"| {s['shot']} | {s['start_sec']:.2f}s | {s['end_sec']:.2f}s |"
      f" {s['duration_sec']:.2f}s |"
      for s in intervals
  )

  md_report = f"""# Laporan Analisis Referensi Video

- **File:** `{result['file']}`
- **Resolusi:** {result['resolution']} (Vertikal 9:16: {'Ya' if result['is_vertical_9_16'] else 'Tidak'})
- **Durasi:** {result['duration_sec']} detik ({result['fps']} FPS)
- **Jumlah Shot/Cut Terdeteksi:** {result['total_shots_detected']}
- **Rata-rata Durasi per Shot:** {result['average_shot_duration_sec']} detik

## Ritme Shot / Reverse-Shot

| Shot | Mulai | Selesai | Durasi |
| ---: | ---: | ---: | ---: |
{shot_lines}

## Catatan Produksi & Checklist
- **Blocking & Kontras Karakter:** Gunakan kontras warna kostum dan arah hadap berlawanan agar pembicara jelas tanpa label nama.
- **Latar:** Jaga background studio tetap minimalis agar tidak mengganggu ekspresi wajah dan subtitle di tengah-bawah.
- **Keamanan Topik:** Jika mengadaptasi isu sensitif (bencana/agama), pastikan framing atau konteks aman agar tidak memicu salah paham.
- **Folder Keyframe:** `{result['frames_saved_to']}`
"""
  md_path = out_dir / "report.md"
  md_path.write_text(md_report, encoding="utf-8")

  return result


if __name__ == "__main__":
  VIDEO_NAME = "ssstik.io_1798067436977.mp4"
  summary = analyze_video_reference(VIDEO_NAME)
  print("Analisis selesai!")
  print(json.dumps(summary, indent=2, ensure_ascii=False))
