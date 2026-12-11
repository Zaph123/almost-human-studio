# Studio initialization verification — 2026-12-10

## Environment and dependencies

Workspace: `C:\Users\PC\Desktop\almost-human-studio`, initially empty including hidden-file inspection. Windows workstation; Node 24.20.0, npm 11.19.0, Corepack 0.35.0, pnpm 11.24.0, Git 2.49.0.windows.1. FFmpeg/FFprobe are installed at `C:\ffmpeg\bin`; FFprobe build N-127941-g303510f9d1-20261022.

Initial disk free: 2,936,008,704 bytes (2.73 GiB). Final measured free: 2,122,588,160 bytes (1.98 GiB). This includes unrelated machine activity and shared package caches, so the difference is not an exact project footprint. RAM capacity is user-supplied, not newly measured; peak render memory was not sampled. No out-of-memory error was observed. Studio startup and browser automation were slow; no specific resource cause was established.

The pnpm shim initially failed with registry DNS ENOTFOUND in the restricted execution environment. Approved network execution verified pnpm and registry connectivity. No global package installation was needed. The official `create-video@4.0.549 --yes --blank --no-tailwind .` scaffold was created directly in this root. Its automatic npm install was stopped in favor of pnpm before retaining an npm lockfile.

Installed/pinned: Remotion and @remotion/cli 4.0.549, React and React DOM 19.3.1, TypeScript 5.9.3, @types/react 19.3.0 and @types/web 0.0.166. `pnpm-lock.yaml` is present. Optional template lint/format packages were removed. `pnpm-workspace.yaml` explicitly allows only esbuild's required dependency build; frozen-lock installation and esbuild postinstall completed. Registry downloads were slow with transient retries; installation ultimately succeeded.

## Remotion skills

Local Remotion agent skills are available (version 4.0.537): the best-practices router plus creation, markup, compositions, timeline structure, Studio and rendering guidance were consulted. No dedicated Remotion MCP/plugin tool was exposed; a separate official Codex plugin installation is not claimed. Current official framework documentation was checked for configuration/render commands and custom browser support:

- https://www.remotion.dev/docs/config
- https://www.remotion.dev/docs/cli/render

## Reference verification

Visually inspected Downloads originals and supplementary board; also inspected the PNG variant of the original, which depicts the same sheet. Selected the requested WebP. Copied, never moved or re-encoded; Downloads originals remain intact. Source/destination SHA256 pairs matched:

| Destination | Source filename | SHA256 |
| --- | --- | --- |
| `references/original-character.webp` | `Almost-Human Creature Design Sheet.webp` | `6FB8DC9AEB6C4B01D67FB565DF5D19C5230B39B35AA2E0FCF956A43DDDCC4B7A` |
| `references/master-reference.png` | `a_clean_high_contrast_black_and_white_infographic.png` | `4DCFCA2CF90FE37A3DC8D372291BA8D0C94C4436449001B48082F7D7B39ED48C` |

The master uses shorter-looking arms/compact proportions in several poses and prints unverified proportion/angle ranges. Its blush/emotion marks and yellow editorial layout are not default character/style requirements. The original's large full-body silhouette remains authoritative. Full observations and discrepancies are in `CHARACTER_DNA.md`.

## Source, Studio and rendering checks

| Check | Observed result |
| --- | --- |
| Required files | References, six core docs, AGENTS, README and all three episode drafts present |
| `pnpm typecheck` | Passed after final source/configuration changes; src and remotion.config.ts included |
| Composition discovery | StudioSmokeTest: 720×1280, 24 FPS, 120 frames / 5 seconds |
| Studio startup/build | Server ready at http://localhost:3001; port 3000 occupied; successful final rebuild. Stopped after verification to conserve RAM; restart with pnpm dev |
| Studio HTTP | HTTP 200, 8,370-byte page containing Remotion |
| Browser preview | NOT visually verified: in-app webview attach timed out; native Chrome state capture also timed out |
| `pnpm render:smoke` | Exit 0, using finalized config without extra browser flags |
| Full MP4 decode | FFmpeg `-v error -i ... -f null -` succeeded with no reported decoding errors |
| Visual samples | Frames 0, 60 and 119 extracted from MP4 and visually inspected: black circle left, right, left on white; no visible clipping in sampled frames |
| Full video playback | NOT inspected; sampled frames and full decode are not a playback review |
| Local Git | Repository initialized, no remote configured, initial files remain uncommitted; dependency/render/cache paths confirmed ignored |

