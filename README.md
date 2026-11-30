# The Voyage of Us

An illustrated sailing game in development. Phase 0 opens on a sea chart. Select one of four opening-water markers or use **Island index** to read any of the sixteen fictional chapter briefs. Browser Back returns to the previous view. The address can be bookmarked. Exploration progress and gameplay saves begin with the playable phases.

## Run locally

Use Node 24.12 or later and npm. From this directory run `npm ci` once, then `npm run dev`. Open the printed loopback address. On Windows use `npm.cmd` if PowerShell restricts npm scripts.

| Command | Purpose |
|---|---|
| `npm run validate` | Check the public sample registry and public file allowlist |
| `npm run typecheck` / `npm run lint` | Strict TypeScript / ESLint |
| `npm test` | Non-watch foundation tests |
| `npm run build` | Validate the sample, typecheck and create local dist |
| `npm run preview` | Inspect dist locally |
| `npm exec -- playwright test` | After build, smoke-test dist in installed Chrome and refresh the three atlas screenshots |
| `npm run validate:gift` | Editorial readiness check, expected to fail for drafts |

## Continue development

Start with [the canonical specification](PROJECT_SPEC.md), [agent instructions](AGENTS.md), and [the progress ledger](docs/PROGRESS.md). See the [content guide](docs/CONTENT_GUIDE.md), [architecture](docs/ARCHITECTURE.md), [implementation checklist](docs/CHECKLIST.md), [decision log](docs/DECISIONS.md), [QA record](docs/QA.md), [privacy boundaries](docs/PRIVACY.md), and [credits](CREDITS.md).

The current build is a public-safe local sample. Deployment needs separate approval and a verified hosting/privacy design. Never upload the project directory as a static site. A future authorized deployment uses reviewed build output only.
