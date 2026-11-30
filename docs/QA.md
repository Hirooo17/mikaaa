# Foundation QA · 2026-11-30

Windows, Node 24.12.0, npm 11.6.2, installed Chrome 158.0.8127.38. Commands ran from the repository root using npm.cmd.

| Command | Observed result |
|---|---|
| npm run typecheck | Exit 0, strict tsc --noEmit |
| npm run lint | Exit 0, no ESLint findings |
| npm test | 1 file, 7 unit tests passed |
| npm run validate | 16 chapters and 1 chart asset validated; shell icon allowlisted separately |
| npm run validate:gift | Expected exit 1: 16 unfinished chapters plus missing final letter |
| npm run build | Exit 0; validation, strict typecheck and Vite 8.4.0 production build. JS 72.01 kB gzip, CSS 4.90 kB gzip, excluding fonts and artwork |
| npm exec -- playwright test | 3/3 production-preview projects passed. 1440×900 desktop, 390×844 portrait with reduced motion, 844×390 landscape. Mobile projects use touch-capable Chrome emulation. |

The browser suite checks four clickable chart markers, first chapter CTA, focus transfer, skip navigation, index search and zero results, all sixteen notes, Back and invalid routes. It checks chart intrinsic width, initial document overflow, thrown page errors, failed requests and external requests. Full-page screenshots were captured and visually reviewed. [Desktop](screenshots/desktop.png) · [Portrait](screenshots/portrait.png) · [Landscape](screenshots/landscape.png)

During verification, TypeScript identified a route narrowing error; splitting the route union fixed it. Browser checks exposed missing intrinsic SVG dimensions. Visual review caught mobile grid overflow. The final test compares against the configured viewport width, and the narrow chart column can shrink. Playwright emitted a console-color warning from its web server runner. All final suites completed.

Unit coverage includes chapter sequence, sample/release validation, duplicate rewards, real calendar dates, media paths/references, private-field rejection, route recovery and UTC month formatting. Physical Android/iOS, Safari, assistive technology and gameplay performance remain unverified. Full journey, storage, audio, PWA and hosting QA depend on later phases.
