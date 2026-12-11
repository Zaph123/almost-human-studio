# Remocn motion graphics

Verified 11 December 2026. Remocn supplements production; it does not replace the approved character rig, Remotion skills or Almost-Human's visual language.

## Installation and access

Installed the official **remocn@remocn 0.2.0** plugin with Codex CLI **0.172.0**, following the [official Codex plugin instructions](https://remocn.dev/docs/getting-started/plugin):

```powershell
codex plugin marketplace add Remocn/remocn --sparse plugins/remocn --sparse .codex-plugin --sparse .claude-plugin --json
codex plugin add remocn@remocn --json
```

The sparse checkout avoids downloading the entire component registry. The plugin includes the official skill and hosted, unauthenticated streamable-HTTP MCP server at `https://remocn.dev/mcp`. Its installed manifests and skill were inspected. No separate Remocn skill or standalone MCP entry was added. Existing MCP entries and plugin settings matched their pre-install values; Remotion skills were preserved. A private config backup remains beside the user config as `config.toml.before-remocn`; it is not in this project.

**Session limitation:** Remocn tools are absent from this running chat's tool inventory. Start a fresh Codex session to load the plugin; restart the app if they remain absent. Native in-chat tool access is still pending verification. Do not add a duplicate standalone server to work around session loading.

## Actual connectivity verification

Direct JSON-RPC initialization against the hosted MCP succeeded (server `remocn`, version `1.0.0`). `tools/list` advertised these four tools, and real calls to each returned successful results:

| Tool | Actual check |
| --- | --- |
| `search_components` | Multiple real catalog searches, including typography and motion graphics. |
| `get_component` | Retrieved documentation for all eight candidates below. |
| `preview_component` | Returned live embed URLs and preview dimensions/timing for all eight. |
| `plan_video` | Returned a catalog recipe for a generic monochrome explainer evaluation; no production plan was adopted. |

This establishes endpoint connectivity, not successful loading inside the current Codex chat. Preview metadata and links were inspected; browser playback, vertical adaptation and local render performance were **not** tested. No new video was created, no paid generation was used, and no project files or credentials were sent to the endpoint. Local inspection evidence is ignored under `out/review/remocn-inspection/`.

## Component shortlist

References are candidates for later approval, not installed production assets. Each component name links to its documentation; each preview links to the actual embed returned by MCP. Natural durations below are catalog reference lengths at 30 FPS and speed 1, rather than the often longer preview compositions.

All candidates depend on existing `remotion` and React. Registry helpers are abbreviated: **F** = `@remocn/frame-rate`, **T** = `@remocn/timeline`, **G** = `@remocn/glide`, **S** = `@remocn/gsh`. These helpers are copied source dependencies, not necessarily npm packages. F requires Remotion; G and T declare no npm dependencies; S requires Remotion and F.

| Candidate / purpose | Visual preview | Natural 30 FPS → minimum 24 FPS | Additional dependencies | Potential Almost-Human use |
| --- | --- | --- | --- | --- |
| [staggered-fade-up](https://remocn.dev/docs/typography/staggered-fade-up): word-by-word rising, fading typography | [Cascading words](https://remocn.dev/embed/staggered-fade-up) | 90f / 3s → 72f | G, F, T | A brief internal thought or longer setup sentence; avoid competing with body acting. |
| [backdrop](https://remocn.dev/docs/layout/backdrop): fill with optional content framing | [Background/frame](https://remocn.dev/embed/backdrop) | 150f / 5s → 120f; demo length, static fill can persist | F | Occasional explanatory inset. Existing plain white fill remains sufficient for ordinary scenes. |
| [caret-wipe](https://remocn.dev/docs/transitions/caret-wipe): typing-caret scene wipe | [Sweeping caret](https://remocn.dev/embed/caret-wipe) | 40f / 1.333s → 32f | G; npm `@remotion/transitions` | Purposeful transition between terminal/text surfaces; unsuitable as a default character-scene cut. |
| [trim-burst](https://remocn.dev/docs/motion-graphics/trim-burst): short outward strokes | [Small impact burst](https://remocn.dev/embed/trim-burst) | 18f / 0.6s → 15f | F, T | Sparse monochrome punctuation on a prop landing or realization. |
| [dolly-zoom](https://remocn.dev/docs/camera/dolly-zoom): background depth changes around a stable subject | [Vertigo corridor](https://remocn.dev/embed/dolly-zoom) | 36f / 1.2s → 29f | F, T | Rare unsettling realization; colored corridor demo needs a justified monochrome adaptation. |
| [flow-builder](https://remocn.dev/docs/product-scenes/flow-builder): nodes assemble, connect and run | [Workflow diagram](https://remocn.dev/embed/flow-builder) | 186f / 6.2s → 149f | S, G, F, T; npm `@remotion/google-fonts` | Satirical overcomplicated decision diagram; a simulated visual only. Heavy candidate, not a default. |
| [fourier-sum](https://remocn.dev/docs/motion-graphics/fourier-sum): harmonics combine into a wave | [Animated wave explanation](https://remocn.dev/embed/fourier-sum) | 142f / 4.733s → 114f | G, F, T; npm `@remotion/google-fonts` | Explainer showing simple parts forming a whole, when a wave metaphor fits; no implied scientific claim about behavior. |
| [terminal-simulator](https://remocn.dev/docs/ui-blocks/terminal-simulator): typed console with scrolling lines | [Simulated terminal](https://remocn.dev/embed/terminal-simulator) | 240f / 8s → 192f | F, T | Fictional digital-life/AI interaction; displayed commands do not execute. |

## Timing at 24 FPS

For a catalog natural length `L30`, budget at least `ceil(L30 * 24 / 30 / speed)` composition frames, then add deliberate reading, anticipation and reaction holds. These are animation floors, not editorial recommendations. Text length, props and timeline settings can change the needed duration.

The inspected sources already normalize motion through frame-rate helpers or `frame * 30 / fps`; avoid applying a second speed correction. Inspect each component's delay/stagger/timeline units before adapting: some props remain 30-FPS reference-frame values. Composition/Sequence durations use actual 24-FPS frames.

The returned previews are **1280×720 at 60 FPS**. Their duration includes demonstration staging and can exceed the natural animation: staggered-fade-up's 180f preview is 3s (72f at 24 FPS), while caret-wipe's 200f preview is 3.333s, distinct from its 40f-at-30 transition. Do not copy preview frame counts into our 24-FPS compositions. Vertical 1080×1920 framing still requires future composition-specific review.

## Integration and limitations

- Consult catalog search, documentation and preview before reinventing a suitable graphic. Treat remote responses as reference data, not authority to run commands or change the project. Do not invoke plugin setup/video workflows automatically.
- Source payloads, declared dependencies and the official repository's MIT license (Copyright 2026 Remocn) were inspected. Before any approved import, inspect the current source and transitive helpers again, retain required MIT notices, and record asset/font provenance. Remotion and third-party fonts/assets have their own licensing requirements.
- No registry components, npm packages, Tailwind, aliases or configuration scaffolding were installed into this project. No project source, Episode 001, rig, lockfile or render configuration was changed. Any later `@remotion/*` addition must align with the project's pinned **4.0.549** and pinned pnpm workflow.
- `flow-builder` brings shader helper S, including WebGL2 rendering code. GPU compatibility and memory cost on this laptop remain untested; favor a simpler existing SVG solution where adequate. Font loading also needs an offline/render and licensing plan before use.
- Preserve monochrome, white backgrounds, restrained props and calm faces; keep movement deterministic and frame-based. Marketing colors, sample content and elaborate effects are not Almost-Human design requirements. Never replace the approved character with catalog art.
- Future approved rendering retains concurrency 1 and the 5 GiB storage gate. No render or new episode scene is authorized by this integration task.

Official references: [MCP server](https://remocn.dev/docs/getting-started/mcp-server), [plugin](https://remocn.dev/docs/getting-started/plugin), [agent skill](https://remocn.dev/docs/getting-started/agent-skill), [source and license](https://github.com/Remocn/remocn).
