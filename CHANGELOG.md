# Changelog

## Unreleased

### Changed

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
