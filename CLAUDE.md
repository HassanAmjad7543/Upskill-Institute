# Upskill Star Institute: project notes

See AGENTS.md for Next.js 16 notes (read `node_modules/next/dist/docs/` before writing Next.js code).

## Conventions

- One folder per homepage section in `components/sections/`; each section is built on its own branch.
- All text and data live in `content/`; components never hard-code copy that may change.
- Colours, fonts and easings only through `styles/tokens.css` / Tailwind theme names.
- Brand: burgundy #5A0618, ivory #FDF2E8, gold #E5B45B. Never gold text on ivory.
  Old Standard TT for headings, Inter for everything else, Caveat only for handwritten notes.
- Import GSAP and plugins from `@/lib/gsap`. Every animation respects `useMotionTier()`.
- Effects must clean up (Cache Components keeps hidden routes mounted).
- Public repository: no keys, tokens or `.env` files.
- Commits and PRs show only HassanAmjad7543: no co-author or generated-by lines.

## Commands

`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm test:e2e`.
