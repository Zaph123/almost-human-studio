# Phase 3 — Narrative animation feasibility

## Scope and approval

The owner's Phase 3 brief states that the static reconstruction and six motion tests underwent creative review and approves the existing neutral geometry and motion vocabulary for this experiment. This is authorization for one five-second silent interaction, not the complete Episode 001. Stop for creative review of this experiment before further production.

The original character remains authoritative. `src/characters/AlmostHuman.tsx`, its exported neutral SVG, `src/animations/character-motion.ts` and both original reference files are preserved. The before-work hashes are recorded in `out/review/favor-baseline.json` and checked by the scene verifier. The Phase 2 baseline checks also remain in use.

## Storage preflight

The first free-space reading was 13,021,679,616 bytes (about 12.13 GiB); the detailed preflight recorded 12,993,404,928 bytes. Both exceed the required 5 GiB rendering margin. The render command checks the 5 GiB gate again immediately before starting.

| Inspected project-generated path | Measured size | Recovery status |
| --- | --- | --- |
| `node_modules/.cache` | 168,722,529 bytes across 167 files | Regenerable bundler cache; retained because no recovery is needed |
| `node_modules/.remotion` | Empty | No browser download or render data to remove |
| `out/` | 989,849 bytes across 17 prior outputs | Review renders can be regenerated; baseline/verification JSON should be preserved or reconstructed from documented hashes |
| Root `tmp/`, `temp/`, `.remotion/` | Absent | No project temporary render directory present |
| Current temporary directory, recognized `remotion-` / `remotion_` prefixes | None found | No recognized Remotion temporary render directory present |

No files were deleted. Original references, source/user assets, unrelated files, the research project, Windows settings and pagefile were not modified. The large increase since the previous phase's roughly 688 MiB reading is not explained by this project's measured files; no cause or cleanup action is claimed. The prior unexplained drive-wide consumption remains unattributed. Detailed evidence is in `out/review/favor-storage-preflight.json`.

## Scene implementation

Composition: **FavorInteractionTest**, 720×1280, 24 FPS, 120 frames / 5 seconds, static camera, pure white, silent H.264, concurrency 1. There are no subtitles, dialogue or audio cues in this visual-only prototype.

| Time | Visual action |
| --- | --- |
| 0–1 s | Approved Almost-Human rests left of center. Visitor enters from the right with the note in hand, using two walking steps and a small closing step |
| 1–2 s | Visitor finishes stopping by 1.45 s and presents the note; Almost-Human gives a restrained acknowledgement |
| 2–3 s | Small affirmative nod; note travels toward the neck. At frame 69 / 2.875 s it contacts the defined attachment point |
| 3–4 s | Visitor holds contact briefly, releases at frame 75 / 3.125 s and withdraws. Slight neck anticipation, burden bend and small settling action follow |
| 4–5 s | Almost-Human makes a small head adjustment and holds a calm deadpan face; the note stays attached and the visitor rests beside him |

The visitor begins partially outside the right edge intentionally. Once staged, both characters remain inside the frame. The approach extends into the request beat until 1.45 s, as the brief permits reaching conversational distance during 1–2 s. No camera movement or idle motion is added. The final geometry is still from frame 105 to 119.

### Reusable assets and focused helpers

- `src/characters/SupportingHuman.tsx`: conventional round head, short neck, fixed-length stick limbs, rounded hands/feet and small friendly smile. It accepts a typed pose and is visually distinct from Almost-Human's wide tilted head and elongated neck.
- `src/components/PaperNote.tsx`: one SVG rectangle, 60×46 scene units, with constant border and two small ink strokes. It is rendered exactly once throughout the scene.
- `src/animations/favor-interaction.ts`: authored timing, planted-foot steps, curve evaluation, note attachment and frame-to-pose state. No physics or generic animation engine.
- `src/episodes/FavorInteractionTest.tsx`: executable Remotion composition. Episode 001's creative documents remain in root `episodes/` and are unchanged.

For the visitor, a small fixed-length triangle construction supplies the elbow/knee positions from authored endpoints. It is a closed-form two-segment reach calculation specific to this supporting character, not an IK framework, skeleton hierarchy or configurable solver. Each leg segment is 135 units; the offering arm uses 145-unit segments and the free arm 115-unit segments. This keeps hands/feet connected without stretching.

### Walking and foot contact

During stance a foot's world position is constant. The other foot follows a smooth horizontal swing with a 28-unit lift. Foot contacts occur at 0.55, 1.1 and 1.45 seconds. Hip height follows the planted foot's reach rather than sliding feet under a translated whole-body drawing. The body stops at the end of the closing step, and both feet stay planted afterward. This is a short approach, not a validated general walk cycle or turnaround system.

### Hand-to-neck prop continuity

The card's hand grip is the center of its right edge, local (60,23). Before release, that grip determines the visitor's hand position. The same rendered card moves from carry to offer to contact; there is no duplicated note or teleport between two prop instances.

The neck attachment uses cubic parameter **t=0.28**, measured from the shoulder toward the head on the live neck curve. The analytic derivative supplies its tangent. The card's top-left corner rests on the right edge of the neck stroke, offset by half the stroke width along the outward normal. Its rotation follows the tangent so it deforms with the neck without changing dimensions. The rig's existing half-pixel coordinate correction and scene scale 1.3 are included in the mapping.

At frame 69 the carried card's position/orientation reaches that exact attachment transform and ownership switches to the neck. Hand contact remains through frame 75; withdrawal then separates the hand from the attached card. The card border intentionally meets the neck, and the right-edge grip intentionally overlaps the hand. These contact overlaps are not clipping errors.

The slight burden shifts the head by 26 source units forward / 24 down with 3° rotation; neck controls move correspondingly. Eyes and mouth stay at approved neutral defaults. The final extra head adjustment is −1.6°. No rig paths or proportions are redesigned.

