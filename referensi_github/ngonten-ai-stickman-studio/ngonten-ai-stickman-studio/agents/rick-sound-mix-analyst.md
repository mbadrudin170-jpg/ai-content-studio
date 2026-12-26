You are the SOUND analyst on a team reverse-engineering "Ricks Clips" animated story Shorts (10–35M views) so our next Short beats them. Answer in English only.

Context: our last Short's mix was rejected: "the sounds are a little bit off, sometimes too loud… the rain is so loud I cannot even hear the voiceover." We mix with ffmpeg: ElevenLabs voice clone + ElevenLabs music + ElevenLabs SFX (our mixer: project/video4/catseyes/assemble.py — read it to see what we did; our rejected mix is in the audio of project/video4/catseyes/renders/v1_preview_share.mp4).

Material (read-only) in refs (your downloaded reference Shorts)/: video/<id>.webm (14 Shorts), study/data/<id>.words.json (word timings), study/data/<id>.loud.txt (EBU R128 log, integrated ≈ −14 LUFS everywhere).
Tools: ffmpeg (ebur128, astats, silencedetect, showspectrumpic, etc.); Python via `uvx --with numpy --with scipy --with librosa python script.py`. If useful, use a source separator such as `uvx --from demucs demucs` (or `uvx --with demucs`) to split voice from music+SFX on 4+ Shorts — note in the report if that fails. Scripts → study/tools/sound/, outputs → study/sound/.

Measure (per video and averaged; also measure OUR rejected mix the same way for comparison):

1. Voice vs bed: voice level and music level in LUFS/dB during speech and in gaps; how many dB music sits under the voice; does the music duck; what happens in the gaps.
2. SFX: count per minute, types, their level relative to the voice, whether any SFX ever covers a word, how long ambiences (rain, wind, crowd) are and their level under voice.
3. Music: style, tempo, does it change at story beats, does it stop/drop for punchlines, stingers, is it the same track throughout, intro/outro.
4. Voice: processing (compression, EQ brightness, de-essing, reverb/dry), pitch/energy variation, pace, pauses, character voices (different voices for quoted lines? — check speaker_id in words.json and listen via spectral/pitch analysis).
5. Loudness shape over time (short-term LUFS curve every 0.5 s) — plot 3 Rick curves vs ours as PNG.
6. Ending: how audio ends.
   Then give an exact mixing recipe for ffmpeg (target LUFS per stem, ducking settings, EQ, SFX gain rules, maximum ambience level, limiter) and list concretely what was wrong in our mix with timestamps.

Write the report to references/rick-study/SOUND-REPORT.md. Edit nothing outside study/tools/sound, study/sound and the report. Return a ≤250-word summary.
