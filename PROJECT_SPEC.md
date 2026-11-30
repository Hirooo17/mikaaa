# PROJECT SPECIFICATION: The Voyage of Us

Interactive sailing-journey website · combined engineering and creative master brief

> This file is the canonical project specification. Read the entire file, including the expanded requirements and phase boundaries, before implementation. The user-provided sailing design is the baseline; later sections elaborate it. Privacy, accessibility and phase-stop rules take precedence over cosmetic requirements.

## 0. How we work
You are my senior front-end engineer and creative technologist. I'm building a private gift website for my girlfriend, [HER_NAME]. We met at the end of September 2025 ([MEET_DATE]) and we're still together in December 2026. That is 16 calendar-month chapters inclusive, not necessarily 16 elapsed months. Each month is one "pitstop" (an island). December 2026 is the intended gift-release chapter; keep future or unprovided memories as placeholders. MEET_DATE and START_DATE may differ; never assume either exact date.

Rules of engagement:
- Work in the phases in Section 12. Finish exactly one authorized phase, run typecheck, lint, tests and build, summarize what you did, update docs/PROGRESS.md, then STOP and wait for my "go". Do not interpret a request to fix a bug as permission to start the next phase.
- Before coding, ask me at most 5 clarifying questions (only things that block Phases 0-1). For everything else, make a sensible assumption and mark it `TODO(hero)`.
- All personal content (names, dates, captions, letters, photos, audio) lives in typed data files and an asset manifest; /public/media is for placeholders or intentionally public assets only. Private production content requires protected delivery (see Section 16). Never hardcode personal content in components. Use clearly labeled placeholders until I replace them.
- Never invent facts about our relationship. If a memory is needed, leave a placeholder.
- Strict TypeScript, no `any`, small focused components, no dead code, readable change summaries per phase. Do not commit, push, deploy, or overwrite existing work without my explicit authorization. Inspect the repository and existing instructions first.

## 1. Vision
A living, hand-painted-feeling ocean that she sails freely, like a cozy exploration game rather than a slideshow. She should be able to wander happily for 30+ minutes: discovering, collecting, playing, laughing, getting a little emotional, and reaching a finale. Emotional arc: curious, nostalgic, playful, deeply moved, hopeful.

## 2. Tech stack (fixed unless you give me a strong reason)
- Vite + React (latest stable) + TypeScript (strict)
- Tailwind CSS v4 (CSS-first config, design tokens via @theme, per-island palettes via CSS variables)
- PixiJS v8 for the sea world (ship, ocean, fog, parallax, particles), React for all UI overlays
- Motion (motion.dev) for UI animation and transitions
- Zustand with persist middleware for game and progress state
- Howler.js for audio
- vite-plugin-pwa (installable, offline-capable)
- Vitest for logic tests. Optional Playwright smoke test
- Firebase (Firestore) ONLY for the optional "Send a Bottle Back" feature (Section 5-I), behind an adapter with a localStorage fallback. Real private access control is a separate hosting/backend decision, not an implicit Firebase requirement.
- Use stable versions compatible with the specified major versions and verify current official documentation before using APIs. Record exact installed versions and keep the lockfile. If browsing or documentation is unavailable, disclose that and inspect installed types instead. Do not silently change the stack.
- Art: original procedural and SVG scenery/illustrations for the initial build. Make them visually intentional, not gray boxes. Keep an asset manifest so I can swap in real illustrations later. Never fetch or embed random stock art, copyrighted game assets, or unlicensed music.

## 3. The world and navigation
- One big sea map (about 6-8 screens wide) with an archipelago. The 16 islands sit loosely in chronological order along a faint glowing "Memory Current", but all 16 monthly islands are accessible in any order. Only clearly labeled optional bonus discoveries and future capsules may have unlock requirements.
- Fog of discovery: unexplored areas are hazy and clear up as she sails nearby. Lighthouses glow on the horizon as hints.
- Ship: smooth momentum physics (acceleration, turning inertia), wake trail, bobbing, sails that react to speed. The ship has a name: [SHIP_NAME].
- Controls:
  - Desktop: WASD/arrows, click-to-sail, scroll to zoom, Space to dock, M for map, J for journal, Esc for menu.
  - Mobile (primary target): virtual joystick plus tap-to-sail, big touch targets, haptics via navigator.vibrate where supported.
