# Changelog

## Unreleased

### Added

- Link preview image (Open Graph and X): logo, one line about the courses and the burgundy arch band,
  1200x630, with alt text, title and description tags.
- Loading screen: the logo plates itself up (cloche, letters, star, swoosh), then a gold swoosh sweeps the
  screen away (~4s). CSS only, once per tab session, never with reduced motion; the hero and arch band start
  after it.
- Mouse pointers get a hand-drawn piping bag cursor (a swirl of cream over anything clickable) and a slim
  burgundy scrollbar (gold on hover) on the page and every scrolling box. Phones keep their own.
- Apple-style reveals across the homepage: section headings rise letter by letter (GSAP SplitText via
  `SplitReveal`), labels and body text word by word, and marked blocks slide in from a side as they scroll
  into view (`data-reveal` + `RevealOnScroll`). The hero's sub text, buttons and badge animate in CSS at load.
- How it works heading: "Four steps to your apron."

### Changed

- The site URL falls back to Vercel's production domain when `NEXT_PUBLIC_SITE_URL` is unset, so the
  sitemap, robots and preview image no longer point at localhost in production.
- White theme: white page and black text across the site; burgundy is kept for focus (section labels,
  italic accent words, buttons, illustrations). Animations unchanged. See ADR 0003.
- Every device now gets the full motion; the "lite" tier for low-end devices and Save-Data is gone.
  Reduced motion (the system setting) still turns animation off.
- How it works stores where each step sits on its road instead of measuring it on load.

### Fixed

- After a reload the hero heading started, vanished and played again: while the page started up the motion
  setting was briefly written as "none". It now writes the live value.
- The arch band finished drawing before visitors scrolled to it (phones and 1440x900 desktops). A tiny inline
  script holds its draw-in until it is on screen, without waiting for the page's JavaScript.
- The hero heading and the arch band waited 1–2 s for JavaScript before animating, then flashed. They
  are CSS animations now and start with the first paint; GSAP and Lenis still drive the rest of the site.
- Phones froze for seconds after load (hero badge, arch band and heading animation stalled) while How it
  works measured its road; the longest main-thread task at 4x CPU slowdown fell from about 4 s.

### Added

- Project scaffold: Next.js 16 (App Router), TypeScript, Tailwind CSS 4, GSAP, Lenis.
- Design tokens for the burgundy, ivory and gold theme and the three fonts.
- Motion tiers (full, lite, none) for low-end devices and reduced motion.
- Apple-style letter reveal component and smooth scroll.
- Homepage section placeholders in the approved order, a gallery page stub, 404 page, robots and sitemap.
- Unit tests (Vitest) and end-to-end tests (Playwright).
