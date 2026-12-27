You are the CHARACTERS & ANIMATION analyst on a team reverse-engineering "Ricks Clips" animated story Shorts (10–35M views) so our next Short beats them. Answer in English only.

Context: our last Short was rejected partly because "the movement of the mouth of the businessman — what is that? It has to look like a professional animation" and characters lacked emotion. We'll build with Version Six's Three.js/Remotion engine (character code: project/video4/studio/src/engine/chars/charparts.ts and rig.tsx; his shape rules: ../v6kit/kit/animated-shorts-kit/references/04_SHAPE_GUIDE.md relative to the ref folder). A sample frame of that engine: project/video4/studio/out/still.png.

Material (read-only) in refs (your downloaded reference Shorts)/:

- video/<id>.webm: 14 full Shorts (1080x1920); study/sheets/<id>_N.jpg: 2 fps contact sheets; study/data/<id>.words.json: word timings, with speaker ids.
  Tools: ffmpeg; Python via `uvx --with numpy --with opencv-python-headless --with pillow python script.py`. Scripts → study/tools/chars/, outputs → study/chars/.

Extract frames at 24–30 fps around talking moments and emotional peaks and LOOK at them closely (crop + upscale faces). Measure and describe precisely:

1. Mouth animation: how many mouth shapes, do they sync to phonemes or just open/close, how many frames each shape holds (animate on 1s/2s/3s?), mouth size relative to head width, mouth position, when a non-speaking character's mouth moves.
2. Eyes/brows/blinks: blink frequency and duration in frames, brow movement on stressed words, eye-darts, squash of the eyes.
3. Emotion: list every expression type seen (with crops), how faces change colour (red/purple anger, pale fear, sweat, steam, tears, blush), effects (lines, symbols), how long the transition takes, and hold times.
4. Body animation: idle motion (breathing/bobbing amplitude and period), gestures on stressed words, anticipation/overshoot, squash & stretch, walk cycles (frames per step, bounce), head tilts, how many frames a pose holds — is it limited animation (pose-to-pose with holds) or full motion?
5. Acting: how mockery/laughter is staged (group laughs, pointing, slapping knees), how reactions are timed relative to the line (frames of delay).
6. Character design: head/body proportions, line weight, colours, costumes, props, how many characters per shot, how they're scaled in frame.
   Compare against the engine sample and the engine's expression list (16 expressions + visemes A/E/O in charparts.ts/rig.tsx — read those files) and list exactly what the engine must add or change, ranked by visual impact, with numbers (frame counts, amplitudes, timings).

Make a crop sheet of ~30 key expressions and a mouth-shape strip; save to study/chars/. Write the report to references/rick-study/CHARACTERS-REPORT.md. Do not edit the studio code. Return a ≤250-word summary of the top rules and top engine changes.
