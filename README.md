# Daniel Santiago Acosta — Portfolio

DevOps & platform engineering portfolio. Static site built with **Astro**, deployed to **GitHub Pages** with GitHub Actions.

Live: https://danielsacosta.github.io/portfolio/

## Design

- Dark only. One accent (`#ff4d00`), hairline 12-column grid (4 on mobile).
- Type: Switzer (Fontshare, ITF Free Font License) + IBM Plex Mono for labels.
- Each project renders its architecture as a block diagram that assembles on scroll,
  with a packet travelling through the system. Experience is a Gantt chart.
- Motion respects `prefers-reduced-motion`; content is readable without JavaScript.

## Structure

```
src/
  data/        site.ts (profile + experience), projects.ts (projects + diagrams)
  components/  Header, Hero, Work, Diagram, Experience, Contact, SectionHead
  layouts/     Base.astro
  scripts/     motion.ts (reveal on scroll, diagram packets, copy email)
  styles/      global.css (tokens, grid, reveal)
```

To add a project, append it to `src/data/projects.ts`. Diagram nodes sit on an
8 × 5 grid (`col` 0/3/6, `row` 0–4) and edges are routed automatically.

## Develop

```bash
bun install
bun run dev        # http://localhost:4321/portfolio/
bun run test       # build + checks
```

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and
publishes `dist/` to GitHub Pages. One-time setup: **Settings → Pages → Source: GitHub Actions**.
