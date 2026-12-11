from pathlib import Path
import json
p=Path('episodes/EP-001-a-small-favor');v=json.loads(Path('out/review/ep001-verification.json').read_text());t=json.loads(Path('out/review/ep001-render-timing.json').read_text());m=json.loads((p/'asset-manifest.json').read_text());free=__import__('shutil').disk_usage('.').free
report=f'''# Episode 001 — internal audiovisual rough cut

## Result and approval boundary

A Small Favor / When You Can't Say No. Complete 26-second, 624-frame rough cut created for owner creative review on 2026-12-11. No publishing or Episode 002 work. ElevenLabs commercial generation rights and subscription status remain unverified; this is not cleared for commercial release.

## Assets and provenance

ZIP integrity passed; all 50 supplied audio files imported byte-for-byte and decoded: six auditions, eight dialogue clips, 36 effects in nine categories. Downloads ZIP and extracted originals preserved. Nothing missing/invalid. Original filenames, SHA256, durations, -40 dB silence boundaries, sample peaks/means, cue selections and gains are in asset-manifest.json. Voice 1.2 was selected provisionally by owner for both roles; IDs/settings unknown. Auditions are stored separately and not mixed as dialogue. Nine distinct SFX files plus eight actual dialogue clips used. All auditory selections remain provisional.

## Performance and continuity

First request begins at frame 6. Requests two and three use montage cuts; the lead gives small acknowledgements/nods. Notes attach at frames 100,221,312 and remain on curve parameters .18,.39,.59. The neck bows into a loaded elastic curve during 13–17 seconds while eyes/mouth stay calm and feet stable. The notes fan beneath the head in the heavy pose. Fourth visitor enters at 17.3 seconds and keeps a fourth note separate from the neck through the ending. A hard cut to 1.12× closer framing at 20.6 seconds preserves context and note counts. Final phrase starts at frame 600, captions reveal it then, and the video ends after the complete line with no end card.

All 624 states passed fixed-length supporting-limb reach and note-count checks. The neutral rig export is unchanged; existing 432-frame motion and 120-frame interaction regressions passed. The first transfer behavior is reused with episode-specific curve parameters, not a new engine. The supporting humans share a design; gesture reach/pacing and cuts provide variation. No detailed lip sync is supplied; optional subtle mouth animation was omitted to preserve the restrained face.

## Audio and captions

Non-destructive onset trims retain 45 ms leading and 100 ms trailing guards where source silence permits. Voices are not accelerated. Integer frame cues drive a bounded 48 kHz mono 26-second mix with sparse, differently leveled effects and alternating footstep variants. Paper onsets align to actual attachment frames; elastic/impact sounds follow the burden. No music or narration. Deliberate silence precedes the final phrase. Short edge fades avoid hard audio edits.

Rendered AAC actual loudness: **{v['loudness']['input_i']} LUFS integrated**, true peak **{v['loudness']['input_tp']} dBTP**, LRA {v['loudness']['input_lra']}. No clipping indicated by true peak. This is below the provisional -16 to -14 LUFS target; constant gain was limited by source true-peak headroom instead of applying aggressive compression. Owner listening should evaluate dialogue loudness and effect balance before a release mix. Do not confuse analyzer output_i/output_tp (hypothetical normalization) with actual measured input_i/input_tp.

Eight phrase captions use bold Arial, white on black, below the action with margins. Caption display follows the actual trimmed speech intervals. The first request wraps onto two lines. The final line is absent before frame 600. All eight speech tails fit inside the runtime. Captions can be disabled via composition props. Layout uses video dimensions so a future 1080×1920 render remains possible after approval; no publication master was rendered.

## Verification and output

Type checking passed. Episode001ASmallFavor registered at 720×1280,24 FPS,624 frames. H.264 video plus AAC audio verified by FFprobe; complete FFmpeg decoding of both streams passed. Container duration is {v['metadata']['format']['duration']} seconds (26-second video plus AAC padding). MP4 size **{Path('out/review/ep001-rough-cut.mp4').stat().st_size:,} bytes**. Render time **{t['Seconds']:.2f} seconds**, concurrency 1, existing Chrome and dependencies. Twelve representative rendered frames and a separate three-frame escalation/ending sheet were visually inspected. Three notes remain distinct in the heavy pose and the fourth stays held at the final punchline. Captions do not obscure head, neck or paper interaction in inspected frames.

Full real-time audiovisual playback was not reviewed. Automated checks and sampled frames do not establish humor, naturalness or creative approval. Main owner review points: the roughly five-second speech-free reaction interval, supporting-character acting, the folded elastic silhouette, partial stacking of notes before the heavy fan, dialogue audibility and effect timbres. Technical verification is limited to this rough cut, not arbitrary rig behavior.

Files: src/episodes/Episode001ASmallFavor.tsx, ep001-audio.json; audio import/mix/verification/review scripts; source audio folders and derived mix; updated brief/script/storyboard; audio-cues.md, asset-manifest.json, docs/AUDIO_GUIDELINE.md; updated registration, package scripts and approval guidance. The approved rig/reference files and prior motion source were not changed.

## Storage and repairs

Initial free storage was about 8.55 GiB. The 5 GiB gate passed immediately before the video render. Final measured free space: {free:,} bytes ({free/2**30:.2f} GiB). Shared-drive fluctuations remain unattributed. An error in the initial FFmpeg mix path generated a 9.14 GB failed temporary WAV and exhausted free space. Only that explicitly identified generated file was removed. A sample-count-bounded mixer replaced it; the final mix WAV is about 3.74 MB. No unrelated files or source assets were deleted; no Windows/pagefile changes.

Graft failure was repaired at the owner's explicit request. Three stale launchers targeted the removed @nanonets/graft/dist/cli.js; the installed @trailhq/trail-code 0.30.5 includes a compatibility dist/bin/graft.js. Launchers were backed up in out/review/graft-launcher-backup and retargeted. Structural graph rebuilt and source/caller queries verified; no duplicate installation or paid deep-build calls. Graft was used to trace existing transfer helpers and episode dependencies.

## Reproduce

```powershell
pnpm typecheck
pnpm character:export --check
node scripts/verify-character-motion.cjs
node scripts/verify-favor-interaction.cjs
node scripts/verify-episode001.cjs
if ((Get-PSDrive C).Free -lt 5GB) {{ throw 'At least 5 GiB free required' }}
pnpm review:episode
python scripts/review-episode001.py
```

Outputs: out/review/ep001-rough-cut.mp4, ep001-contact-sheet.png, ep001-ending-detail.png and ep001-verification.json. Stop for creative review and license confirmation.
'''
(p/'PRODUCTION_REPORT.md').write_text(report,encoding='utf-8')
r=Path('docs/ROADMAP.md');s=r.read_text(encoding='utf-8');s=s.replace('Not started; creative drafts prepared','26-second audiovisual rough cut rendered and technically verified; creative review, auditory review and licensing pending');r.write_text(s,encoding='utf-8')
c=Path('docs/PROJECT_CONTEXT.md');c.write_text(c.read_text(encoding='utf-8')+'\n\nPhase 5: owner authorized Episode 001 audiovisual rough-cut production. Eight supplied dialogue files and provisional SFX are imported and used in a 26-second internal-review cut. See episodes/EP-001-a-small-favor/PRODUCTION_REPORT.md. Commercial rights, full audiovisual creative review and publishing remain pending; no Episode 002.\n',encoding='utf-8')
print('Production report and roadmap updated.')
