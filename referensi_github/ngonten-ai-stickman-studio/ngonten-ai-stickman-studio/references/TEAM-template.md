# Video 5 build team: shared rules

**Goal.** Two Rick's-Clips-style Shorts that clearly BEAT Rick's Clips, built in the same engine:

- **lightning:** the iron rod and the bell-ringers;
- **glassdrop:** Prince Rupert's drop.

The owner's bar is "11 out of 10". The last version scored 6.5 and was rejected.

**Engine.** `channel/video5/studio`: Version Six's Three.js + @react-three/fiber + Remotion kit. Read `CODE_README.md` and the code before changing anything.

- Videos live in `src/videos/<id>/`.
- Run: `npx remotion still src/index.ts Preview out/x.png --frame=N --gl=angle --timeout=120000` with env `VIDEO=<id>`. Use `npx remotion render ... Preview` for 540x960 video.
- Checks: `VIDEO=<id> npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/check/gates.ts`.
- Remotion caches: if output looks stale, delete `node_modules/.cache`.

**Research.** Required reading for your area, measured on 14 top Rick Shorts, in `channel/video4/ref/ricks/study/`:

- STORY-REPORT.md
- CAMERA-REPORT.md
- CHARACTERS-REPORT.md
- WORLD-REPORT.md
- SOUND-REPORT.md

Each has a "Where Rick is weak and how we beat him" section, and our version must do those upgrades.

- Rick's frames: `channel/video4/ref/ricks/study/sheets`, `world/ref_sheet_4x4.jpg`, `chars/`.
- Kit rules: `channel/video4/ref/v6kit/kit/animated-shorts-kit/references/`.

**Scripts and voice.**

- Scripts: `channel/video5/<id>/story/script_v2.txt`.
- Voice: `studio/public/<id>/voice.wav`.
- Word timings: `studio/public/<id>/words_tl.json` (format: w, s, e).

**Owner feedback on the rejected version (do NOT repeat):**

- the story had no context, and you couldn't tell what the object was;
- the graphics weren't like Rick's;
- camera moves felt weird;
- the business-man's mouth movement looked amateur;
- sounds were too loud and covered the voice;
- a light beam went physically wrong, straight through a car.

**Working rules.**

1. Edit ONLY the files your brief gives you. Other agents work in parallel on the other files.
2. Need something from another area? Write it to `channel/video5/REQUESTS.md`: who, what, why.
3. Commit-free: the lead merges. Do not run git.
4. Verify with real renders. LOOK at your PNGs and fix what looks wrong before reporting. Keep test renders in `studio/out/<your-area>/`.
5. Report in ≤200 words: what you built, the API others must call, the renders to look at, and known gaps.

## Owner approvals (Nov 26)

- **Approved:**
  - npm packages may be installed (pin exact versions);
  - free CC0 assets (e.g. Poly Haven) may be downloaded into `studio/public/assets/<kit>/`;
  - ElevenLabs credits may be used by the lead.
- **Not allowed:** publishing or posting anything.
- **Standard:** 11/10. If the judge round isn't there yet, we do another round.
