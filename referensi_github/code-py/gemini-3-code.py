from dataclasses import asdict, dataclass
import json
from pathlib import Path
import cv2
import numpy as np


@dataclass
class PromoBeat:
  beat: str
  start_sec: float
  end_sec: float
  overlay_cue: str


PROMO_BEATS = [
    PromoBeat("Anti-Skip Hook", 0.0, 6.0, "Subtitle tengah + shot pilot"),
    PromoBeat("Visual Gag", 6.0, 10.0, "Parasut & transisi cepat"),
    PromoBeat("Tool Contrast", 10.0, 14.0, "Kontras Blender vs kode"),
    PromoBeat("Code Overlay", 14.0, 19.0, "Editor kode + karakter latar"),
    PromoBeat("Render Progress", 19.0, 23.0, "Bar 73% -> 100%"),
    PromoBeat("Mood & FX Shift", 23.0, 30.0, "Ganti salju/siang/konfeti"),
    PromoBeat("Keyword CTA", 30.0, 38.7, "Papan Pasar Skill + Komen Skill"),
]


def analyze_promo_video(
    video_path: str = "video_1.mp4",
    output_dir: str = "output_promo_analysis",
    cut_threshold: float = 25.0,
    min_cut_gap_sec: float = 0.7,
) -> dict:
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
  duration_sec = round(total_frames / fps, 2) if fps > 0 else 0.0

  min_gap_frames = max(1, int(fps * min_cut_gap_sec))
  prev_gray = None
  cuts = [0.0]
  last_cut_frame = 0
  frame_idx = 0

  while True:
    ret, frame = cap.read()
    if not ret:
      break

    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    gray_small = cv2.resize(gray, (160, 284))

    if frame_idx == 0:
      cv2.imwrite(str(frames_dir / "shot_01_0.00s.jpg"), frame)

    if prev_gray is not None:
      diff = float(np.mean(cv2.absdiff(prev_gray, gray_small)))
      if (
          diff > cut_threshold
          and (frame_idx - last_cut_frame) >= min_gap_frames
      ):
        ts = round(frame_idx / fps, 2)
        cuts.append(ts)
        last_cut_frame = frame_idx
        cv2.imwrite(
            str(frames_dir / f"shot_{len(cuts):02d}_{ts:.2f}s.jpg"), frame
        )

    prev_gray = gray_small
    frame_idx += 1

  cap.release()

  shots = []
  for i, start in enumerate(cuts):
    end = cuts[i + 1] if i + 1 < len(cuts) else duration_sec
    shots.append({
        "shot": i + 1,
        "start_sec": start,
        "end_sec": end,
        "duration_sec": round(max(0.0, end - start), 2),
    })

  beats = [asdict(b) for b in PROMO_BEATS if b.start_sec < duration_sec]
  report = {
      "file": video_file.name,
      "resolution": f"{width}x{height}",
      "fps": round(fps, 2),
      "duration_sec": duration_sec,
      "total_shots": len(shots),
      "beats": beats,
      "shots": shots,
      "frames_dir": str(frames_dir.resolve()),
  }

  (out_dir / "report.json").write_text(
      json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8"
  )

  beat_rows = "\n".join(
      f"| {b['beat']} | {b['start_sec']}s - {b['end_sec']}s |"
      f" {b['overlay_cue']} |"
      for b in beats
  )
  shot_rows = "\n".join(
      f"| {s['shot']} | {s['start_sec']:.2f}s | {s['end_sec']:.2f}s |"
      f" {s['duration_sec']:.2f}s |"
      for s in shots
  )

  md_report = f"""# Laporan Analisis Promo Video

- **File:** `{report['file']}`
- **Resolusi:** {report['resolution']}
- **Durasi & FPS:** {report['duration_sec']}s @ {report['fps']} FPS
- **Total Shot:** {report['total_shots']}

## Beat Sheet Promo

| Beat | Rentang | Overlay / Cue |
| :--- | :--- | :--- |
{beat_rows}

## Shot Cuts

| Shot | Mulai | Selesai | Durasi |
| ---: | ---: | ---: | ---: |
{shot_rows}
"""
  (out_dir / "report.md").write_text(md_report, encoding="utf-8")
  return report


if __name__ == "__main__":
  result = analyze_promo_video("video_1.mp4")
  print(json.dumps(result, indent=2, ensure_ascii=False))
