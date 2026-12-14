# arcanefx-docs

Official VitePress documentation site and automated TypeScript-to-Lua API generator for **ArcaneFX (`arcanefx`)** by **TRIDENT • Derivative Gaming**.

## Local Development

Make sure **Node.js 22+** is installed, then install dependencies and launch the local VitePress server:

```bash
npm install
npm run docs:dev
```

Open the local URL printed in your terminal (usually `http://localhost:5173`).

## Updating ArcaneMP API Contracts

All Server and Client Lua API reference pages under `docs/api/` are generated automatically from TypeScript declarations in `contracts/`:

- `contracts/server.d.ts` — Server runtime bindings (`Events`, `Players`, `BasePlayer`, `World`, `Chat`, `CharacterManager`, `BeastManager`, `Zones`, `Arenas`, `Camps`, `Brewing`, `Audio`, `Color`, `Quaternion`, `StateBag`)
- `contracts/client.d.ts` — Client runtime bindings (`Events`, `LocalPlayer`, `Camera`, `Input`, `WebView`, `Spells`, `Character`, `Audio`, `World`, `Color`, `Quaternion`, `StateBag`)

To regenerate the Markdown pages and `docs/.vitepress/generated-sidebar.json` after editing a contract file:

```bash
npm run docs:gen-api
```

Running `npm run docs:build` executes `docs:gen-api` automatically before compiling the static VitePress bundle.

## Deploying to GitHub Pages

This repository includes `.github/workflows/deploy.yml`.

1. Push this project to a GitHub repository with a `main` branch.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. **Base Path (`docs/.vitepress/config.mts`):** `base: '/arcanefx-docs/'` is pre-configured for GitHub Pages project sites (`https://<user>.github.io/arcanefx-docs/`). If you rename your GitHub repository or use a custom domain, edit the `base` field in `docs/.vitepress/config.mts` (for example, `base: '/my-custom-repo/'` or `base: '/'`).
5. Every push to `main` will automatically run `npm run docs:build` and publish `docs/.vitepress/dist`.