- HUD: compass, minimap, live "Days at sea together" counter from START_DATE, current month label, collectible counter, journal button, settings.
- Fast travel: Journal -> "Set sail" autopilot to any discovered island, and a bottom Timeline Scrubber (Sep 2025 -> Dec 2026) to jump along the months. Provide direct travel to every monthly island from the accessible destination directory, even if undiscovered; arrival clears its immediate fog.
- Day/night cycle (about an 8-minute loop) and weather (clear, drizzle, mist, gentle storm, fireflies, aurora). Each island declares its own mood and the sea blends between moods as she sails.
- Docking: near an island, show "Drop anchor", then a cinematic transition (zoom and wipe) into the Shore Scene.

## 4. Pitstop (island) experience
Each island opens a Shore Scene: a drag-scrollable illustrated panorama with 3-5 parallax layers, ambient particles and 5-7 hotspots.

Hotspot types:
1. Lighthouse: the monthly love letter (typewriter effect, optional voice note)
2. Polaroid Wall: 6-12 photos on a tactile pinboard, with lightbox, swipe and captions
3. Captain's Log: short story of the month
4. Message Bottles: 3-5 hidden short notes on the shore
5. Jukebox: song of the month (title, artist and legitimate link or opt-in embed only, never reproduce lyrics; user-provided licensed local audio is optional)
6. Mini-game (one per island, see 5-F)
7. Memory Quiz: "Do you remember...?" with 2-3 questions
8. Stat Chest: 3 fun numbers about that month
9. Secret Spot: hard to find, rewards a constellation star

Every island needs its own palette, biome, ambient sound and landmark silhouette. Choose them from MOOD, not the calendar season, so don't default to snow or autumn leaves.