A brief hot-reload error occurred while replacing the template composition; the next rebuild succeeded after Root was updated. It is not an outstanding source error.

## Render output and measurements

Output: `../out/studio-smoke-test.mp4`. FFprobe reports one H.264 video stream, 720×1280, 24/1 nominal and average FPS, 120 frames, duration 5.000000 seconds, size 37,294 bytes. There is no audio stream. Config requests yuv420p; this FFprobe build labels the resulting full-range 4:2:0 stream `yuvj420p`.

The first successful render with explicit installed-Chrome flag took 44.49 seconds. After configuring automatic browser selection, the exact documented `pnpm render:smoke` took 36.33 seconds including command startup, bundling, rendering and encoding. These are local observations, not production benchmarks. Single-worker rendering was confirmed in CLI output. Production 1080×1920 remains unrendered.

Local ignored evidence: `out/render-timing.json`, `out/smoke-metadata.json`, `out/smoke-contact-sheet.png`. Only the useful smoke MP4 and small verification artifacts are retained.

## Adaptations and limitations

- The default headless-browser download was too slow for this setup. It was canceled; only its verified in-workspace partial ZIP/lock cache was removed (about 43.5 MB). No unrelated downloads/caches were deleted.
- `remotion.config.ts` reuses Windows local-AppData Chrome if present, supports `REMOTION_BROWSER_EXECUTABLE`, and otherwise leaves Remotion's default browser behavior intact. Verified installed Chrome version: 158.0.8127.108. Chrome updates can affect rendering; recheck results after updates. This avoids keeping another browser on the limited SSD.
- Added a small pnpm build-permission file and this verification record beyond the proposed tree. No unnecessary implementation placeholders were added.
- Browser control prevented live visual preview and full playback verification. Server/build, real rendering, metadata, full decode and sampled output images are independently verified. No technical blocker remains for the next production task, but UI/playback review remains a stated verification limitation.
- No rig, full feasibility experiment, Episode 001 composition/render, audio, remote repository, publishing or external API integration was created. The research project was not modified.

## Final production tree

Generated dependencies, .git internals and ignored caches are omitted. Empty folders exist locally and intentionally have no placeholder files; Git does not retain empty folders.

```text
almost-human-studio/
├── AGENTS.md
├── README.md
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.json
├── remotion.config.ts
├── docs/
│   ├── PROJECT_CONTEXT.md
│   ├── BRAND_BIBLE.md
│   ├── CHARACTER_DNA.md
│   ├── PRODUCTION_GUIDELINE.md
│   ├── CONTENT_STRATEGY.md
│   ├── ROADMAP.md
│   └── SETUP_VERIFICATION.md
├── references/
│   ├── original-character.webp
│   └── master-reference.png
├── public/
│   ├── assets/{characters,props,backgrounds}/
│   └── audio/{sfx,music,voice}/
├── src/
│   ├── characters/
│   ├── animations/
│   ├── components/StudioSmokeTest.tsx
│   ├── episodes/
│   ├── lib/
│   ├── Root.tsx
│   └── index.ts
├── episodes/EP-001-a-small-favor/
│   ├── brief.md
│   ├── script.md
│   └── storyboard.md
└── out/
    ├── studio-smoke-test.mp4
    ├── render-timing.json
    ├── smoke-metadata.json
    └── smoke-contact-sheet.png
```

## Next milestone readiness

The organized workspace, verified references and local MP4 pipeline are ready for a separately requested original-reference-faithful SVG rig. Rig fidelity and motion performance remain unvalidated; proceed to the roadmap's rig milestone only after initialization, not as an implicit continuation of this task.
