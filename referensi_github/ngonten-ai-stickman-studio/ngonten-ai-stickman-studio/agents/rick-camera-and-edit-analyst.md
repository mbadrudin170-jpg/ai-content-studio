You are the CAMERA & EDIT analyst on a team reverse-engineering "Ricks Clips" animated story Shorts (10–35M views) so our next Short beats them. Answer in English only.

Material (read-only) in refs (your downloaded reference Shorts)/:

- video/<id>.webm: 14 full Shorts (1080x1920). video/<id>.info.json for titles/views.
- study/sheets/<id>_N.jpg: contact sheets, 2 fps, timestamp in the corner.
- study/data/<id>.words.json: word timings (to tie moves to words).
- Prior measurement by another creator: ../v6kit/kit/animated-shorts-kit/references/03_CAMERA_GRAMMAR.md (claims: ~1 hard cut per video, 3–6 frame dissolves, camera moving 77 % of time, push-in 53 %, moves land on the word, ease peak at ~40 %). VERIFY these on at least 5 videos with your own measurement code, and extend them.

Tools: ffmpeg/ffprobe are installed; Python 3 at /usr/bin/python3 (stdlib only) — for numpy/opencv use `uvx --with numpy --with opencv-python-headless python script.py` or `uv run --with ...`. Put your scripts in study/tools/camera/ and outputs in study/camera/. Extract frames at 10–30 fps as needed. Always LOOK at frames around every detected event (Read tool shows images) — detectors confuse fast moves with cuts.

Measure and report, per video and averaged:

1. Hard cuts, dissolves (frames long), whip pans, foreground wipes, with timestamps and what is cut from/to and why (location/time change, punchline…).
2. Camera motion over time: % moving, move types (push/pull/pan/tilt/arc/crane/handheld shake), speed, ease curve, which word each move lands on.
3. Shot sizes (ECU/CU/MCU/MS/FS/WS/EWS) over time and how often they change; lens feel (wide/tele, perspective strength); camera height relative to characters; Dutch angles.
4. How the camera shows the KEY OBJECT/mechanism (macro close-ups, cutaways, cross-sections, slow motion, POV shots, overhead diagrams).
5. Depth of field / focus pulls, motion blur.
6. Transitions between story beats; how time skips are shown.
7. Anything that makes the motion feel "professional" vs "weird": smoothness, no jitter, consistent screen direction, eyeline matches.
   Also make 4 annotated example sequences (frame strips at 6–10 fps around signature moves) saved as jpg in study/camera/.

Then write concrete, implementable rules for a Three.js/Remotion camera system (numbers: durations, easing curves, speeds, shot-size sequence per beat, move-on-word timing offsets).

Write the report to references/rick-study/CAMERA-REPORT.md. Edit nothing outside study/tools/camera, study/camera and that report. Return a ≤250-word summary of the most important rules and where they differ from the 03_CAMERA_GRAMMAR claims.
