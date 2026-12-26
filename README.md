# Radin Tek frontend

React, TypeScript, Vite, and Tailwind CSS. Includes Persian and English layouts.

## Local development

Use Node.js 22 (22.18.0 or newer) and Yarn Classic 1.22.22.

```bash
yarn install --frozen-lockfile
yarn dev
```

```bash
yarn lint
yarn build
yarn preview
```

The production build is written to `dist/`.

## Deploy to Vercel

Import this repository into Vercel and use the repository root as the **Root Directory**.
The committed configuration supplies these settings:

| Setting | Value |
| --- | --- |
| Framework | Vite |
| Node.js | 22.x, from `package.json` |
| Install command | `yarn install --frozen-lockfile` |
| Build command | `yarn build` |
| Output directory | `dist` |

No environment variables are currently required. Keep `yarn.lock` committed.

`vercel.json` includes a single-page application fallback to `index.html`, following
[Vercel's Vite guidance](https://vercel.com/docs/frameworks/frontend/vite#using-vite-to-make-spas).
Vite's fingerprinted files under `/assets/` receive immutable browser caching.
Local Vercel project metadata in `.vercel/` is excluded from Git.

To deploy through an installed Vercel CLI, run `vercel` from the repository root
for a preview, or `vercel --prod` for production.
