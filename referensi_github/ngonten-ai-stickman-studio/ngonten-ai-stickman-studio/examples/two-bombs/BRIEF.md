# BRIEF — "Two Bombs" (Tsutomu Yamaguchi) with Story Shorts Studio

Goal: a 61 s vertical Short that a harsh judge scores 10/10 next to real Ricks Clips Shorts. It is the showcase for
the community: a member (a member made this same story with the skill and got a bad result. Erik's notes on a member
version are the list of things that must NEVER happen here (see "Never again" below).

## Files

- Engine (work here): `channel/skills/story-shorts-studio/code/` (node_modules is a symlink; don't touch it).
  - Film: `src/videos/twobombs/` (copy the structure of `src/videos/lightning`).
  - New world kit: `src/engine/kits/japan45/` (your own files only).
  - Voice: copy `channel/two-bombs/voice/voice.wav` + `words_tl.json` to `public/twobombs/`. 60.9 s, do NOT change it.
- Skill docs: `channel/skills/story-shorts-studio/SKILL.md`, `references/rick-study/*.md` (STORY, CAMERA, CHARACTERS,
  WORLD, SOUND), `references/STYLE-BIBLE.md`, `agents/*.md` (the briefs that built lightning), `examples/SHOTLIST.md`.
- Reference Rick Shorts: `channel/two-bombs/ref/*.mp4` + contact sheets `ref/sheets/*.jpg` (2 fps). Look at them.
- a member bad version (what not to do): `(local file)` and `sheet.png`.
- Script + checked facts: `channel/two-bombs/script.md`.
- Renders and notes: `channel/two-bombs/build/vN_preview.mp4`, `channel/two-bombs/build/NOTES_vN.md`. Never overwrite a version.

## Never again (Erik's notes on a member version)

1. Harsh sound effects (date cards "destroying my ears"), a sound on every cut, a weird atomic-bomb sound, a 1 s silent hole.
2. Visuals boring, "nothing much is happening", camera not moving.
3. Bomber and parachutes "super bad quality".
4. "His face and arms are burned" not actually shown.
5. Lip-sync all over the place.
6. Characters not in the shot all the time; heads cut off.
7. Hard to follow what the voice says / what is going on.
8. Villages and cities plain, no detail. Explosion super basic.
9. "Three kilometers away": not clear where he is or what 3 km means.
10. Expressions and acting weak.
11. The story must be understandable with the SOUND OFF.
12. Wrong facts on screen (calendar showed 6 while the voice said August 9th). Captions tiny and over other text.
13. White-out screens held too long (looks empty).

## Must-haves

- **Sound-off clarity:** every noun is a shot (STORY-REPORT §0.3). A simple stylised MAP (Japan's coast, Hiroshima and
  Nagasaki dots, a train line drawn between them) for "sent him to Hiroshima", "goes home" and the 2nd city. For "three
  kilometers": overhead map of the city with the blast point and HIS dot, a 3 km ring/line and a small walking-man "30 min"
  icon. Dates on calendars/cards = the words exactly (Aug 6 1945; "three days later" → Aug 9; 8:15 and 11:02 clocks).
- **Camera always alive:** continuous takes with slow pushes/arcs/drift, a cut about every 2–3.5 s (Rick, CAMERA-REPORT),
  not 40 cuts a minute. The subject is always fully in frame (run the gates; fix real fails).
- **Acting:** strong readable expressions and poses on every beat (look up, shock, pain, determination, the boss laughing,
  the boss's face dropping when the window goes white). Mouths only for quoted lines, with `{after: <line start>}`.
- **Injuries shown clearly but not gory (cartoon):** bandage over the left side of the face, red burn patches on the left
  arm, ringing-ear squiggles + hand to ear for "eardrums burst".
- **World detail:** 1945 Japanese city: wooden houses with dark tiled roofs, narrow streets, utility poles with wires,
  a shipyard with cranes and a ship hull, a station + steam train, Nagasaki harbour between hills, an office with desks,
  drawings, a big window looking at the city. Rich, layered, believable, matching Rick's WORLD-REPORT detail level.
- **Big moments look big:** a recognisable B-29 (long wings, 4 engines, glinting), two parachutes clearly visible; the flash
  as a quick white flash (≤0.5 s full white) then a huge detailed mushroom cloud rising over the city with a shockwave ring
  and debris/dust; the second flash seen through the office window. No white screen held longer than ~0.5 s.
- **Captions:** big, bold, readable on a phone, in the safe area, never on top of other on-screen text; 1–3 words at a time like Rick.
- **Sound (SKILL.md "Sound rules" are law):** voice on top, one music bed (ElevenLabs music, ask the orchestrator via NOTES
  if you need it; don't call paid APIs yourself), only story-literal soft sounds: plane drone, distant deep rumble for the
  blasts (low, no crack), train, office room tone. No sound on cuts, text, calendars, clocks or captions. No silence holes.
- Respectful: real tragedy. Dry Rick tone, but no jokes about the victims.

## Done for v1

`build/v1_preview.mp4` (540x960 preview) rendered, gates run (list remaining fails in NOTES), a 2 fps contact sheet,
and `NOTES_v1.md`: what you built, every known flaw, and the exact render commands. Then stop and report.
