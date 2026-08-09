## Next.js Rule (Custom Build)

This is a patched Next.js — APIs and conventions may differ from standard.

- **Read** `node_modules/next/dist/docs/` when touching: routing, metadata, server components/actions, middleware, caching, config, or image optimization.
- **Skip** the docs for: CSS, Tailwind, JSX layout, component styling, lightboxes, animations, pure React changes.

For any file read request, read the entire file unless it is explicitly known to be >500 lines.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
