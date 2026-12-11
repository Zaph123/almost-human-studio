# Almost-Human character rig — Phase 1

Status: Phase 1 static fidelity and Phase 2 basic motion vocabulary are approved as the basis for the owner's Phase 3 narrative feasibility experiment. Neutral geometry remains locked. Episode 001 remains unimplemented; the five-second experiment must stop for creative review before further production.

## Reference and measurement method

`../references/original-character.webp` is authoritative. The large left-hand neutral standing figure was selected, not a smaller pose or the master board. `../references/master-reference.png` was also inspected; its compact proportions do not override the original. Neither reference was modified.

The original is 1536×1024. A derived, unscaled lossless crop at x 24, y 112, width 208, height 720 is saved as `../public/assets/characters/original-neutral-crop.png` for the review composition. It retains the original sheet's ground shadow. It does not supply pixels to the reconstructed rig. Crop regeneration:

```powershell
ffmpeg -v error -y -i references/original-character.webp -vf "crop=208:720:24:112" -frames:v 1 public/assets/characters/original-neutral-crop.png
```

`../scripts/measure-character.py` uses existing FFmpeg and Python's standard library, with no Pillow/numpy installation. It thresholds the crop at grayscale <100, measures connected components/scanline runs, fills the head cavity and computes second moments. Sixteen radial samples of the interior head boundary plus estimated half-outline thickness establish a smooth cubic centerline. The sampled outline is retained rather than substituting a perfect ellipse. Arm control points are least-squares fits to scanline midpoints at y 440–575; legs use y 615–785. Junctions/endpoints remain manually estimated, and linear y parameterization simplifies each fit.

```powershell
python scripts/measure-character.py > out/review/reference-measurements.json
```

Run commands from the workspace root; `out/review/` is created by review renders or can be created with `New-Item -ItemType Directory -Force out/review`.

