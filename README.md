# The Voyage of Us

Open **Take the helm** on the atlas. Steer with WASD, arrows, the touch helm or a tap on the sea. Drop anchor near a harbor, read its chapter notes and weigh anchor to depart. M opens direct travel, J opens the journal, and Escape opens settings. The timeline jumps to any month. The session survives trips to the atlas. Reload starts fresh until Phase 2 autosave.

## Run locally

Use Node 24.12 or later and npm. From this directory run `npm ci` once, then `npm run dev`. Open the printed loopback address. On Windows use `npm.cmd` if PowerShell restricts npm scripts.

| Command | Purpose |
|---|---|
| `npm run validate` | Check the public sample registry and public file allowlist |
| `npm run typecheck` / `npm run lint` | Strict TypeScript / ESLint |
| `npm test` | Foundation and sailing tests |
| `npm run build` | Validate the sample, typecheck and create local dist |
| `npm run preview` | Inspect dist locally |
| `npm exec -- playwright test` | After build, smoke-test dist in installed Chrome and refresh atlas and sailing screenshots in three viewports |
| `npm run validate:gift` | Editorial readiness check, expected to fail for drafts |

## Continue development

Start with [the canonical specification](PROJECT_SPEC.md), [agent instructions](AGENTS.md), and [the progress ledger](docs/PROGRESS.md). See the [content guide](docs/CONTENT_GUIDE.md), [architecture](docs/ARCHITECTURE.md), [implementation checklist](docs/CHECKLIST.md), [decision log](docs/DECISIONS.md), [QA record](docs/QA.md), [privacy boundaries](docs/PRIVACY.md), and [credits](CREDITS.md).

The current build is a public-safe local sample. Deployment needs separate approval and a verified hosting/privacy design. Never upload the project directory as a static site. A future authorized deployment uses reviewed build output only.
