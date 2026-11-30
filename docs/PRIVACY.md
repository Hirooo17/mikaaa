# Privacy and delivery

Treat every byte in src, public and dist as inspectable by a visitor if hosted. Keep personal originals and secrets outside the workspace, public manifest, logs, screenshots and repository. Ignore rules protect common accidental additions only. The current sample build enumerates public files and rejects extras and missing manifest files. Content validation checks structured fields; a human must review all public text and artwork.

## Before authorizing a release

- Choose hosting authentication for HTML, JavaScript and media routes, or fetch private content through an authenticated, authorized adapter. Test direct URLs with a signed-out browser.
- Keep future capsules and unreleased secrets off the client until server-side release. Romantic gate and countdown controls have ceremonial meaning only.
- Inspect built files and network requests. Self-host fonts and start third-party embeds only by choice. Keep analytics disabled.
- Introduce PWA caching in Phase 7 with an explicit public allowlist. Inspect cache storage after authentication, logout, offline visits and failed media loads. Exclude private/auth/API responses and messages.
- Require authenticated least-privilege Firestore writes, validation and abuse controls before enabling remote delivery. Otherwise retain a local exportable draft and clearly label its status.
- Explain device-local saves, draft exports and downloaded postcards on shared devices. Confirm reset and test denied/quota storage.
- Verify asset permissions and deployment audience. Owner approval is required before commit, push or deployment.
