# Manuel Delos Santos — Portfolio

A personal portfolio for Manuel David P. Delos Santos, electronics engineering student and the builder behind [SudoCold](https://github.com/SudoCold).

**[Visit the live portfolio ↗](https://manuel-delos-santos-portfolio.vercel.app/)**

Built with semantic HTML, CSS, vanilla JavaScript, and Vite. Includes a keyboard-accessible signal explorer and all four GitHub pinned repositories. Project illustrations are editorial representations, not app screenshots. Fonts are bundled locally; no analytics, tracking, or credentials are shipped.

## Development

Requires Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Content

- Biography and social links: `index.html`. The biography is based on the owner's supplied student status and existing GitHub introduction, with the owner's approval. Facebook could not be read automatically.
- GitHub pins: `data/projects.json`. Refresh with `npm run sync:github` using the signed-in GitHub CLI, then commit and deploy.
- Project illustrations and rendering: `src/projects.js`.
- Visual system: `src/style.css`.

Projects are rendered into HTML during the build, so they remain readable without JavaScript or a working GitHub API. Re-pin changes require a refresh and redeploy.

## Verification

```sh
npm test
```

The browser checks cover responsive layouts, actual repository links, keyboard operation of the signal explorer, reduced motion, JavaScript-disabled content, and axe accessibility checks.

## Deployment

The `main` branch is deployed to Vercel. `vercel.json` specifies the Vite build and response headers. Do not commit `.vercel/`, environment files, or credentials.

Design and implementation follow Modern Web Guidance and UI/UX Pro Max, adapted to a warm editorial engineering aesthetic with readable contrast, visible focus, logical CSS sizing, and motion preferences.
