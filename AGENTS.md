## Next.js Rule (Custom Build)

This is a patched Next.js — APIs and conventions may differ from standard.

- **Read** `node_modules/next/dist/docs/` when touching: routing, metadata, server components/actions, middleware, caching, config, or image optimization.
- **Skip** the docs for: CSS, Tailwind, JSX layout, component styling, lightboxes, animations, pure React changes.

For any file read request, read the entire file unless it is explicitly known to be >500 lines.