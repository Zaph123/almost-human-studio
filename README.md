# Almost-Human Studio

A local workspace for original minimalist animated observational comedy. We make animated content, not a video editing application. Stack: Remotion, React, TypeScript and SVG, with pnpm and local Git.

## Start and preview

Use Node matching `package.json` (initially verified on 24.20.0) and pnpm 11.24.0. The existing Corepack shim supplies pnpm; no global installation is required. Network is needed for dependencies. Configuration reuses Chrome from the Windows user's local AppData installation when present, conserving disk space; otherwise Remotion downloads its default browser. `REMOTION_BROWSER_EXECUTABLE` or the CLI `--browser-executable` flag can override the choice. An installed Chrome update can change rendering behavior; recheck outputs after updates.

```powershell
pnpm install --frozen-lockfile
pnpm typecheck
pnpm dev
```

Open the Studio URL printed in the terminal, select **StudioSmokeTest**, and play or scrub the timeline. Ctrl+C stops Studio.

## Render and inspect

```powershell
pnpm compositions
pnpm render:smoke
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,duration -show_entries format=duration,size -of json out/studio-smoke-test.mp4
```

The render script outputs `out/studio-smoke-test.mp4`: silent H.264, yuv420p, 720×1280, 24 FPS, 120 frames / 5 seconds, concurrency 1. Rerunning replaces the generated output. This is a geometric pipeline check, not the character or pilot. Production target: 1080×1920, deferred until production work.

For a future registered episode: `pnpm exec remotion render src/index.ts COMPOSITION_ID out/episode.mp4 --concurrency=1`. Replace the ID with one actually listed by `pnpm compositions`. Episode 001 is documents only.

## Workspace

| Path | Purpose |
| --- | --- |
| `AGENTS.md` | Persistent operating instructions |
| `docs/` | Context, brand, character, production, strategy, roadmap and verification |
| `references/original-character.webp` | Authoritative original design sheet |
| `references/master-reference.png` | Supplementary board |
| `public/assets/{characters,props,backgrounds}/` | Runtime visuals; reference with `staticFile()` |
| `public/audio/{sfx,music,voice}/` | Separate audio preparation |
| `src/Root.tsx`, `src/index.ts` | Composition registration and entry |
| `src/components/StudioSmokeTest.tsx` | Geometric pipeline animation |
| `src/{characters,animations,episodes,lib}/` | Reserved, initially empty production source folders |
| `episodes/EP-001-a-small-favor/` | Creative brief, script and storyboard |
| `out/` | Generated renders and verification frames, ignored by Git |
| `pnpm-workspace.yaml` | Explicit permission for the required esbuild dependency build |

Empty production folders intentionally contain no placeholder implementation. Git does not retain empty directories; recreate them as assets/source are added. Never modify the sibling `almost-human-research` workspace.

Read [AGENTS.md](AGENTS.md) before changes and [the verification record](docs/SETUP_VERIFICATION.md) for measured results and limitations. Official references: [configuration](https://www.remotion.dev/docs/config), [render CLI](https://www.remotion.dev/docs/cli/render).

## Static character review — Phase 1

The reusable rig is `src/characters/AlmostHuman.tsx`; its exported neutral SVG is `public/assets/characters/almost-human-neutral.svg`. Select **CharacterFidelityReview** in Studio for an original-reference comparison. Phase 1 neutral geometry was accepted and locked by the owner's Phase 2 authorization.

```powershell
pnpm character:export
pnpm character:export --check
pnpm review:neutral
pnpm review:comparison
pnpm review:svg
```

Review PNGs are saved in `out/review/`. `review:svg` supplies an extra render of the standalone SVG for comparison with the live React neutral render. See [CHARACTER_RIG.md](docs/CHARACTER_RIG.md) for controls, measurements, limitations and verified results. No new dependencies were added.

## Motion review — Phase 2

Select **CharacterMotionReview** in Studio. It contains six sequential tests in 18 seconds: head tilt, blink, neck burden, curious extension, explanatory arm gesture and deadpan stare. The approved neutral rig remains unchanged.

```powershell
pnpm review:motion
python scripts/review-motion.py
```

The MP4 and contact sheets are in `out/review/`. See [MOTION_VALIDATION.md](docs/MOTION_VALIDATION.md) for checks and limitations. The owner's Phase 3 brief subsequently approved this vocabulary for the five-second favor interaction experiment.

## Narrative feasibility — Phase 3

Select **FavorInteractionTest** in Studio. This is a five-second, silent prototype: an ordinary visitor offers a note, Almost-Human accepts, and the note attaches to his neck as it bends slightly. It is not the complete Episode 001.

Inspect storage before any render and require at least 5 GiB free:

```powershell
pnpm typecheck
pnpm character:export --check
node scripts/verify-character-motion.cjs
node scripts/verify-favor-interaction.cjs
if ((Get-PSDrive C).Free -lt 5GB) { throw 'At least 5 GiB free is required' }
pnpm review:favor
python scripts/review-favor-interaction.py
```

Outputs: `out/review/favor-interaction-test.mp4`, `favor-interaction-contact-sheet.png` and an additional `favor-transfer-detail.png`, all under `out/review/`. The pose verifiers use locally captured baseline JSON files in that directory. See [FEASIBILITY_EXPERIMENT.md](docs/FEASIBILITY_EXPERIMENT.md) for storage inspection, geometry/contact rules, verification evidence and limitations. Stop for creative review before further production.

