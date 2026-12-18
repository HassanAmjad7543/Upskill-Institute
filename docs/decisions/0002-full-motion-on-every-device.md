# 0002: Full motion on every device

Date: 2026-12-18
Status: accepted (supersedes the lite tier in 0001)

## Context

0001 added a "lite" motion tier for devices with 4 GB of memory or less, 4 CPU cores or fewer, or Save-Data
on. Lite turned off smooth scroll, WebGL and Lottie and simplified the text reveals. The owner wants every
visitor to see the same animated site.

## Decision

- `lib/motion-tier.ts` has two tiers: **full** for everyone, and **none** when the visitor turned on
  "reduce motion" in their system settings (an accessibility setting, kept on purpose).
- All lite branches are removed: hero and text reveals always split into letters with blur, the gallery
  tunnel always renders at full quality, How it works always plays its Lottie icons, About always uses the
  per-letter fill.
- Heavy pieces keep loading lazily near their section (Three.js, Lottie): that helps every device.

## Consequences

- Low-end phones do more work. To keep them smooth, nothing expensive may run on load: How it works now
  stores its step positions (`at` in `content/how-it-works.ts`) instead of measuring the road on load,
  and an end-to-end test fails if any main-thread task during load lasts a second or more at 4x CPU slowdown.
