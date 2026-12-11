# Audio guideline

Use original supplied ElevenLabs files under public/audio/source. Auditions remain in almost-human-voices and supporting-human; episode dialogue is in ep001-dialogues. Source bytes are preserved and SHA256 values recorded in the episode asset manifest. Do not move Downloads originals.

The owner provisionally selected Voice 1.2 for both characters. Generation voice IDs/settings and commercial subscription rights remain unknown. Do not publish this internal review cut until rights are verified. Audition files are not used as dialogue.

scripts/prepare-episode-audio.py checks ZIP integrity, imports 50 sources and decodes/measures every file. Silence uses a -40 dB threshold with short guards; source duration, leading/trailing silence and sample peak/mean levels are in asset-manifest.json. All decoded successfully. Source-level flags are provisional and do not prove absence of compressed intersample peaks.

scripts/mix-episode001.py builds a strictly bounded 26-second, 48 kHz mono sample buffer. Eight speech cues and selected SFX use integer frame start times, onset trims, source tails and 5/15 ms edge fades. No tempo change or music. Selected effects have different peak targets; speech stays at original relative gain. Footstep variants 1/2 alternate at contacts. Processing decisions are reproducible from audio-timeline.json; raw files are never normalized in place.

Only the derived mix.wav is retained under public/audio/production/ep001. The master uses constant gain limited by true-peak headroom. Actual final WAV measurements are input_i=-20.55 LUFS and input_tp=-1.50 dBTP in mix-measurements.json; analyzer output fields describe hypothetical loudnorm output, not applied processing. The quieter-than-target integrated level is a documented review limitation; avoid raising the whole mix into clipping simply to hit a target. Rendered AAC must be measured independently.

Sound selection has not undergone auditory creative review. Keep dialogue intelligible, effects sparse, silence deliberate, and voice tails intact. The near-five-second reaction silence and effect timbres need owner playback review. No paid service calls, invented license claims, voice IDs or generation settings.

An earlier FFmpeg filter mix generated an oversized failed temporary WAV. That generated file alone was removed, and sample-count-bounded mixing replaced the failed path. The original audio remains unchanged. Never reintroduce unbounded padding to disk.
