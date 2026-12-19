# Upskill Star Institute

Website for Upskill Star Institute, a hands-on culinary training institute in International City, Dubai.

## Stack

Next.js 16 · TypeScript · Tailwind CSS 4 · GSAP (ScrollTrigger, SplitText, DrawSVG) · Lenis · Vitest · Playwright.
See [docs/decisions/0001-tech-stack.md](docs/decisions/0001-tech-stack.md).

## Getting started

Requires Node.js 22.22 or later and pnpm.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

## Scripts

| Command                     | What it does                                          |
| --------------------------- | ----------------------------------------------------- |
| `pnpm dev`                  | Development server                                    |
| `pnpm build` / `pnpm start` | Production build and server                           |
| `pnpm lint`                 | ESLint                                                |
| `pnpm typecheck`            | TypeScript (tsc 7)                                    |
| `pnpm test`                 | Unit tests (Vitest)                                   |
| `pnpm test:e2e`             | End-to-end tests (Playwright; run `pnpm build` first) |
| `pnpm format`               | Prettier                                              |

## Structure

```
app/                       routes: homepage, gallery, 404, robots, sitemap
components/layout/         header, menu, footer
components/sections/       one folder per homepage section
components/motion/         smooth scroll, motion tiers, letter reveal
components/illustrations/  hand-drawn SVG characters and icons
components/ui/             shared building blocks
content/                   all site text and data (placeholders in [brackets])
lib/                       gsap setup, motion tiers, helpers
hooks/                     React hooks
styles/tokens.css          colours, fonts, easing: change the theme here
tests/                     unit and e2e tests
docs/                      decisions and project state
```

## Motion

Every device gets the full motion: smooth scroll, WebGL, Lottie and all animations. The only exception is
**none**, for visitors who turned on "reduce motion" in their system settings: content shows, nothing moves.
See `docs/decisions/0002-full-motion-on-every-device.md`.

## Environment

Only `NEXT_PUBLIC_SITE_URL` (see `.env.example`). If it is unset on Vercel, the production domain Vercel
provides (`VERCEL_PROJECT_PRODUCTION_URL`) is used for the sitemap, robots and link-preview image. This
repository is public: never commit keys or tokens.
