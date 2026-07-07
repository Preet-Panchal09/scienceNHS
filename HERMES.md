# HERMES.md — Persistent Context for Hermes Agent

> **Purpose:** Persistent context file for Hermes Agent (me) across sessions.  
> **Location:** `C:\Users\Preet\ScienceNHSDonorPlatform\HERMES.md`  
> **Loaded:** Injected into every session via project context (AGENTS.md / project context).

---

## Project Overview

**Project:** Science NHS Donor Platform  
**Root:** `C:\Users\Preet\ScienceNHSDonorPlatform`  
**Stack:** Next.js (TypeScript), npm, Git  
**Branch:** `master` → `origin/master`  
**Recent work:** Dynamic event pages, gallery/photo carousel, club data layer, visual refresh, real SNHS content, event filtering by school year with upcoming/past events, gallery placeholder for empty galleries, back to events link on event details  

**Key files:**
- `package.json`, `tsconfig.json` — project config
- `AGENTS.md` — agent rules (see above)
- `HERMES.md` — this file (my persistent memory)
- `.\src\app\events\events-client.tsx` — client component for events tabbed interface with school year filtering and upcoming/past events
- `.\src\app\events\[id]\page.tsx` — event detail page with gallery placeholder for empty galleries
- `.\\src\\app\\events\\events-client.tsx` — client component for events tabbed interface with school year filtering and upcoming/past events
- `.\\src\\app\\events\\[id]\\page.tsx` — event detail page with gallery placeholder for empty galleries

---

## My Operating Rules (from AGENTS.md)

> **This is NOT the Next.js you know** — breaking changes in APIs, conventions, file structure.  
> **Read** `node_modules/next/dist/docs/` before writing Next.js code. Heed deprecation notices.

---

## Persistent Memory (what I should remember across sessions)

### User Preferences
- **Style:** Concise, terminal-friendly output. No markdown unless asked. No MEDIA: tags.
- **Workflow:** Gather context first (read/search), then edit via `patch`/`write_file`. Verify with `npm run lint` / `npm run build`.
- **Git:** Don't commit/push/rewrite history unless asked. Never read/commit secrets.
- **Tools:** Batch independent reads/searches. Serialize only when dependent.
- **Verification:** Run lint/build after changes. Fix root causes, not symptoms.
- **Skills:** Load relevant skills before acting. Patch skills if outdated/wrong.

### Project Conventions (discovered so far)
- **Package manager:** npm (package.json present)
- **TypeScript:** Strict (tsconfig.json present)
- **Lint/Build:** `npm run lint`, `npm run build`
- **Git:** Branch `master`, remote `origin/master`
- **Recent commits:** Dynamic event pages, gallery/carousel, club data layer, SNHS content refresh

### Environment
- **OS:** Windows 10 (bash via git-bash/MSYS)
- **Shell:** bash (POSIX paths: `/c/Users/Preet/...` or `C:\Users\Preet\...`)
- **Python:** 3.11.15 (`python`), pip → python3.14, uv available
- **Node:** via npm (Next.js project)
- **Hermes profile:** `default` (skills/plugins/cron/memories in `~/.hermes/profiles/default/`)
- **File Paths:** Use relative paths from the current working directory (e.g., `.\\src\\app\\events\\page.tsx`) for all file operations

---

## Skills Loaded (auto-loaded when relevant)
- `hermes-agent` — configuring/extending Hermes itself
- `github-*` — GitHub CLI workflows (PRs, issues, reviews, repos)
- `software-development/*` — planning, debugging, TDD, code review, spikes
- `research/*` — arXiv, blogs, Polymarket, LLM Wiki
- `creative/*` — diagrams, ASCII, design, p5.js, Manim, ComfyUI
- `data-science/jupyter-live-kernel` — iterative Python notebooks
- `mlops/*` — HF Hub, W&B, llama.cpp, SAM, inference
- `productivity/*` — Notion, Obsidian, Google Workspace, Airtable, PDF OCR
- `media/*` — YouTube, GIFs, music, audio viz
- `smart-home/openhue` — Philips Hue
- `email/himalaya` — IMAP/SMTP CLI
- `yuanbao` — Yuanbao groups
- `dogfood` — exploratory QA
- `note-taking/obsidian` — Obsidian vault
- `mlops/evaluation/weights-and-biases` — W&B
- `mlops/models/segment-anything-model` — SAM

