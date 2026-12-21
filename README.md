# Neil Warraich | Personal Website

Personal portfolio built with React 19 and TypeScript (Create React App), hosted on GitHub Pages at https://neilw26.github.io.

## Where to edit content

| What | File |
| --- | --- |
| Name, title, summary, skills, experience, education | `src/data/profile.ts` |
| Projects (cards, images, dates, tags, links) | `src/data/projects.ts` |
| Project screenshots and other static files | `public/` |
| Colors, spacing, layout | `src/styles/global.css` |
| Page title, description, social tags | `public/index.html` |

Most updates (a new job, a new skill, a new project) only need a change to the two files in `src/data/`.

To add a project, put a screenshot in `public/` and add an entry to the top of the array in `src/data/projects.ts`:

```ts
{
  title: "Project name",
  image: "/my-screenshot.png",
  date: "Month Year - Month Year",
  description: "One or two sentences on what it does.",
  tags: ["Tech", "Tech"],
  link: "https://github.com/neilw26/repo", // optional
}
```

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm start
```

The dev server opens at http://localhost:3000 and reloads on save.

## Check before deploying

```bash
npx tsc --noEmit   # type check
npm run build      # production build into build/
```

## Deploy to GitHub Pages

The site is published with the `gh-pages` package. `npm run deploy` builds the app and pushes the contents of `build/` to the `gh-pages` branch of this repository.

1. Commit and push your source changes to `main`:

   ```bash
   git add .
   git commit -m "Update site"
   git push origin main
   ```

2. Deploy:

   ```bash
   npm run deploy
   ```

3. Wait one to two minutes, then hard refresh https://neilw26.github.io (Ctrl+Shift+R).

### One-time GitHub setup

In the repository on GitHub, open **Settings > Pages** and set:

- **Source:** Deploy from a branch
- **Branch:** `gh-pages` and `/ (root)`

### Troubleshooting

- **Old content still showing:** hard refresh, or open the site in a private window. Pages caches aggressively for a minute or two.
- **Blank page or missing images:** confirm `"homepage": "https://neilw26.github.io"` is still set in `package.json` and that image paths in `projects.ts` start with `/`.
- **`gh-pages` authentication or "branch already exists" errors:** run `npx gh-pages-clean` (or delete `node_modules/.cache/gh-pages`) and deploy again. Make sure you are signed in to Git with an account that can push to the repository.
- **Build fails on CI-style warnings:** run `npm run build` locally and fix the TypeScript or ESLint message it prints.

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Dev server with live reload |
| `npm run build` | Production build into `build/` |
| `npm test` | Test runner |
| `npm run deploy` | Builds, then publishes `build/` to the `gh-pages` branch |
