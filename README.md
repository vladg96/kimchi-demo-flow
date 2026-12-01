# Kimchi Demo Flow

Internal, static enablement hub for Sales Engineers and Account Executives.

## Documents

- `index.html`: landing page for the three tools
- `se-onboarding-v1.html`: study plan, practice checkpoints and local readiness tracking
- `demo-flow-v1.html`: interactive nine-station software-factory talk track
- `se-certification-v1.html`: knowledge evaluation, evidence notes and capstone record

The documents use embedded Kimchi logos. Progress and candidate details stay in the current browser's localStorage. There is no application server and no centralized result collection.

## Run locally

```sh
python3 -m http.server --directory site 8080
```

Open `http://localhost:8080`.

## Verify

```sh
node --check scripts/check-site.mjs
node scripts/check-site.mjs
```

The smoke check verifies required documents, embedded logos, inline JavaScript syntax and every local HTML/Markdown reference.

## Publish with GitHub Pages

The custom workflow is `.github/workflows/pages.yml`. It runs the same smoke check, packages `site/` and deploys it with GitHub's supported Pages actions.

1. Put this repository in an organization that supports private GitHub Pages if the material must remain internal.
2. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. Set the site's **visibility to private** and verify that access is restricted to the intended organization members.
4. Do not deploy publicly while this material is intended to remain internal.
5. Push `main` or run the workflow manually.

## Assessment limits

This is a practice workbook, not a secure exam service. Evaluation answers are visible in client-side source. Results and assessor inputs are stored only in the current browser. Official certification still requires downloaded evidence and assessor sign-off outside this static site.
