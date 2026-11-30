# Agent instructions — The Voyage of Us

- Before planning or editing, read `PROJECT_SPEC.md` and, if present, `docs/PROGRESS.md`. Follow existing repository instructions and surface conflicts.
- `PROJECT_SPEC.md` is the canonical product and technical specification. Do not replace it with a smaller generic anniversary site.
- Work on exactly one authorized phase at a time. Ask only truly blocking questions (at most five at initial kickoff). Mark other assumptions `TODO(hero)`. Stop after each phase and await the user's explicit go-ahead.
- Preserve React/TypeScript strict, Vite, Tailwind v4, PixiJS v8, Motion, Zustand and the other specified architectural decisions unless a justified change is agreed. Verify compatible APIs against official docs or installed types.
- Never invent personal memories, dates, photos, statistics or dialogue as factual. Use typed draft content and a media manifest. Keep private material and authentication secrets out of public bundles, caches and repositories.
- Implement working interactions, accessible navigation, mobile-first controls, scene cleanup and robust saves. Do not add dead buttons or claim untested functionality works.
- Run typecheck, lint, tests and build before a phase is declared complete. Record real results and remaining work in `docs/PROGRESS.md`, then stop. Never deploy, commit or push without explicit authorization.
- If context is running low, leave the code in a stable state and update the progress ledger before stopping. Resume from that ledger next session.
