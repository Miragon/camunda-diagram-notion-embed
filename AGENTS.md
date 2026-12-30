# AGENTS.md

A static page that turns a Camunda share link into an address Notion can embed. `site/` is the published page, one class per file; `test/unit/` tests the URL classes, `test/browser/` the page in a real browser.

Read `CONTRIBUTING.md` before you change code: it holds the project layout and the rules.

- **Verify:** `npm run verify` (lint, format check, unit and browser tests; run `npm ci && npx playwright install chromium` once before).
- Only files in `site/` go online. The page itself has no build step and no runtime dependencies: keep it that way.
- Behaviour lives in classes that own their data. Oxlint refuses top-level functions, in tests and tools too.
- Tests never call the real Camunda site.
