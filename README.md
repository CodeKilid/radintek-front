# Radin Tek frontend

React, TypeScript, Vite, and Tailwind CSS. Includes Persian and English layouts.

## Project structure

```text
src/
├── app/
│   ├── i18n/
│   │   └── copy.ts
│   ├── layout/
│   │   └── MainLayout.tsx
│   ├── App.tsx
│   └── theme.ts
├── assets/
│   ├── fonts/
│   ├── projects/
│   └── ...images and artwork
├── components/
│   ├── ChatWidget.tsx
│   ├── Icon.tsx
│   ├── SectionIndex.tsx
│   ├── SiteFooter.tsx
│   └── SiteHeader.tsx
├── features/
│   ├── home/
│   │   ├── components/
│   │   │   ├── Hero.tsx
│   │   │   ├── HeroArtwork.tsx
│   │   │   ├── HeroRobot.tsx
│   │   │   ├── ProcessConversation.tsx
│   │   │   ├── ProcessIllustration.tsx
│   │   │   ├── ProcessTimeline.tsx
│   │   │   ├── ProcessWorkflow.tsx
│   │   │   ├── RobotRings.tsx
│   │   │   └── StudioStack.tsx
│   │   └── pages/
│   │       └── HomePage.tsx
│   ├── projects/
│   │   ├── components/
│   │   │   └── SelectedWorks.tsx
│   │   └── data/
│   │       └── projects.ts
│   ├── project-request/
│   │   ├── components/
│   │   │   └── ProjectConfigurator.tsx
│   │   └── data/
│   │       └── projectOptions.ts
│   ├── services/
│   │   ├── components/
│   │   │   ├── CapabilityArtwork.tsx
│   │   │   └── Services.tsx
│   │   └── data/
│   │       └── capabilities.ts
│   └── team/
│       ├── components/
│       │   ├── TeamPortrait.tsx
│       │   └── TeamSpotlight.tsx
│       └── data/
│           └── members.ts
├── index.css
└── main.tsx
```

`app/` owns application setup, shared translations, and the site layout.
`components/` contains shared UI; `features/` groups each existing feature's UI
and data. `HomePage` composes the landing page sections, and `MainLayout` handles
language switching, section navigation, and the shared dialog.

The team section lives in `features/team/`. Its sample names, translated
bios, roles, and portrait settings are in `features/team/data/members.ts`.
Replace those profiles with the real team before publishing. The current portraits
come from the supplied reference image; an individual photo only needs an
`image.src` (omit `position` and `size`).

`TeamSpotlight` renders the team section at `#team`: a faded portrait,
oversized member name, profile card, and selectable grayscale thumbnails.
Previous/next controls wrap through all members;
arrow keys, Home, and End also navigate while the section has focus. On smaller
screens, the thumbnails appear in a scrollable row below the profile. Transitions
respect reduced motion preferences.

The site currently has one page with section links, so it does not need a routing
library or additional route pages. Styling uses Tailwind classes in components;
`index.css` only loads Tailwind and its configuration.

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
