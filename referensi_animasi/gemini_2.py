from dataclasses import asdict, dataclass
import json
from pathlib import Path
import cv2
import numpy as np


@dataclass
class BeatTemplate:
  beat: str
  start_sec: float
  end_sec: float
  summary: str


DEFAULT_BEATS = [
    BeatTemplate(
        "Hook Kontras", 0.0, 10.0, "Ejekan awal vs daya tarik hasil akhir"
    ),
    BeatTemplate(
        "Latar & Masalah",
        10.0,
        35.0,
        "Kondisi awal, utang/modal, keraguan sekitar",
    ),
    BeatTemplate(
        "Eskalasi Gagal", 35.0, 68.0, "Rangkaian kegagalan hingga titik terendah"
    ),
    BeatTemplate(
        "Turning Point",
        68.0,
        98.0,
        "Observasi tak terduga & alasan logis di baliknya",
    ),
    BeatTemplate(
        "Eksekusi Ulang",
        98.0,
        120.0,
        "Perbaikan sistem/metode secara terstruktur",
    ),
    BeatTemplate(
        "Bukti & Viral",
        120.0,
        150.0,
        "Hasil panen, dampak ekonomi, traksi sosial",
    ),
    BeatTemplate(
        "Callback Penutup",
        150.0,
        168.2,
        "Objek/kalimat pengulang untuk retensi & rewatch",
    ),
]


def analyze_story_video(
    video_path: str = "video_1.mp4",
    output_dir: str = "output_story_analysis",
    cut_threshold: float = 26.0,
    min_cut_gap_sec: float = 1.0,
    sample_stride: int = 2,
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

    if frame_idx == 0:
      cv2.imwrite(str(frames_dir / "shot_01_0.00s.jpg"), frame)

    if frame_idx % sample_stride == 0:
      gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
      gray_small = cv2.resize(gray, (160, 90))

      if prev_gray is not None:
        diff = float(np.mean(cv2.absdiff(prev_gray, gray_small)))
        if (
            diff > cut_threshold
            and (frame_idx - last_cut_frame) >= min_gap_frames
        ):
          ts = round(frame_idx / fps, 2)
          cuts.append(ts)
          last_cut_frame = frame_idx
          shot_no = len(cuts)
          cv2.imwrite(
              str(frames_dir / f"shot_{shot_no:02d}_{ts:.2f}s.jpg"), frame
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

  avg_shot = (
      round(sum(s["duration_sec"] for s in shots) / len(shots), 2)
      if shots
      else 0.0
  )

  beats = [asdict(b) for b in DEFAULT_BEATS if b.start_sec < duration_sec]

  report = {
      "file": video_file.name,
      "resolution": f"{width}x{height}",
      "orientation": "vertical" if height > width else "horizontal",
      "fps": round(fps, 2),
      "duration_sec": duration_sec,
      "total_shots": len(shots),
      "avg_shot_duration_sec": avg_shot,
      "beats": beats,
      "shots": shots,
      "frames_dir": str(frames_dir.resolve()),
  }

  (out_dir / "report.json").write_text(
      json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8"
  )

  beat_rows = "\n".join(
      f"| {b['beat']} | {b['start_sec']}s - {b['end_sec']}s | {b['summary']} |"
      for b in beats
  )
  shot_rows = "\n".join(
      f"| {s['shot']} | {s['start_sec']:.2f}s | {s['end_sec']:.2f}s |"
      f" {s['duration_sec']:.2f}s |"
      for s in shots
  )

  md_text = f"""# Analisis Referensi Video Narasi

- **File:** `{report['file']}`
- **Resolusi & Orientasi:** {report['resolution']} ({report['orientation']})
- **Durasi & FPS:** {report['duration_sec']}s @ {report['fps']} FPS
- **Total Shot Terdeteksi:** {report['total_shots']} (rata-rata {report['avg_shot_duration_sec']}s/shot)

## Beat Sheet Referensi

| Beat | Rentang | Fungsi |
| :--- | :--- | :--- |
{beat_rows}

## Log Potongan (Shot Cuts)

| Shot | Mulai | Selesai | Durasi |
| ---: | ---: | ---: | ---: |
{shot_rows}

## Checklist Adaptasi
- Sisipkan *cutaway* visual saat menyebut detail teknis (drainase, mulsa, irigasi tetes).
- Jaga *safe zone* subtitle di area tengah-bawah.
- Sertakan catatan konteks bila cerita fabel/inspiratif dipakai sebagai materi edukasi.
"""
  (out_dir / "report.md").write_text(md_text, encoding="utf-8")
  return report


if __name__ == "__main__":
  result = analyze_story_video("video_1.mp4")
  print(json.dumps(result, indent=2, ensure_ascii=False))
