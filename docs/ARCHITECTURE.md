# Architecture

## Implemented foundation

The HTML entry loads a single strict-mode React root. The URL hash owns navigation. useSyncExternalStore subscribes to hashchange and unsubscribes on teardown. readRoute returns a discriminated atlas/index/chapter route and recovers unknown IDs to the atlas. Back, Forward and direct links use native history. Route changes move focus to the heading. Plain anchors expose the complete directory without WebGL. The chart's four markers are links into the same registry as the index. Opening notes awards no visits.

The CSS-first Tailwind theme defines paper, ink, brass and three local type families. Breakpoints move the field notes below the chart and retain touch-sized pins. Original SVG is a standalone public illustration. Browser UI runs without audio, canvas, external services or storage. The foundation uses static layout with immediate feedback and supports reduced motion by default.

| Directory | Ownership and boundary |
|---|---|
| src/content | Versioned registry, stable chapter/reward IDs, schema, config and safe media metadata. No personal source files. |
| src/lib | Pure route and validation functions. Calendar helpers for counters belong here when introduced. |
| src/ui | DOM shell, chart, directory and notes. Own focus and semantic alternatives. |
| public/media | Manifest-listed illustrations. Month folders may contain explicitly public art. |
| scripts, tests, docs | Filesystem validation, unit/browser coverage, decisions and handoff. |
| src/world (Phase 1) | Pixi Application, input adapter, camera, ship, fog and ticker. |
| src/islands (Phase 2) | Lazy shore scene definitions, hotspot adapters and panoramas keyed by stable chapter ID. |
| src/games (Phase 4) | Discriminated game definitions and small restartable sessions returning a reward event. |
| src/audio (Phase 2) | One Howler owner for unlocked audio, crossfade and disposal. |
| src/state (Phase 2) | Zustand persist, migrations and idempotent reward selectors. |

## Lifecycle contract for Phase 1 onward

A single navigation controller transitions idle → loading → active → leaving. Token each transition, cancel obsolete loads and dispose their resources even when async init finishes late. Mount one scene at a time. The world owns its Pixi v8 Application and asynchronously initializes it before attaching the canvas. Keep positions in world units and delta-based physics outside React. Emit low-frequency semantic events to DOM overlays. Lazy-load a chapter on approach and cap render resolution by quality setting.

On blur, pointer cancellation, modal focus or hidden document, clear steering. Pause the simulation on hidden tabs. On exit, cancel input subscriptions, timers, ticker callbacks and pending work, stop scene audio, detach canvas and destroy scene-owned display objects and textures. Shared assets have one owner and are released when the last consumer exits. Context loss selects the equivalent DOM destination directory. Test rapid navigation and React Strict Mode remounts before shipping the loop.

Persist versioned IDs and settings only. Validate and migrate on read, recover from denied storage or corrupt data, and deduplicate rewards before writing. Keep input, particle state and media out of saves. Distinguish sample/scene-explorer saves from real progress. A future private adapter resolves opaque IDs on demand after authorization. Public placeholder resolution is a static manifest lookup. No credential or signed private URL belongs in that manifest.

## API references checked at foundation

React mounts with createRoot. Vite builds the TypeScript entry and Tailwind v4 uses the Vite plugin plus CSS @theme. Vitest runs non-watch. [React](https://react.dev/reference/react-dom/client/createRoot) · [Vite](https://vite.dev/guide/) · [Tailwind](https://tailwindcss.com/docs/installation/using-vite) · [Vitest](https://vitest.dev/guide/)

Deferred integrations retain their specified owners. Recheck compatibility when installing each package. [PixiJS v8 Application](https://pixijs.com/8.x/guides/components/application) · [Motion for React](https://motion.dev/docs/react) · [Zustand persist](https://zustand.docs.pmnd.rs/reference/middlewares/persist) · [Howler](https://github.com/goldfire/howler.js) · [Vite PWA](https://vite-pwa-org.netlify.app/guide/)

## Phase 1 implementation

One in-memory Voyage owned by the React root survives route changes. Its world coordinates, shoal collisions, acceleration, heading, bounded camera, 96-unit discovery cells and automatic courses are independent of rendering. Each travel path uses the same berth and observation functions. Hash routes support sail and sail/<chapter-id> alongside the original atlas.

The dynamically imported sea renderer owns one PixiJS 8.23.0 Application, a private ticker, island textures and temporary drawing canvases. AbortSignal handles obsolete initialization, input listeners and destruction. ResizeObserver fits the viewport. Off-screen islands skip rendering and resolution is capped at 1.6 DPR. Hidden documents stop the ticker. Native dialogs pause simulation. React receives navigation and frame timing samples roughly five times per simulated second. Still navigation and graphics failure retain the same model and DOM travel controls.

World light follows the eight-minute fictional cycle while relationship day counts use civil calendar dates. The opening date, names and stats remain draft. Persistent progress belongs to Phase 2. API verification used the installed types and the [official PixiJS Application guide](https://pixijs.com/8.x/guides/components/application).
