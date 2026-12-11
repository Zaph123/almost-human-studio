# Character motion validation — Phase 2

## Authorization and locked baseline

The owner submitted the Phase 2 brief on 2026-12-10. It records a recommendation for static approval and explicitly authorizes motion validation, locks the existing neutral geometry and requires motion-review approval before further production. This satisfies the previous neutral-approval gate. It does not authorize Episode 001 or the five-second favor interaction experiment.

`src/characters/AlmostHuman.tsx` and the neutral SVG are not edited. The original and supplementary references are unchanged. The SVG still exports from the same React geometry source. Baseline SHA256 values captured before implementation:

| Locked file | SHA256 |
| --- | --- |
| `src/characters/AlmostHuman.tsx` | `A259A163367824781DD609442F3F001273917272FB1F846DBF91D615BF2A8E2B` |
| `public/assets/characters/almost-human-neutral.svg` | `37E94118A7396BEE22A9A9B2064DC7BA33A45197924EF23E196C7768B1404A5E` |

The original/master reference hashes remain those in `SETUP_VERIFICATION.md`. `out/review/motion-baseline.json` stores the full before-work record.

## Performances

| Time / frames (24 FPS) | Test | Authored performance |
| --- | --- | --- |
| 0–3 s / 0–71 | A — Signature tilt | Neutral hold, 1° opposite anticipation, additional −7° diagonal tilt, hold, eased return and neutral rest |
| 3–5 s / 72–119 | B — Blink | One quarter-second blink: two-frame close, one-frame closed hold, three-frame reopening. Existing eye ry compresses to 4%; no new features |
| 5–9 s / 120–215 | C — Neck burden | Small anticipation, head moves 64 units forward and 72 down with 6° rotation; neck controls follow, pose holds and returns. Torso/feet stay fixed |
| 9–12 s / 216–287 | D — Curious extension | Slight preparation, head moves 28 forward and 30 upward with 4° rotation; neck follows; held observation and return |
| 12–15 s / 288–359 | E — Explanation | Screen-right arm prepares 3°, rotates−65° about the fixed shoulder, holds and returns; hand follows endpoint and rotation |
| 15–18 s / 360–431 | F — Deadpan | Starts neutral, adjusts head by−1.6°, blinks once, then holds completely still through the cut |

The final F head adjustment is an intentional held end pose, not a failed return or altered neutral default. A–E end at the exact neutral pose; F begins neutral and ends in its specified stare. All eye shapes return to neutral after blinking. F is deliberately motionless from frame 382 through 431; no idle breathing, random drift or camera motion is added.

## Implementation and attachment rules

`src/animations/character-motion.ts` contains one frame-to-pose function, a clamped keyframe interpolation helper, a blink envelope and a pivot rotation helper. They serve these tests only. Asymmetric movement/hold timing, gentle Bézier easing and brief anticipation supply readable restrained action without elastic bounce. Timing uses the composition FPS; no wall clock, CSS animation or randomness is involved.

`src/components/CharacterMotionReview.tsx` renders the live existing rig and small technical labels. One continuous full-body composition is sufficient because these are sequential control tests, not separately edited story scenes. Camera and framing stay fixed: viewBox `-45 20 400 850`, SVG 560×1190 at x 80/y 30 in the 720×1280 frame. Extra space accommodates head extension and the right-hand gesture without changing neutral anatomy.

The existing rig already routes the neck to the head center behind its opaque white head, starts arms at the shoulder and attaches hands to arm endpoints. No rig API or neutral path changes were necessary. Burden/extension controls move the upper neck tangent with the head. The explanatory arm uses rigid rotation of both cubic controls and endpoint around the shoulder; its shape and length stay invariant. The hand rotates with it. This tests a simple explanation gesture, not articulated elbow/finger acting or IK.

## Commands and outputs

Run from the studio root using existing dependencies, installed Chrome and concurrency 1:

```powershell
pnpm typecheck
pnpm character:export --check
node scripts/verify-character-motion.cjs
pnpm compositions
pnpm review:motion
python scripts/review-motion.py
```

The focused pose verifier compares hashes against `out/review/motion-baseline.json`, validates exact neutral markup at test boundaries, checks all 432 neck endpoints, fixed lower anatomy, arm length, conservative head/gesture framing and the deadpan hold. It writes `out/review/motion-pose-checks.json`.

The media script verifies H.264 metadata and silence, fully decodes the MP4, creates two contact sheets and checks a downsampled character safety border for all 432 decoded frames. It writes `out/review/motion-media-verification.json`. The border check complements analytical pose bounds; it cannot detect every interior overlap or diagnose artistic motion quality.

