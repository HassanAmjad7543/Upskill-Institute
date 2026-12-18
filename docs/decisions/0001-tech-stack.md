# 0001: Tech stack

- Status: accepted
- Date: 2026-12-17

## Context

The homepage was designed and approved section by section on a design canvas. It now becomes a real website.
It must feel like the canvas (Apple-style letter reveals, smooth scroll, hand-drawn SVG characters, pop
animations) and still run well on low-end laptops and phones.

## Decision

- Next.js 16 (App Router, Cache Components) with TypeScript. `tsc` runs TypeScript 7; ESLint gets the
  TypeScript 6 API through the `typescript` alias, as the Next.js 16 docs describe.
- Tailwind CSS 4, with all colours, fonts and easings as CSS variables in `styles/tokens.css`, so the theme
  can change later from one file.
- GSAP (ScrollTrigger, SplitText, DrawSVG) for animation, registered once in `lib/gsap.ts`.
- Lenis for smooth scroll, driven by the GSAP ticker.
- Hand-drawn illustrations are plain React SVG components (no illustration library).
- lottie-web (light build) only for the How it works icons, and Three.js only for the gallery tunnel;
  both load only near their section.
- A motion tier (`lib/motion-tier.ts`) picks full, lite or none from reduced-motion, Save-Data, memory
  and CPU cores. Lite turns off smooth scroll, WebGL and Lottie. (Superseded by 0002: the lite tier was removed.)
- Vitest + Testing Library for unit tests, Playwright for end-to-end tests.
- All dependencies on their latest releases at the time of setup.

## Consequences

- Heavy pieces (Three.js, Lottie) never block the first paint and are skipped on lite devices.
- The server renders tier "none", so content is never hidden before JavaScript runs.
- Effects must clean up fully, because Cache Components keeps hidden routes mounted with Activity.
