# Production guideline — working draft

## Permanent locks

**CHARACTER LOCK:** Follow `../references/original-character.webp`. Preserve the wide diagonally tilted head, elongated neck, minimalist face, bold rounded contours, hands/feet and awkward resting posture. Supplementary differences are in `CHARACTER_DNA.md`.

**STYLE LOCK:** Minimalist monochrome 2D cartoon; smooth bold outlines, rounded ends, simple geometry, strong contrast and generous negative space.

**ENVIRONMENT LOCK:** Pure white by default. Only necessary supporting characters, props and environments. Supporting stickmen generally use conventional proportions. Avoid clutter and unnecessary camera movement.

## Story method

Recognition → Objective → Contradiction → Escalation → Payoff → Reaction. Adapt timing to each episode. Use visual objectives, contradiction, escalation, comedic payoffs and deadpan reactions. Narration/dialogue and reflective endings are optional; mandatory motivational narration or self-help endings are removed. Never copy competitor scripts, characters, thumbnails or distinctive animation sequences.

Beat vocabulary: SETUP, ACTION, CONTRAST, ESCALATION, METAPHOR, NECK ACTING, DEADPAN, PAYOFF, LOOP. Not every story needs every beat; silence and holds can carry the joke.

## Production pipeline

1. Episode concept: pillar, format and learning question.
2. Story development: recognition, objective, contradiction, escalation and payoff.
3. Script/dialogue: concise language, optional narration.
4. Timed storyboard: actions, beats, screen geography, prop counts and sound cues.
5. Asset preparation: references, character/style/environment locks and asset provenance.
6. Animation implementation: deterministic frame motion and small-screen readability.
7. Audio/editing: separate voice, SFX and music; licensed/original assets with provenance. Animation stays inspectable without sound.
8. Rendering/quality review: inexpensive previews first; local single-worker rendering and actual metadata checks.
9. Packaging/publishing: original title/thumbnail and explicit release decision.
10. Performance analysis/iteration: actual audience signals, documented hypotheses and evidence limits.

Creative documents live in root `episodes/`; execution in `src/episodes/`. Preserve character scale, neck baseline, line weights, hand/prop contact, eyelines and screen direction across shots. Every attachment/handoff/exit must be traceable. Do not accidentally reset props or poses at cuts; restore neutral anatomy deliberately.

## Render and episode approval gate

Use `pnpm typecheck`, `pnpm compositions`, `pnpm dev` and `pnpm render:smoke`. The smoke test is silent, 720×1280, 24 FPS, 120 frames and concurrency 1; full production target is 1080×1920 with episode-specific timing. CLI configuration is in `../remotion.config.ts`; generated outputs go in ignored `../out/`. Retain only useful outputs. No cloud infrastructure is required.

Before episode approval, check reference fidelity, clear objective/metaphor/payoff, intentional timing/body acting, continuity, phone-size legibility, clean edges/no clipping and negative space. Check sound rights, cue alignment, restrained delivery and deliberate silence. Verify dimensions, FPS, duration, codec and audio tracks and watch the complete output before publishing. Metadata or geometric smoke success alone does not approve character fidelity, comedic timing or the pilot. Explicitly record unavailable checks.

Episode 001 continuity: three notes accumulate on the neck; a fourth stays in the final visitor's hand through the hard cut. Initialization does not implement the episode.
