# Project state

_Last updated: 2026-12-17_

## Done

- Scaffold: Next.js 16, Tailwind 4, GSAP + Lenis, motion tiers, design tokens, tests.
- Homepage sections exist as placeholders in canvas order; the hero already uses the letter reveal.
- Built from the canvas: Header, Hero, Arch band, About, Courses, How it works (Lottie icons in `public/lottie/`),
  Gallery (3D tunnel, three.js loaded lazily) and the `/gallery` page, Student stories, FAQ,
  Final call (variant A, advisor chat) and Footer F.

- Motion: every device gets full motion (lite tier removed, ADR 0002); only "reduce motion" turns it off.
- Fixed the phone freeze after load: How it works stores its step positions (`at`) instead of measuring
  the road on load; `tests/e2e/load-jank.spec.ts` guards it (no task of 1 s or more at 4x CPU slowdown).

## Next

- Menu C (on hold).
- Mobile layouts, section by section (designs on the canvas's Mobile page). Done: Header, Hero, Arch band, About, Courses, How it works (own phone road, `ROAD_PHONE`), Gallery (unchanged), Student stories (swipe), FAQ, Final call (variant A: course chips in a sideways row) and Footer.
  Final call mobile variant C (category tiles) is kept on the canvas Mobile page for later; B (course list) was not chosen.
- A server destination for the advisor-chat enquiry (email, CRM or sheet). Until then
  `components/sections/final-call/send-enquiry.ts` opens the enquiry in WhatsApp, ready to send.

## Open content (placeholders in `content/site.ts`)

- Advisor reply time `[__]`, reply hours, map and social links, privacy/terms/refunds pages.
- Real photos for hero and gallery, real Google reviews for stories, FAQ batch times.
- FAQ answer 1 and How it works step 4 no longer promise jobs.
- Gallery and stories use placeholder photos, avatars and quotes until real ones (with consent) arrive.
- Mobile layouts are in progress (phones up to 640px); All homepage sections have phone layouts.
