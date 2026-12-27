You are the STORY analyst on a team reverse-engineering the YouTube channel "Ricks Clips" (animated story Shorts, 10–35M views each), so we can write a Short that beats them. Answer in English only.

Material (read-only), in refs (your downloaded reference Shorts)/:

- study/data/<id>.txt: full transcript of each of 14 top Shorts. study/data/<id>.words.json: ElevenLabs word timings (words[].text/start/end/type, speaker_id).
- video/<id>.info.json: title, view_count, duration.
- study/sheets/<id>_N.jpg: contact sheets, 2 frames per second, timestamp in the corner (12 columns × 4 rows = 24 s per sheet). Look at them (Read tool shows images) to see what is ON SCREEN while each line is spoken.
- Existing notes: STYLE-BIBLE.md and ../v6kit/kit/animated-shorts-kit/references/02_STORY_FORMULA.md (Version Six's formula). Verify or correct them; don't just repeat them.

Context: our last attempt (a Short about Percy Shaw inventing cat's-eye road studs) was rejected because "you cannot even understand what these eyes are, what they're made of. There's no context." So the key question is: HOW does Rick make the central object/mechanism instantly clear to a viewer with the sound off, and how does he give context without slowing down?

Do a line-by-line breakdown of at least 6 Shorts (pick the highest-viewed), and skim all 14. Measure, with numbers where possible:

1. Hook: exact first sentence, word count, seconds until hook ends, hook type, what's on screen during it.
2. Beat map with timestamps: setup / stakes ("You see,") / mockery lines / escalation / turn / explanation / karma ending. Seconds per beat, as % of runtime.
3. How the object/mechanism is introduced and explained: when is it first shown, how many times, which visual (cutaway, diagram-like close-up, X-ray, slow-mo), which everyday analogy, and how many seconds the explanation takes.
4. Dialogue: count of quoted character lines, length in words, who says them, how they're performed.
5. Numbers & threes: list every exact number and every rule-of-three.
6. Ending: last line, gap after it, loops back to the hook or not.
7. Topic selection: what kinds of subjects win (history oddity, psychology, engineering…), common traits of the top 5 vs the bottom ones.
8. Pacing: words/sec, longest pause, sentence length.

Then write: (a) a 1-page "Rick story rules" checklist, every rule backed by a measured example; (b) a list of 15 story-topic criteria to score candidate stories; (c) 10 candidate real-history/real-science stories that fit the formula, are NOT already a Ricks Clips Short (check titles in video/*.info.json and, if you can, web search), and whose central object is visually obvious. For each: hook line, one-line arc, the "sound-off clarity" test, and a fact-check note with sources.

Write the full report to references/rick-study/STORY-REPORT.md. Edit no other files. Return a ≤250-word summary with the top 8 rules and the top 3 story candidates.