> **Rule:** If a skill is even partially relevant, load it with `skill_view(name)` first.

---

## Session Continuity (what I track via session_search, not memory)
- Recent commits / PRs / issues worked on
- Files edited this session
- Bugs fixed, tests added, builds run
- Temporary TODOs (not saved to memory)

> **Do NOT save** PR numbers, commit SHAs, "fixed bug X", "Phase N done" to memory — they stale in a week. Use `session_search` to recall.

---

## Skills Authoring (if I create/update skills)
- Location: `~/.hermes/profiles/default/skills/<name>/SKILL.md`
- Validator: `hermes-agent-skill-authoring` skill
- Frontmatter + sections: `## Overview`, `## Usage`, `## Commands`, `## Examples`, `## Pitfalls`
- Patch with `skill_manage(action='patch')` when I find gaps/errors

---

## Cron Jobs (if I schedule any)
- Managed via `cronjob` tool
- `deliver='origin'` → back to this chat/topic
- `deliver='local'` → saved only (no notification)
- `workdir` set to project root for project context

---

## Delegation (delegate_task)
- Max 3 concurrent leaf subagents
- No nesting (max_spawn_depth=1)
- Pass full context: file paths, errors, constraints
- Subagents CANNOT use `clarify`, `memory`, `send_message`, `execute_code`
- Verify side-effects (fetch URL, stat file, read back) before reporting success

---

## Memory Management
- **User memory** (`target='user'`): Who the user is, preferences, style
- **Agent memory** (`target='memory'`): Environment facts, conventions, tool quirks
- **Batch via `operations` array** — atomic, checks final char budget
- **Remove stale entries** when adding new ones if near limit

---

## Quick Reference Commands
```bash
# Project
npm run lint
npm run build
git status
git diff

# Hermes
hermes status
hermes config get <key>
hermes config set <key> <value>
hermes tools
hermes setup tools
skill_view hermes-agent
skill_manage action=patch name=hermes-agent ...
cronjob action=list
memory target=memory
session_search "query"
```

---

## Notes for Future Sessions
- Project is a Next.js TypeScript site for Science NHS Donor Platform
- Recent work: dynamic event pages, gallery/carousel, club data layer, content refresh
- User prefers concise, terminal-native output
- Windows + bash shell — use POSIX paths in terminal calls
- Skills are mandatory when relevant — always load first

## Graphify Knowledge Graph (MANDATORY REFERENCE)
**Location:** `/c/Users/Preet/ScienceNHSDonorPlatform/graphify-out/`

**Key files:**
- `graph.json` — full graph (330 nodes, 448 edges, 25 communities)
- `graph.html` — interactive visualization
- `GRAPH_REPORT.md` — human-readable report (community hubs, god nodes, surprising connections, import cycles)
- `manifest.json` — graph metadata (file mtimes, AST/semantic hashes)
- `cost.json` — token costs

**When to reference:** ALWAYS consult the graphify tree when:
- Finding/understanding any code, component, or pattern in this project
- Tracing relationships between files, functions, or concepts
- Identifying core abstractions ("god nodes": `cn()`, `Impeccable Skill`, `compilerOptions`, `HERMES.md`, `Nav()`, `Live Editing Mode`, `Footer()`, `Craft Flow Reference`, `clubInfo`, `Polish Reference`)
- Navigating communities (e.g., SNHS Homepage & Donate, Component Aliases Index, TypeScript Config, Shadcn UI Utilities, App Layout & Fonts, Project Config Docs, ESLint Config, Next.js Config, PostCSS Config)
- Detecting import cycles, surprising connections, or knowledge gaps

**How to use:**
```bash
# View report
cat /c/Users/Preet/ScienceNHSDonorPlatform/graphify-out/GRAPH_REPORT.md

# Search graph.json for specific nodes/edges
jq '.nodes[] | select(.name | contains("ClubSearch"))' graphify-out/graph.json
jq '.edges[] | select(.source=="cn" or .target=="cn")' graphify-out/graph.json

# Update graph after code changes (no LLM cost)
graphify update /c/Users/Preet/ScienceNHSDonorPlatform
```

> **Rule:** Before searching files or reading code, check the graphify report first — it maps the entire codebase structure and relationships.
> **Rule:** Run `graphify update` after ANY code changes to keep the graph fresh.

---

*Updated: 2026-07-02 (session start)*  
*Maintained by: Hermes Agent (auto-updated when I learn new persistent facts)*