- Required MP4: `out/review/character-motion-review.mp4`.
- Required contact sheet: `out/review/motion-contact-sheet.png`, one representative frame from each test, row-major A–F (frames 36,86,162,245,318,399).
- Additional transition sheet: `out/review/motion-transitions.png`, start/peak/end samples grouped A/B, C/D, E/F across three rows; includes F blink and final stare.
- Timing/storage record: `out/review/motion-render-timing.json`.

The baseline snapshot is intentionally not automatically refreshed by the verifier; replacing it could conceal an unintended neutral change. The hashes above are the persistent reference if ignored output evidence needs to be reconstructed later.

## Verification status

Type checking, neutral SVG consistency and pre-render pose checks passed. Composition discovery reports CharacterMotionReview at 720×1280,24 FPS,432 frames/18seconds. The pose checks confirm neutral markup at frames 0,71,72,119,120,215,216,287,288,359,360. Maximum sampled right-arm length error is approximately 1.71×10⁻¹³ source units (floating-point noise). The default mouth, lower anatomy and stroke widths remain unchanged; head/face contours are not deformed by the test poses.

### Neutral geometry and type checking

Type checking and the SVG export consistency check passed before rendering. Hashes of the rig source, neutral SVG and both references match the captured baseline. No rig API, contour, stroke or neutral default changes were made. Exact neutral markup was verified at the boundary frames listed above; F intentionally holds its small adjustment at the ending. The previously verified single-source neutral export architecture is preserved.

### Actual render and media checks

`pnpm review:motion` exited 0. Wall-clock time was 79.79 seconds including command startup, bundling, rendering and encoding. Output is 358,316 bytes. FFprobe confirms one H.264 video stream,720×1280, nominal/average 24/1 FPS,432 frames and 18.000000seconds; no audio stream. FFmpeg complete decode passed without reported errors. All 432 decoded frames passed the sampled safety-border check. No reduced-resolution or segment-render deviation was necessary.

Contact sheet:1080×1280 /149,095 bytes. Transition sheet:1080×960 /83,901 bytes. Both were extracted from the actual MP4, opened and visually inspected. Pose checks, metadata, timing and media-verification JSON evidence remain in ignored `out/review/`.

### Visual inspection and limitations

Representative frames from every test, blink closures, movement starts and peak/end poses were inspected. The head/face contour and spacing remain consistent through head/neck actions, apart from deliberate oval-eye compression. Neck burden visibly compresses/bends the neck while the face, torso and feet stay calm. Extension retains a connected neck; the explanatory gesture keeps the hand on its curved arm. No obvious gaps or clipping were observed in these samples. A–E neutral returns are supported by exact source checks and the transition sheet. Deadpan ends in the intended held slight tilt with reopened neutral eyes.

Full realtime playback was **not visually inspected**. Frame samples and deterministic checks cannot establish smoothness at viewing speed, whether easing feels mechanical, or whether the pauses are funny. Those performance judgments remain for creative review. This is limited technical validation, not creative approval of the motion vocabulary.

No correction is required for a demonstrated technical failure in these six tests. Review C's compressed burden silhouette and the lengths of the deadpan holds during playback before accepting them. E is a rigid curved-arm explanatory gesture, not independently articulated elbow/wrist acting; add that only if a later approved performance needs it. This experiment does not validate gait, turnarounds, dialogue, prop contact, extreme neck folding, physical weight/length conservation for the intentionally deforming neck, or arbitrary poses.

### Storage and resource observations

Start-of-phase free space was 1,787,731,968 bytes (1.66 GiB). Immediately before render it was 1,866,702,848 bytes; immediately after render 749,174,784 bytes. The lowest post-check reading was 716,947,456 bytes (about 684 MiB). Free space fluctuated between checks on this shared system drive. The MP4/contact sheets total less than 0.6 MiB; the measured in-workspace build cache is 168,722,529 bytes, so those outputs alone do not explain the drive-wide change. The cause was not isolated; pagefile growth or unrelated processes are not asserted as fact.

No new packages were installed, no user assets or unrelated files were deleted, and no extra video render was performed. Studio was stopped after rendering to reduce resource use. Peak RAM was not profiled; the renderer completed at concurrency 1 without an observed out-of-memory error. Preserve a sufficient storage margin before further rendering rather than treating this successful run as a production-capacity benchmark.

### Approval gate

At the end of Phase 2, motion creative review was pending. The owner's subsequent Phase 3 brief records that static fidelity and the six basic motion tests underwent creative review and approves their use for the five-second narrative feasibility experiment. This supersedes the Phase 2 gate for that experiment only. The complete Episode 001 remains unapproved for implementation. See `FEASIBILITY_EXPERIMENT.md` for Phase 3 findings.

