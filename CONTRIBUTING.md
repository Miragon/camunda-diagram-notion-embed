# Contributing

Thanks for your interest in improving **camunda-diagram-notion-embed**! This is a small static app, so getting from clone to a merged PR is quick.

## External contributions

We're currently not accepting pull requests from outside the team. We don't have the resources to fully review and validate external contributions, so we can't guarantee that a merged change keeps the project free of bugs, free of security vulnerabilities or malicious code, and consistent with requirements that make sense for it. Pull requests opened by external contributors will be closed.

If you've found a bug or have an idea, please [open an issue](https://github.com/Miragon/camunda-diagram-notion-embed/issues/new) instead. We read every one, and it's the best way to get something onto our radar.

## Project layout

`site/` holds the page, and nothing else in this repository goes online.

- `site/index.html` — the page markup.
- `site/styles.css` — the page design.
- `site/main.js` — the entry point, starts `EmbedPage`.
- `site/embed-page.js` — `EmbedPage`: shows the embed when the page has a `?u=` parameter, the form otherwise.
- `site/share-url.js` — `ShareUrl`: validates a Camunda share URL and turns it into the embed URL.
- `site/notion-embed-link.js` — `NotionEmbedLink`: builds the `?u=` link for Notion and reads it back.
- `site/camunda-url.js` — `CamundaUrl`: accepts only links on the Camunda hosts it lists, and knows which are share or embed links.
- `site/https-url.js` — `HttpsUrl`: accepts only `https://` URLs.
- `site/invalid-url-error.js` — `InvalidUrlError`: a refused address, with the message for the user.
- `site/share-form.js` — `ShareForm`: input, **Generate**, **Copy** and error messages.
- `site/embed-view.js` — `EmbedView`: renders the embed in a full-screen iframe.
- `site/images/` — assets.
- `test/unit/` — tests of the URL classes, one file per class.
- `test/browser/` — Playwright tests of the page. They answer every request themselves and never call Camunda.
- `tools/oxlint/` — our own lint rule: behaviour lives in classes, not in top-level functions.

The page has no build step, no framework, and no runtime dependencies. The npm packages are only for the checks.

## How it works

- The page takes a Camunda Web Modeler **share** URL and rewrites its `share` path segment to `embed` to get Camunda's embeddable view.
- It wraps that as `…/?u=<encoded-embed-url>`, the URL users paste into Notion.
- Opened with `?u=`, the page renders the embed URL in a full-screen `<iframe>`, which is what Notion's embed block loads. Only embed links on the hosts in `CamundaUrl.HOSTS` are rendered; the same check applies when a link is created.
- As a second layer, `netlify.toml` sends a Content-Security-Policy whose `frame-src` lists the same hosts. Change both lists together; a test compares them.

## Local setup

```bash
git clone https://github.com/Miragon/camunda-diagram-notion-embed.git
cd camunda-diagram-notion-embed
python3 -m http.server 8000 --directory site   # then open http://localhost:8000
```

Any static file server works. Opening `index.html` straight from disk does not, because browsers block ES modules on `file://`.

## Testing your change

You need the Node version from `.nvmrc`. Install once, then run all checks CI runs:

```bash
npm ci
npx playwright install chromium
npm run verify
```

`npm run format` fixes the format check. The tests do not use Camunda or Notion, so also verify manually when you change how links are created or opened:

1. Open the local page.
2. Paste a real Camunda Web Modeler **share** URL and click **Generate**.
3. Copy the generated URL and confirm it loads the diagram in a full-screen iframe.
4. Paste it into a Notion `/embed` block and confirm the diagram renders. Notion cannot reach your local page, so use the deploy preview of the pull request.

## Commit convention

Please use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add support for <x>
fix: correct share-to-embed URL rewrite
docs: clarify how-to-use steps
```

## Pull request process

1. Create a branch (`feat/short-description` or `fix/short-description`).
2. Make your change and test it as above.
3. Open a pull request against `main`, filling in the PR template and linking any related issue.
4. A maintainer will review — feel free to ask questions in the PR or a related issue.

## Deployment

The site is hosted on Netlify. There is no build step: Netlify serves the `site/` folder as
configured in `netlify.toml`. To self-host, serve the `site/` folder from any static host and send the same `Content-Security-Policy` header. Once the repo is connected in Netlify, every push to `main` deploys
automatically, and each pull request gets its own preview URL.

## Code of Conduct

All participation is governed by our [Code of Conduct](CODE_OF_CONDUCT.md).