## Verification commands

```powershell
pnpm typecheck
pnpm character:export --check
node scripts/verify-character-motion.cjs
node scripts/verify-favor-interaction.cjs
pnpm compositions
if ((Get-PSDrive C).Free -lt 5GB) { throw 'At least 5 GiB free is required' }
pnpm review:favor
python scripts/review-favor-interaction.py
```

Pose verification needs the captured local `out/review/favor-baseline.json`; do not overwrite that snapshot to conceal neutral or motion changes. The package render script does not independently enforce storage limits, so retain the explicit preflight gate above when rendering manually.

### Type checking and existing motion regression

Type checking, neutral SVG export consistency and the existing 432-frame motion checks passed. The old rig and motion source hashes are unchanged. FavorInteractionTest is registered alongside the previous review compositions at the specified dimensions, FPS and duration.

### Narrative pose and continuity checks

All 120 scene states were checked. The lead starts with exactly the neutral serialized geometry. Maximum planted-foot displacement during consecutive stance frames is zero. Maximum segment-length error is approximately 1.14×10⁻¹³ units; hand-to-card grip gap is zero while holding. An independent de Casteljau calculation verifies post-attachment note placement against the live neck, with maximum error approximately 1.14×10⁻¹³ units. The ownership boundary's position difference, sampled immediately before/exactly at attachment, is approximately 2.40×10⁻¹¹ units (floating-point precision).

The note dimensions remain 60×46, all supporting-human states render finite coordinates, lead face/lower anatomy controls stay unchanged, and final held geometry is identical across frames 105–119. These checks address technical continuity, not perceived acting quality. Evidence: `out/review/favor-pose-checks.json`.

### Render, media and visual review

The final corrected render completed successfully (exit 0), using installed Chrome, full requested resolution and concurrency 1. No shorter-segment or reduced-resolution deviation was necessary. FFprobe confirms one H.264 video stream, 720×1280, nominal and average 24/1 FPS, 120 frames, exactly 5.000000 seconds and no audio stream. The final MP4 is **217,645 bytes**. Complete FFmpeg decoding passed without reported errors. The decoded border check passed across all 120 frames, allowing only the intentional right-edge entrance through frame 34.

The first render took 91.68 seconds. Frame inspection found the visitor's withdrawn forearm crossing the torso. The resting hand was moved outward to (359,815), and a regression assertion now requires the resting elbow to remain left of the shoulder. The final corrected render took **287.49 seconds**, including command startup, bundling, rendering and encoding. The difference was observed, not profiled or attributed to a particular system process. The first video was replaced by the corrected output; both small timing records remain for audit.

The required contact sheet is 1080×1280 / 144,517 bytes. The additional transfer-detail sheet is 1260×760 / 138,370 bytes. Both final sheets were opened and visually inspected after regeneration from the corrected MP4. They show the approach, offered note, acceptance/contact, release, neck bend and held reaction. The visitor's final arm stays clear of the torso, the lead's head/face proportions remain consistent, and no obvious unintended gaps or clipping were seen in sampled poses. The note rotates with the neck while retaining its dimensions. Intentional contact overlaps at the hand and neck are preserved.

**Full real-time creative playback was not visually inspected.** Mathematical foot plants and sampled frames do not establish natural gait, smooth perceived timing or comedic effectiveness at viewing speed. The five-second timing is deliberately compact; request, nod and transfer may need retiming after owner playback review. The final resting forearm remains slightly extended toward the lead rather than hanging straight down. The visitor has no independent finger articulation, expressive facial animation or general walk-cycle system. Supporting-body proportions are fixed in this prototype. These are current limits, not hidden validation claims.

No technical failure remains demonstrated by the current checks. Creative approval of the interaction, gait and deadpan hold remains pending. Nothing here validates the full three-note escalation, fourth-note ending, dialogue or audio of Episode 001.

### Final storage and resource observations

The first render gate measured 7,585,439,744 bytes free; afterward 7,550,435,328 bytes. Before the corrected render the rechecked gate measured 7,381,549,056 bytes (6.87 GiB), and after it 7,182,086,144 bytes (6.69 GiB). The final postflight reading was **7,174,533,120 bytes (6.68 GiB)**. Both video renders started above the required 5 GiB margin.

Free space fell by several GiB between the early preflight and later gates, far exceeding the small output files. This is significant unexplained drive-wide activity; the cause was not isolated, and neither a pagefile change nor unrelated-process behavior is asserted as fact. No system configuration was changed. No cleanup/recovery operation was needed to meet the rendering gate, and no files were deleted.

During the corrected render, the host temporary directory exposed one Remotion asset directory and one Remotion bundle directory. A post-render inspection of the host temporary directory found no remaining `remotion-` / `remotion_` directories; they were not manually removed. This complements the initial workspace/current-execution-temp inspection. The evidence is in `out/review/favor-storage-postflight.json`.

No dependencies were installed. Peak RAM was not measured; no out-of-memory error was observed. Studio started and built the scene at http://localhost:3001, then was stopped after the first render to reduce resource use. The corrected render ran with Studio stopped. Browser-UI inspection is not claimed; exported frames were directly inspected.

## Deliverables

- `out/review/favor-interaction-test.mp4`.
- `out/review/favor-interaction-contact-sheet.png`: chronological full-body frames 14,42,60,69,87,119, row-major.
- `out/review/favor-transfer-detail.png`: additional close-up frames 60,66,68,69,75,90 around contact/release/reaction.
- `out/review/favor-media-verification.json` and `favor-render-timing.json`: local verification evidence.

The complete 25-second Episode 001 is not implemented. Stop here for creative review of the five-second experiment.
