@AGENTS.md

# Codebase Knowledge Graph

A graphify knowledge graph of this repo lives in `graphify-out/`. Use it instead of reading every file.

| File | Purpose |
|---|---|
| `graphify-out/graph.json` | Full graph (2,353 nodes · 5,442 edges · 98 communities) |
| `graphify-out/GRAPH_REPORT.md` | God nodes, surprising connections, community index |
| `graphify-out/graph.html` | Interactive visual — open in any browser |

## Key communities for this project

| Community | What lives there |
|---|---|
| SNHS Homepage & Donate | `src/app/page.tsx`, `donate-form.tsx` — hero, stats, event feature, fundraising card |
| SNHS Club Page | `src/app/clubs/snhs/page.tsx` — club detail, achievements, gallery |
| Lab Night & Volunteer Form | `src/app/events/lab-night/page.tsx`, `volunteer-form.tsx` |
| About Page | `src/app/about/page.tsx` — leadership, mission, volunteer roles |
| App Layout & Fonts | `src/app/layout.tsx` — Geist Sans/Mono, Instrument Serif |
| Shadcn UI Utilities | `src/lib/utils.ts` (`cn()`), `src/components/ui/` — button, card, input, progress |
| Club Search Component | `src/components/club-search.tsx` |
| Package Dependencies | `package.json` — Next.js, Tailwind, Shadcn, Vercel Speed Insights |
| Project Config Docs | `CLAUDE.md`, `AGENTS.md`, `README.md` |
| TypeScript Config | `tsconfig.json` |
| Next.js Config | `next.config.ts` |
| PostCSS Config | `postcss.config.mjs` |
| ESLint Config | `eslint.config.mjs` |

## God nodes (most connected)

- `cn()` (31 edges) — Tailwind class merger, used everywhere
- `_()`  (55 edges) — UMD screenshot utility in `.claude/skills/impeccable/`

## Query the graph

```
/graphify query "how does the donate form work"
/graphify query "what components does the homepage use"
/graphify path "DonateForm" "Progress"
```

> Run `/graphify --update` after adding or changing files to keep the graph current.