Islands (names and moods are placeholders, I'll rename them to match real memories, so renaming must be a one-line data change):
1. Sep 2025: Harbor of First Hello (golden dawn, nervous-excited)
2. Oct 2025: Lantern Cove (cozy dusk)
3. Nov 2025: Misty Reef
4. Dec 2025: Twinkle Haven (first Christmas, string lights)
5. Jan 2026: Fireworks Atoll
6. Feb 2026: Coral of Hearts
7. Mar 2026: Blossom Bluff
8. Apr 2026: Raindrop Lagoon
9. May 2026: Sunflower Shoals
10. Jun 2026: Sandbar Summer
11. Jul 2026: Mangrove Hideaway
12. Aug 2026: Stargazer Rock
13. Sep 2026: Anniversary Isle (1-year milestone, the biggest island)
14. Oct 2026: Harvest Moon Bay
15. Nov 2026: Cozy Cabin Cay
16. Dec 2026: Present-Day Port ("still sailing", where we are now)
Bonus: The Horizon (our future, see 5-N)

## 5. Extra features (this is what makes it massive)
A. Optional decorative passcode gate and intro cinematic: "Captain's Welcome" with her name, passcode = [PASSCODE] (non-secret ceremonial value only; see Section 16). Audio starts after the first intentional interaction.
B. Captain's Journal: visited islands, passport stamps per island, collectibles, achievements, relationship stats.
C. Floating Message Bottles: about 25 scattered in open sea, each a short note, all collectible.
D. "Open When..." sealed bottles: miss me / can't sleep / bad day / feeling happy / need a laugh. Optional date-locked countdowns are cosmetic unless server-enforced (see Section 16).
E. Sea creatures and easter eggs: whale, dolphins, sea turtle, seagulls carrying notes, tappable moon, shooting-star wishes, a ghost ship with a secret tied to an inside joke.
F. Mini-games (reuse across islands with different content): Memory Match (our photos), Jigsaw (hero photo), Fishing for Compliments, Lantern Wishes, Treasure Dig (X marks the spot), Star Connect, "How well do you know us" quiz.
G. Constellation of Us: each island hides one star. Collected stars appear in the night sky and connect into a custom shape ([SHAPE: heart / our initials]). The accessible journal provides hints and direct discovery alternatives so no star requires pixel hunting.
H. Captain's Cabin: ship interior accessible anytime, with a desk of keepsakes (ticket stubs, playlist, polaroids, inside jokes). Earned cosmetics: sail colors, flags, ship trails (hearts, sparkles).
I. Send a Bottle Back: she writes a message, previews it, and explicitly sends it to me only if a securely configured remote adapter is available (Firestore with appropriate authentication and restrictive rules). Otherwise save a local draft and offer explicit export; label it "Saved on this device — not sent". Never falsely report delivery. No public read/write database rules.
J. Postcards: per-island button that generates a PNG postcard (photo, month stamp, short line) she can save.
K. Live counters: days and hours together, next monthiversary countdown.
L. Achievements: First Mate, Cartographer (all fog cleared), Bottle Collector, Night Owl, Lighthouse Keeper, and more. Suggest 12+.
M. Settings: music/sfx sliders, reduced motion, graphics quality, text size, resume voyage (autosave).
N. Finale: become available after visiting any 8 monthly islands OR selecting "Ready for the finale" in the journal at any time after the intro. The complete 16-star constellation unlocks a deluxe visual sequence, not access to the core final letter. Then "Next Voyage", an interactive illustrated map of future destinations she can pin ("Choose our next adventure"), then credits "Made with love by [MY_NAME]". The finale remains replayable and returns her to free exploration.
O. Secret ending: after all 25 bottles are found, unlock a hidden voice or video message from me.

## 6. Playtime budget
Suggested main route: 30–35 minutes; a full tour of all 16 islands and the expanded optional destinations can support 60+ minutes once real content is supplied. These are design targets, not measured playtimes.
- Welcome and tutorial: 2 min.
- Sailing between a suggested 8 islands: 5 min.
- Eight island highlights at about 2 min each: 16 min.
- Selected optional activities or destinations: 4–8 min.
- Finale: 3 min.
The other 8 islands, 25 sea bottles, special destinations, arcade and collections extend the experience. Never force the route, artificially slow movement, or require repetitive clicks. Test representative sessions after personal content is added; report measured duration separately from estimates.

## 7. Content system (data-driven)
Create typed content files (for example src/content/months.ts, bottles.ts, openWhen.ts, quiz.ts, config.ts) plus /public/media/YYYY-MM/ for placeholder or explicitly public media. Use a configurable media adapter for private deployment.
Per-island fields: id, month, title, subtitle, dateRange, theme (palette, biome, weather, timeOfDay, ambientTrack), captainsLog, lighthouseLetter (+ optional voiceNote), photos (src, caption, alt), highlightMoment, bottles[], song (title, artist, url), miniGame (type + content), quiz[], stats[3], secretSpot, constellationStar.
Global config: HER_NAME, MY_NAME, SHIP_NAME, MEET_DATE, START_DATE, ANNIVERSARY_DATE (if supplied), gift release date, display timezone (default Asia/Manila), optional decorative PASSCODE, constellation shape. Do not put actual authentication secrets into this config. Unknown dates display an honest placeholder, not fake live stats. Compute anniversaries and monthiversaries with calendar arithmetic; label elapsed days/hours clearly.
Ship a README "Content Guide" explaining exactly what I must fill in and where. Placeholder content must be fake and visibly marked.

## 8. Art and UI direction
- Storybook, hand-painted feel, warm and cozy, soft gradients, paper-and-ink HUD
- Typography: a refined serif for titles, a handwriting font for letters, a clean sans for UI (self-host fonts)
- Everything tactile: hover, press and drag feedback, with sound on key interactions
- It must NOT look like a generic template. Make intentional, distinctive choices.

## 9. Audio
Audio manager on Howler: ambient sea bed (waves, wind), per-island music loops with crossfade, sfx, master/music/sfx sliders, mute toggle, lazy-loaded. Use original procedural audio or verified licensed placeholder tracks only; if unavailable, use silent fallbacks. Keep a CREDITS file for licenses. Add separate ambience volume control, crossfade and teardown on scene changes, and never autoplay before user interaction.

## 10. Performance, accessibility, robustness
- 60fps target on a mid-range Android phone, not a guarantee. Provide adaptive low/medium/high graphics presets and measure on actual devices when available. Mobile-first, portrait and landscape.
- Code-split per island, lazy-load assets, preload the nearest island, use WebP/AVIF with srcset, cap devicePixelRatio, pause the loop when the tab is hidden.
- prefers-reduced-motion: offer a non-animated navigation mode (a list/map menu to visit islands).
- Keyboard accessible, ARIA labels, live regions for narration, good contrast, error boundaries.
- Versioned autosave so progress survives compatible updates; validate and migrate saves, recover safely from corrupted storage, handle quota errors, and provide export/import and confirmed reset. No analytics or tracking. Store collected IDs rather than media blobs. PWA caches only the public shell and safe assets by default; see Section 16.

## 11. Folder structure
Propose and justify a structure with at least: src/world (Pixi engine, ship, fog, camera), src/islands (shore scenes, hotspots), src/games (mini-games), src/ui (HUD, journal, cabin, modals), src/audio, src/state, src/content, src/lib, public/media, docs/.

## 12. Build phases (stop after each)
- **Phase 0 — Foundation:** inspect repository, tooling, design tokens, typed content schema, 16 placeholder island records, asset manifest, basic navigation shell, tests, README and persistent progress checklist. Decide scene lifecycle and media/privacy boundaries. No full world implementation yet.
- **Phase 1 — Sailing core:** Pixi world, ship physics, desktop/mobile controls, camera, HUD, minimap, fog, day/night, weather, direct destination menu, accessible fallback, and profiling hooks. Build a complete playable navigation loop with placeholder island silhouettes.
- **Phase 2 — Vertical slice:** docking, shore scene engine, hotspot framework, reusable letter/photo/log interactions, core audio adapter, and ONE fully finished September 2025 island. Include a real star collection flow and save/resume. STOP for visual review before replicating the scene architecture.
- **Phase 3 — Monthly archipelago:** remaining 15 islands, unique scene layouts and landmark silhouettes, all hotspot types, themed environments, content validation, and missing-media states. Ensure every island is reachable in any order.
- **Phase 4 — Play and discovery:** seven core mini-game types, quiz, sea bottles, Open When letters, environmental encounters, secrets, accessible alternatives, and optional hints. Implement all visible game controls.
- **Phase 5A — Progression:** journal, achievements, passport stamps, constellation, Captain's Cabin, cosmetics, travel companion, and discovery hints.
- **Phase 5B — Special destinations:** implement the museum, garden, library, theater, music room, lighthouse and arcade hubs from Section 14. Reuse tested content/game systems while creating distinct layouts. Each destination must be genuinely usable before adding more.
- **Phase 6 — Emotional arc:** full audio management, optional decorative gate, cinematic introduction, grand finale, future map, time capsules, and secret ending. Include skip/replay and non-cinematic alternatives.
- **Phase 7 — Polish:** performance and accessibility passes, public-shell PWA, postcards, Send a Bottle Back adapter, local export/import, development-only preview tools, security checks and end-to-end QA. Real remote delivery is optional and disabled until configured.
- **Phase 8 — Handoff:** deployment guide, hosting authentication options, content guide, privacy checklist, asset replacement checklist, and final acceptance tests. Do not deploy without my explicit permission.

At each phase boundary, list files changed, tests actually run and results, working interactions, screenshots if tooling supports them, assumptions, known blockers, and the exact next phase. Update `docs/PROGRESS.md` with completed/incomplete acceptance criteria and commands. Never claim a feature was tested if it was not. If a phase is too large for one context window, stop at a stable internal checkpoint and document what remains; do not silently mark it complete.

## 13. Definition of done
- Zero type errors, lint clean, unit tests and production build pass; document smoke tests and any environments not tested.
- All sixteen monthly islands are reachable, every visible hotspot works, progress persists, all relevant scenes are keyboard/touch accessible, and finale/bonus unlock rules are tested.
- No fake interactions, dead buttons, lorem ipsum presented as real memories, missing-asset crashes, or unfinished features disguised as completed work.
- Smooth mobile experience with functional low-graphics mode and no layout breaks. Verify portrait/landscape and desktop, including WebGL unavailable/context-loss fallback.
- All personal content comes from typed data and media manifests, with clear draft/published states.
- README explains setup, content editing, testing, local save behavior and deployment; docs include privacy and asset licensing notes.
- A fresh visitor can start, sail, dock, open a letter, collect a star, play a game, reload and resume, reach the finale without collecting everything, and revisit an island afterward.
- Developer preview controls are not exposed in production. No real private data is shipped unless the deployment is appropriately protected.

## 14. Creative expansion — the world beyond the sixteen islands
These are optional destinations in the fictional ocean, not factual relationship events. All names, messages, photos, memories and future plans are editable. Reuse underlying content components, but design distinct spatial layouts and interactions. No additional destination is required for the main finale.

### 14.1 The Museum of Us
A walkable or pan-and-tap illustrated gallery with framed exhibits, Polaroids, a then-and-now slider, funny moments, tiny everyday memories, favorite adventures, and a memory wall. Each exhibit opens a readable caption and optional media. Include one secret room with discoverable clues. Offer a gallery-list alternative. Draft exhibits show developer placeholders only in preview mode.

### 14.2 Garden of a Hundred Reasons
A garden with capacity for 100 personal reasons, organized into paths such as little things, admiration, comfort, laughter, and gratitude. Plant interactions bloom with a soft animation and reveal a configurable message. Add a collection book, search/filter by category, and an optional reveal-all reading view. Do not generate 100 invented facts or require 100 clicks; incomplete reasons stay clearly marked in preview and hidden in the gift build. Include original decorative flower art and varied bloom patterns.

### 14.3 Library of Unsent Letters
A cozy library that also provides an alternative view of the existing Open When bottles. Letters include miss me, can't sleep, bad day, need a laugh, feeling proud, need motivation, overthinking, and just because. Implement tactile envelope opening, paper styling, optional voice notes, bookmarks, and rereading. Use the same content IDs as the bottle system so progress is not duplicated.

### 14.4 Theater of Memories
A small illustrated cinema with animated curtains, a configurable video library, photo montage player, optional voice-over, captions/transcripts, playback and fullscreen controls. No auto-playing personal video or audio. Missing media should display an intentional empty-state scene without broken controls. Avoid shipping massive videos in the initial bundle.

### 14.5 Music Island
A vinyl/cassette/jukebox-inspired scene using the shared audio manager and the monthly song catalog. Browse tracks by chapter, read why a song matters, and play authorized local audio or open a legitimate external link by choice. Never scrape music, copy lyrics, or claim offline playback of streaming services.

### 14.6 Lighthouse of Comfort
A peaceful, low-stimulation room with optional ocean/rain ambience, a warm lamp, encouraging letters and a gentle optional breathing animation. No scores, countdown pressure, required interaction, or medical claims. Make this immediately accessible after the introduction and easily revisitable.

### 14.7 Arcade of Love
A centralized replay hub for the seven games in Section 5-F. Add two extra mechanics only after the core games work: Catch My Heart (gentle catch game with keyboard/touch input) and Find the Hidden Letters (clue-based illustrated hidden-object scene). Each game has start/restart/exit controls, accessible instructions, forgiving difficulty, and a completion reward. No punishment or relationship judgment for wrong answers. Keep quizzes editable; no personal trivia is invented. Do not require reflex-based games for important letters or endings.

### 14.8 Time Capsule Vault and The Horizon
Create a symbolic future vault with an always-open current letter and optional future capsules. Date-locked UI is ceremonial unless protected on a server; never claim frontend locking protects unreleased text. The Horizon is an open illustrated dream world where she can pin future adventures, add or check off bucket-list items, and revisit them. Local changes are local only unless explicitly sent through a configured adapter. Dreams are not established plans. Make new monthly chapters addable through data without rewriting the core engine.

### 14.9 A travel companion and living sea
Add an original tiny star spirit, cat or other companion (configurable and optional) that reacts to arrivals, discoveries and return visits, provides hints on request, and can be muted/minimized. Expand environmental encounters with a passing whale, dolphins, a turtle, seagull note, lantern flotilla, aurora and occasional meteor shower. Keep at least 10–15 meaningful clue-based Easter eggs across the world, including the ghost ship and hidden museum room. No rare random encounter is required for completion. Make the companion dialogue editable and avoid excessive popups.

### 14.10 Captain's Cabin as a personal home
Build a small cozy ship interior with clickable desk keepsakes, journal, framed photo, playlist access, cosmetic wardrobe and a window reflecting current weather. Earn sail colors, flags, lantern styles and trails through optional discoveries; equipped cosmetics visibly change the sailing ship. Preview before equipping. Provide a few unlocked defaults and no grind-based paywall or currency.

## 15. Cinematic direction, world design and interaction quality
### Opening sequence
Begin with a dark starry ocean and a quiet interactive invitation. A floating envelope reveals the configurable introductory letter. The camera pulls back to reveal the ship and the title, **The Voyage of Us — Every memory is an island.** An explicit Begin Our Journey action starts sound and sailing, followed by a short playable tutorial. Returning visitors can resume immediately. Every cinematic has skip, reduced-motion and readable text alternatives. The sample title and opening copy are creative placeholders, not established quotes from the couple.

### Scene composition and environmental variety
- Original painterly/storybook-inspired 2D environments with layered skies, coastlines, vegetation, foreground objects, subtle ink textures and warm lighting. Use procedural/SVG artwork until custom assets are supplied. The game should not resemble a SaaS dashboard or a vertical landing page.
- Each monthly island needs a distinctive silhouette, composition, landmark, and signature interaction, not merely a recolored shared layout. Examples: a lantern bridge, coral garden, stargazing cliff, rain-lit cabin, mangrove path or festival pier. These are fictional scenery suggestions, not claims about our memories.
- Use Pixi for the live ocean and world-space effects; use React and Motion for readable overlays and accessible UI. Do not add a second game engine, Three.js or GSAP merely for novelty. Introduce new dependencies only with a recorded reason.
- Establish a world coordinate system independent of viewport size; clamp camera/zoom, provide docking proximity cues, avoid overlapping controls, support pointer cancellation and release input on blur. Pause steering when overlays or text inputs are focused. Keep game simulation independent from React render frequency and clean up ticker/listener/audio resources on teardown.
- Make scene transitions purposeful: sailing into harbor, cinematic docking zoom, opening wooden doors, paper unfolding, floating photographs, and lantern lighting. Avoid repetitive generic fade/slide animations. Never sacrifice readable content to an effect.

### Finale and post-game
The sea grows calm and the ship sails toward a golden horizon. Replay a selection of actually discovered published memories, display collected stars, reveal a final letter, and optionally play a user-provided montage. If memories are missing, use non-personal symbolic illustrations, not fake photographs or invented history. Completing all 16 stars enhances the constellation; finding the 25 sea bottles unlocks an optional private-message reveal (only if supplied and securely delivered where necessary). Include a gentle hint system and never lock the core finale behind a collection grind. End with Continue Exploring and Sail Into Our Tomorrow, plus a replay option. The Endless Ocean represents unwritten future chapters, not predictions.

## 16. Privacy, actual security and offline policy
- A client-side passcode is only a romantic entrance ritual. Do not describe it as authentication; any frontend code or public asset can be inspected. Do not use a real password, personal identifier, or secret in frontend config.
- `/public` assets and bundled content are public on an unprotected static deployment. For a genuinely private gift, require hosting-level authentication that protects all HTML, JavaScript and media routes, or a properly authenticated backend with authorized private media delivery. Document the chosen deployment and verify direct asset URLs are protected. If unavailable, deploy placeholders only; do not imply that an obscure link or robots.txt creates privacy.
- For genuine future-message secrecy, keep unreleased content off the client entirely until an authorized server-side release. Cosmetic countdowns are acceptable if labeled as such.
- Firestore is optional for explicit messages only. Use authentication, least-privilege security rules, validated writes, appropriate abuse controls, and clear local versus remote status. Do not enable anonymous unrestricted access or store service-account credentials in frontend code. If no backend is configured, keep the exportable local-only workflow.
- PWA offline support initially caches the app shell and explicitly public/placeholder assets only. Exclude private media, private API responses, auth pages and remote messages by default; verify service-worker caching behavior. Explain that browser storage and downloaded postcards can remain on shared devices. If private offline access is ever wanted, make that a separate explicit design decision.
- No analytics, tracking pixels, remote fonts, or automatic third-party media embeds. External music links open only on user action. Keep personal source media out of public repositories, logs and screenshots; provide suitable ignore rules and a predeployment privacy checklist. Do not add real data to version control without explicit consent.

## 17. Personalization workflow and development preview
Create a typed content registry with stable IDs, schema version, draft/published state, and an asset manifest including media ID, path, type, alt text/caption, optional transcript, dimensions and license/provenance where appropriate. Provide a validation command that reports duplicate IDs, invalid references, impossible dates, missing files, unknown game types, unresolved production placeholders and missing required final content. Do not silently replace real user content. Provide a gift-release checklist; release must not accidentally publish draft personal content.

Organize content modules by months, bottles (distinguish 25 sea bottles from shore notes), letters, reasons, quiz, soundtrack, future dreams, keepsakes, companion, cosmetics, achievements and finale. Offer example records labeled SAMPLE, and a per-month checklist for what I need to provide. Optional content may be omitted gracefully; required release content must be explicitly flagged. Keep date logic separate from fictional in-game time. Use Asia/Manila as a configurable display timezone; never use the eight-minute world cycle for actual relationship statistics.

Provide a development-only scene explorer (guard with the build's development flag, excluded from production) to jump to any island, inspect media, simulate progress, trigger weather, preview letters and finale, test capsule dates, list validation failures and reset test saves. Use a separate save namespace so testing cannot overwrite real voyage progress. Provide a clear content-editing guide and a one-command local start workflow.

## 18. Testing and implementation contracts
- Use strict typed state and discriminated unions for game/scene/content variants. Stable collectible IDs, idempotent reward actions, versioned persisted state, and migrations are mandatory. Never award a collectible twice after reload. Keep transient input/physics out of persistent state.
- Test pure ship math, input normalization, docking bounds, fog discovery, collectible deduplication, achievement rules, save migrations, date counters, unlock thresholds, and content validation. Verify late-month calendar edge cases and missing dates. Test actual implemented game mechanics, not just snapshots.
- Smoke-test a complete journey on desktop and mobile viewport: start or skip intro, steer, use accessible destination list, dock, interact, collect star, play/exit game, resume after reload, open finale early, replay finale, and return to sailing. Test all 16 destinations via the direct list and all optional scene routes. Test unavailable audio, missing images, WebGL context loss, offline shell, failed remote write, and denied storage. Add Playwright where practical; report what was not run.
- Accessibility: visible focus, appropriate modal focus trap and return, semantic buttons, keyboard navigation, readable fonts, scalable UI, reduced motion, alternatives for drag/joystick-only interactions, and no flashes or rapid effects. Canvas interactions must have equivalent DOM controls. Touch targets should be comfortably sized (aim for 44 CSS px). Do not hijack browser shortcuts or keyboard input inside fields.
- Performance: cap render resolution/particles, lazy-load one scene at a time, avoid per-frame React state writes, release textures and audio, pause hidden-tab simulation, profile actual frame times, and provide a static scene/destination fallback if graphics fail. Preload only near-term safe assets. Record observed measurements and device conditions rather than declaring 60fps without evidence.
- Maintain a single owner for navigation, input, audio and save state. Explicitly model transitions so double clicks cannot trigger conflicting scenes. Do not leave navigation trapped behind a game or cinematic.

## 19. Agent workflow and project continuity
Maintain `docs/PROGRESS.md` as a living ledger: current phase, accepted decisions, completed work, pending tasks, exact verification commands/results, unresolved bugs, dependencies and next action. Keep `docs/CONTENT_GUIDE.md`, `docs/QA.md`, `docs/PRIVACY.md` and `CREDITS.md` current as relevant. Use `TODO(hero)` for assumptions that need my later input. If existing repository instructions conflict with this brief, surface the conflict rather than silently overriding them.

Run the project's equivalent of `npm run typecheck`, `npm run lint`, `npm run test` and `npm run build` at phase completion. Configure appropriate non-watch scripts in Phase 0 if missing. Inspect actual output and resolve failures within the phase. Use the existing package manager if the repository already has one. Do not hide failures, delete tests to pass, or bypass TypeScript checks. Never deploy or expose the private project without my consent.

### Acceptance principle
Prioritize a complete, polished playable core over feature count. Optional enhancements must not break the current build. If a requirement cannot be completed in the current phase, log it explicitly. Do not silently downgrade or remove requested features. Avoid producing a giant unreviewable one-shot implementation; work incrementally, and stop for my review.

## START NOW
Read the entire brief and inspect the workspace and existing agent instructions. Confirm your understanding in 10 lines or fewer. Ask at most five truly blocking questions; if a question is nonblocking, use a documented `TODO(hero)` assumption instead. If a blocking answer is needed, wait for it. Otherwise begin Phase 0 immediately. Complete Phase 0 only, verify it, update the progress ledger, summarize the result and STOP until I say "go". Do not begin Phase 1 automatically.
