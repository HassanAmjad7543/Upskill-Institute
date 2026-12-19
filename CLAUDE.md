# Upskill Star Institute: project notes

See AGENTS.md for Next.js 16 notes (read `node_modules/next/dist/docs/` before writing Next.js code).

## Conventions

- One folder per homepage section in `components/sections/`; each section is built on its own branch.
- All text and data live in `content/`; components never hard-code copy that may change.
- Colours, fonts and easings only through `styles/tokens.css` / Tailwind theme names.
- Brand: white page (`paper` #FFFFFF), ink text #141414, burgundy #5A0618 only for focus (section labels,
  italic accent words, buttons, illustrations), gold #E5B45B for fills. Never gold text on white. Ivory #FDF2E8 is for text on burgundy.
  Old Standard TT for headings, Inter for everything else, Caveat only for handwritten notes.
- Import GSAP and plugins from `@/lib/gsap`. Every animation respects `useMotionTier()`.
- Effects must clean up (Cache Components keeps hidden routes mounted).
- Public repository: no keys, tokens or `.env` files.
- Commits and PRs show only HassanAmjad7543: no co-author or generated-by lines.

## Commands

`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm test:e2e`.
