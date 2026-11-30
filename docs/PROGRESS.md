# Progress ledger · The Voyage of Us

**Phase 1 — Sailing core complete. Awaiting owner review before Phase 2.**

## Phase 1 handoff · 2026-11-30

Phase 0 was verified before implementation. Its typecheck, lint, seven tests, production build and three browser projects passed. The final suite also exercises its original routes and links.

Take the helm from the atlas or use any chapter’s harbor link. The playable sea includes sixteen illustrated landmarks, momentum steering, joystick, tap-to-sail, wake, camera/zoom, coastal fog, day/night and blended weather. The compass, minimap, month timeline, arrival cue and session journal share the live simulation. Direct travel, near-harbor anchoring, departure, and journal autopilot work. Native dialogs and still navigation preserve access with reduced motion, denied WebGL or active context loss. Opening the atlas retains session discoveries. Reload starts fresh.

Checks completed: npm run typecheck (0), npm run lint (0), npm test (12 passed), npm run build (0, including public sample validation), npm exec -- playwright test (9 passed). See [QA](QA.md), [desktop](screenshots/sailing-desktop.png), [portrait](screenshots/sailing-portrait.png) and [landscape](screenshots/sailing-landscape.png). Physical Android/iOS testing, haptic feel, screen-reader review and sustained frame-rate profiling remain outstanding. The gift remains draft.

Changed: package.json and lockfile, src/main.tsx, src/lib/routes.ts, src/ui/Atlas.tsx and Chapter.tsx. Added src/ui/Sailing.tsx and sailing.css, src/world/voyage.ts, sea.ts and art.ts, tests/voyage.test.ts and tests/browser/sailing.spec.ts. Updated README.md, CREDITS.md, docs/{ARCHITECTURE,CHECKLIST,CONTENT_GUIDE,DECISIONS,PROGRESS,QA}.md and six browser screenshots. Public media and privacy policy remain applicable. Dependency introduced: PixiJS 8.23.0.

Next phase after approval: **Phase 2 — Vertical slice**. Implement cinematic docking, the first September shore panorama and working letter/photo/log hotspots, core audio, star discovery and versioned save/resume. Stop for visual review before further islands. No blocking Phase 1 defects identified.

## Archived Phase 0 report

Read AGENTS.md and PROJECT_SPEC.md before resuming. This workspace began with those two files only; no prior progress ledger, package manager or Git repository. No conflicting repository requirements or blocking personal-content questions surfaced.

## Working foundation

- Original illustrated opening chart with four chapter links, field notes, register, complete searchable index and shareable local chapter routes. Keyboard users can skip the header and focus follows chapter navigation.
- Sixteen consecutively dated draft records with stable IDs, scenery, themes and empty typed slots. Global dates remain unknown. A schema-versioned registry links a public art manifest with provenance.
- React 19.3.1, Vite 8.4.0, strict TypeScript 6.0.3, Tailwind 4.3.5, Vitest 5.1.2 and Playwright 1.65.1. Exact direct versions in package.json and the full resolved tree in package-lock.json.
- Build checks public files and sample content; separate gift check reports incomplete chapters. No real memories or authentication credentials supplied. All tests used fictional scenery only.
- Scene ownership, cleanup, protected delivery, offline policy and monthly authoring workflow documented. The detailed phase gates and all outstanding feature groups are in CHECKLIST.md.

## Verification

| Command | Phase result |
|---|---|
| npm run typecheck | Passed |
| npm run lint | Passed |
| npm test | 7 passed |
| npm run validate | Passed for 16 chapters and the chart manifest |
| npm run validate:gift | Intentionally blocked: all 16 drafts and final letter outstanding |
| npm run build | Passed, local dist generated |
| npm exec -- playwright test | 3 projects passed against production output; all 16 chapters exercised in each |

See [QA evidence](QA.md) and [desktop](screenshots/desktop.png), [portrait](screenshots/portrait.png), [landscape](screenshots/landscape.png) screenshots. No known blocking foundation defect. Mobile tests used emulated viewports. Physical device performance and full-game playtime remain unmeasured.

## File inventory

- Root: .gitignore, package.json, package-lock.json, index.html, tsconfig.json, vite.config.ts, eslint.config.js, playwright.config.ts, README.md, CREDITS.md.
- App: src/main.tsx, src/style.css; src/ui/Atlas.tsx, Chapter.tsx, Directory.tsx, Icon.tsx.
- Registry: src/content/config.ts, media.ts, months.ts, registry.ts, schema.ts.
- Logic and checks: src/lib/routes.ts, validation.ts; scripts/validate.ts; tests/foundation.test.ts, tests/browser/atlas.spec.ts.
- Art: public/bearing.svg, public/media/chart.svg.
- Documentation: docs/ARCHITECTURE.md, CHECKLIST.md, CONTENT_GUIDE.md, DECISIONS.md, PRIVACY.md, QA.md, PROGRESS.md and three screenshot PNGs in docs/screenshots.
- Local generated dependencies, production output and Playwright results are ignored. The two authoritative briefs were preserved.

## Archived Phase 0 handoff

Review the public sample with `npm run dev`. TODO(hero) confirm personal dates, private delivery, names and media rights in the relevant future phases. The chart currently represents a selected region and previews notes without awarding game progress. Future gameplay dependencies will be added with their first implementation, as recorded in DECISIONS.md.

Next authorized action **after owner go-ahead**: implement Phase 1 only. Begin with the viewport-independent Pixi v8 world, cancellation-safe scene owner, ship math and input tests. Deliver mobile/desktop steering, camera, HUD, fog, day/night, weather, direct destination travel and accessible fallback. The first finished shore scene belongs to Phase 2. No deployment, commit or push was performed.