| Feature | Evidence / estimate in original image pixels |
| --- | --- |
| Dark connected silhouette bounds | x 35–218, y 127–814, inclusive; excludes detached eyes/mouth and pale shadow |
| Head interior moment center | (127.12, 208.49) |
| Head major-axis angle | −35.84° in screen coordinates (up toward viewer's right) |
| Head interior equivalent ellipse radii | 93.05 × 59.58; characterization only, not the final head shape |
| Head outline | Approximately 8.5 px, versus roughly 11 px neck/body; source is not perfectly uniform |
| Screen-left eye | Centroid (86.45, 226.28), dark bbox x 77–96 / y 213–239 |
| Screen-right eye | Centroid (171.71, 183.33), dark bbox x 162–182 / y 170–197 |
| Eye centroid separation | Approximately 95.47 px |
| Mouth | Centroid (144.06, 239.06), dark bbox x 130–158 / y 230–248; principal direction −29.53° |
| Exposed neck | Approximately x 120–130 at y 300 and y 350; roughly 136 px from head base to shoulder |
| Shoulder / hip junctions | Approximately (125,420) / (125,585), manually estimated from visible joins |
| Arms | At y 500: dark runs x 83–92 and x 158–167; at y 580: x 70–82 and x 167–179 |
| Legs | At y 650: dark runs x 109–118 and x 132–141; at y 750: x 96–106 and x 144–153 |
| Hands / feet | Rounded, slightly asymmetric manual cubic/ellipse fits; not exact contour traces |

Threshold choice, WebP compression, antialiasing and merged junctions introduce uncertainty. Treat ordinary edge estimates as roughly ±1–2 px and limb/junction/control-point fits as several pixels. Decimal precision records calculations, not anatomical certainty. The head angle is an interior moment fit, not a contractual rotation limit. Master-board printed percentages/angle ranges were not used as neutral defaults.

## Coordinate system and geometry

`src/characters/AlmostHuman.tsx` is the single geometry source. The SVG viewBox is `24 112 208 720`; units are original-sheet pixels, x rightward and y downward. Measurements use integer pixel indices; a shared translate(0.5,0.5) maps those indices to pixel centers in SVG's edge-based coordinates. Matching the crop rectangle makes comparison scaling explicit. Default SVG intrinsic dimensions: 208×720. Uniform scaling preserves stroke/proportions; `preserveAspectRatio="xMidYMid meet"` avoids stretching. The character has no default ground shadow. The head interior is opaque white; the area outside the figure is transparent in the SVG. The neutral review PNG has a white background.

The head uses a closed 16-segment cubic outline, a local origin at the measured center and default rotation −35.84°. Eyes/mouth are positioned in that rotated local system. Body paths are cubic strokes with rounded joins/caps and width 11. The head outline is width 8.5 and mouth width 5.2. Hands are filled ellipses; feet are asymmetric closed filled paths. The neck is drawn behind the white head, ending at its center so translation does not expose a gap at the join.

## Controls and neutral defaults

All controls are optional typed props with neutral defaults; left/right always mean screen-left/right. Point-valued overrides replace the whole `{x,y}` point. There is no automatic animation, IK, joint solver or editor.

| Prop | Coordinates / behavior | Neutral |
| --- | --- | --- |
| `head` | `x`, `y`, absolute `rotation` in degrees | 127.12, 208.49, −35.84° |
| `leftEye`, `rightEye` | Local center, `rx`, `ry`, local rotation; can compress `ry` for a later blink | Left (−43.38,−9.39), radii 7.94/14.81, rotation 8.71°; right (50.88,5.71), radii 7.90/15.63, rotation 8.48° |
| `mouth` | Local `start`, `end`, stroke `width` | (−18,33.17) → (9.68,36.23), width 5.2 |
| `neck` | Absolute cubic `control1`, `control2`; endpoints follow shoulder and head center | (125,350), (125,290) |
| `torso` | Absolute shoulder, hip and two cubic control points | Shoulder(125,420), hip(125,585), controls(125,475)/(125,530) |
| `leftArm`, `rightArm` | Two absolute cubic controls and endpoint; start follows shoulder | Ends(75.5,593)/(173.5,593) |
| `leftLeg`, `rightLeg` | Two absolute cubic controls and endpoint; start follows hip | Ends(94,802)/(154,802) |
| `leftHand`, `rightHand` | Offset x/y from corresponding arm endpoint, rotation, scaleX/scaleY | 0,0,0°,1,1; base radii 11.5/15.5 and 11.3/15.5 |
| `leftFoot`, `rightFoot` | Offset x/y from corresponding leg endpoint, rotation, scaleX/scaleY | 0,0,0°,1,1; asymmetric original-inspired silhouettes |
| `width`, `height`, `style`, `viewBox` | Placement/sizing/cropping, not anatomy changes | 208×720 and source-matched viewBox |

Full limb control-point values are exported as `NEUTRAL` in the component. For future static posing, pass only needed overrides, e.g. `<AlmostHuman head={{rotation: -32}} />`. The neck endpoint follows head translation; hands/feet follow their limb endpoints automatically. Moving the torso endpoints does not automatically relocate curve control points; pose authors must preserve continuity. Independent hand/foot offsets can intentionally separate them from endpoints, so callers must avoid accidental gaps. Arbitrary poses may need a larger viewBox to avoid clipping.

Allowed transformations remain governed by `CHARACTER_DNA.md`: intentional head motion, economical eye/mouth changes, neck bending/extension/compression and body/prop acting while preserving identity and restoring neutral proportions. Phase 1 established controls only. Phase 2 adds an external motion composition using those controls; see `MOTION_VALIDATION.md` for results and limits.

## Export and review commands

```powershell
pnpm character:export
pnpm character:export --check
pnpm typecheck
pnpm compositions
pnpm review:neutral
pnpm review:comparison
pnpm review:svg
```

`character:export` transpiles the known self-contained TSX component using installed TypeScript and serializes its default SVG through React DOM server. No temporary compiled files or new package dependencies are needed. `--check` compares the saved SVG byte-for-byte against newly generated default React markup, so edits cannot silently leave a second geometry version behind.

`CharacterFidelityReview` is a one-frame 1200×1000 composition at 24 FPS, strictly a review board. It displays the identified original crop and live React SVG at identical 208×720 sizes, without distorting either. `CharacterNeutralReview` and `CharacterSvgReview` are 416×1440 stills, respectively rendering React and the standalone SVG for parity verification. No long video is produced. Existing renderer configuration uses installed Chrome and concurrency 1.

Deliverables: `../public/assets/characters/almost-human-neutral.svg`, `../out/review/almost-human-neutral.png` and `../out/review/character-fidelity-comparison.png`. `almost-human-svg.png` is additional parity evidence. Generated review PNGs are ignored by Git; the SVG, derived reference crop, geometry, scripts and documentation are source assets.

## Verification and remaining discrepancies

Verified on 2026-12-10:

- `pnpm typecheck` passed after final geometry changes.
- `pnpm character:export --check` passed: exported SVG exactly matches serialized neutral React markup.
- Composition discovery registered CharacterFidelityReview, CharacterNeutralReview and CharacterSvgReview, preserving StudioSmokeTest. A duration-one Composition is displayed as a still by this Remotion CLI.
- Final neutral, comparison and SVG-parity still renders all completed successfully. No long animation was rendered.
- Standalone SVG is 2,718 bytes and contains no image/raster element. Neutral PNG is 416×1440 / 48,797 bytes. Comparison PNG is 1200×1000 / 129,496 bytes. Additional SVG-parity PNG is 416×1440 / 48,797 bytes. All are nonempty.
- The live React and external standalone-SVG stills decode to identical RGB pixels at 416×1440 (zero differing bytes). Parity evidence and asset metadata are in ignored `out/review/verification.json`.
- Both final required PNGs were visually inspected. The large tilted head, long neck, long hanging arms, neutral face and awkward open stance remain visible, with no clipping observed in these neutral renders.
- Original and master reference SHA256 values still match the initialization record; neither file was changed.
- Studio started on http://localhost:3001 and rebuilt the final source successfully. Normal browser opening was requested with pnpm dev; Studio was stopped after checks to conserve RAM. No automated browser-UI visual verification is claimed; the exported PNGs were directly inspected.

For an additional diagnostic, both renders were reduced to 208×720, thresholded to RGB channels <100, and compared at their shared crop coordinates. Dark-pixel intersection-over-union is 0.9054 overall (head 0.8762, neck 0.9917, body/arms/hands 0.9010, legs/feet 0.9229). This excludes the pale shadow by threshold and is sensitive to line width, edge filtering and subpixel placement. It is not a character-quality percentage or an approval criterion.

Remaining Phase 1 differences: the head's sampled cubic contour still differs locally by small amounts from the source; the eyes are smooth ellipses instead of the original's slightly capsule-like irregular contours. Uniform body strokes make some arms/junctions slightly heavier than the raster. Hands/feet are simplified smooth fits, with small edge/asymmetry differences. White SVG/background intentionally omits the crop's pale ground shadow and slightly off-white compression artifacts. The reconstruction is not pixel-perfect; the owner has accepted it as the locked neutral basis for Phase 2.

Start-of-phase free disk was 2,019,266,560 bytes (1.88 GiB); final measured free disk was 2,083,463,168 bytes (1.94 GiB). Disk movement includes unrelated machine activity and is not a project size measurement. No dependencies were installed and no user files were deleted. Generated review material is small; only this task's redundant scratch measurement script was removed. Peak RAM and render performance were not profiled; single-worker configuration was retained and no memory error was observed.

Neutral fidelity alone does not validate neck deformation, gait, turnarounds, dialogue, prop contact or extreme poses. There are no pose limits, IK, collision constraints or automatic limb-length preservation in the AlmostHuman rig. Phase 2 established limited head/blink/neck/arm/deadpan performances; the owner subsequently approved them for Phase 3 only. Preserve this source and await creative review of the narrative experiment before further production. Episode 001 and the separate research project remain untouched.

## Phase 2 verified findings

The complete 18-second CharacterMotionReview rendered at 720×1280/24 FPS with concurrency 1, using the existing rig controls and installed Chrome. No rig source or neutral SVG bytes changed. The export consistency check and exact neutral-pose markup checks pass. All 432 authored frames retain neck/head endpoint contact, stable lower anatomy and safe conservative framing. The rigid arm gesture preserves cubic length to floating-point precision and keeps its hand attached. Contact/transition sheets were visually inspected; no obvious separation or clipping was seen in sampled poses. Full realtime playback was not visually inspected by the agent. The owner subsequently approved that vocabulary for Phase 3. See `MOTION_VALIDATION.md` for measurements, limitations and output links.

## Phase 3 interaction findings

FavorInteractionTest uses the unchanged AlmostHuman source and neutral SVG. The note attaches to cubic parameter t=0.28 on the existing neck, using the curve derivative and half-stroke normal offset in scene coordinates. No rig API or neutral geometry change was required. The earlier motion checks still pass. A separate conventional supporting human and paper prop supply the interaction; their focused joint/contact math does not alter this rig. See `FEASIBILITY_EXPERIMENT.md` for the verified five-second output and remaining creative-review gate.


