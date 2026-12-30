Read references/TEAM-template.md first (shared rules). Then read fully: references/rick-study/STORY-REPORT.md, CAMERA-REPORT.md, CHARACTERS-REPORT.md, WORLD-REPORT.md (skim), and look at study/camera/*.jpg strips and several Rick contact sheets in study/sheets/ (especially VS1Z_Q-Klt8 Jar, Mz72MuPgnGY Storm Oil, 7xS87iActkU Railroads, GM9UKnZ6JFw Grave Bell cross-section).

You are the DIRECTOR for both films. Your files ONLY: films/lightning/story/SHOTLIST.md, films/lightning/story/script_marked.txt, films/glassdrop/story/SHOTLIST.md, films/glassdrop/story/script_marked.txt.

Inputs: scripts films/<id>/story/script_v2.txt; real voice word timings code/public/<id>/words_tl.json (list of {w,s,e}, seconds); voices at studio/public/<id>/voice.wav (~66 s and ~64 s). Set builders and character/camera/look engineers are building in parallel (see TEAM.md); write what you need precisely so they can build it.

For each film write SHOTLIST.md:

1. A table, every line/beat with exact times from words_tl.json: take name, start/end seconds, setting + mood/light (golden, storm, night-fire, interior-palace, explosion…), who stands where (named characters: lightning = inventor, priest, bellringer, townsfolk; glassdrop = rupert, king, duke, captain, courtiers), each character's expression/action and its timing relative to words (reactions 4–16 frames before the word), the camera: start framing → moves (push/pull/arc/tilt/crane/macro/overhead/cutaway/POV/follow) with the WORD each move ARRIVES on, transition into the next take (6-f dissolve default, 8–10 f time skip, hard cut only on the payoff/punchline, flash-cut on lightning strikes, whip for hidden cuts), caption placement notes when the key object would be under the caption band, SFX cues: real story sounds only (foley like a car pass or a laugh, short ambience, one closing swell), never over a word, and NO whoosh/impact/pop "hits" on words or transitions (Erik: not okay; the mixer drops them).
2. Rules to satisfy: every noun gets its shot (sound-off test: with the sound off the pictures tell the same story); key object on screen at 0–1 s and re-shown at every escalation; anatomy clear by ~8 s; average take 3–5 s; ~1 hard cut; listeners react; laugh escalation in three visibly different steps; result shown before mechanism; one cutaway device inside the real object; one staged analogy scene; final frame cut ≤0.15 s after the last word.
3. Beat Rick: list at least 6 concrete moments per film where we do something better than Rick (from the "Where Rick is weak" sections) and how.
4. A "build list": every set piece, prop, FX, character action and expression needed, so builders can check coverage.
5. A sound-off test paragraph: describe the film with pictures only and confirm a viewer understands the object and the payoff.
6. Physical correctness notes (e.g. lightning travels rod→wire→earth, never through walls; a bullet ricochets off the drop's head; the tail snaps between fingers).
   Also write script_marked.txt: the exact script text with [takename] markers before the first word of each take (format required by studio/src/engine/tools/timeline.py — read its header).

Keep the historical setting consistent (Brescia-like Italian town 1760s; Charles II's court 1660s). Non-graphic explosion (seen from a distance). Report ≤200 words per film: the take list in one line each and the build list headline.
