# 0003: White theme with burgundy for focus

Date: 2026-12-19
Status: accepted

## Context

The team reviewed the site and asked for a white background and black text. The ivory page with burgundy
text read as warm but heavy, and burgundy everywhere meant nothing stood out.

## Decision

- The page is white (`--color-paper`), text is near-black (`--color-ink` #141414), muted text is
  `--color-ink-soft` #4A4A4A. Pure #000 was avoided as too harsh.
- Burgundy is kept only where the eye should go: section labels, italic accent words in headings, buttons,
  links, chips and the hand-drawn illustrations. The arch band stays a burgundy band.
- Ivory remains only for text on burgundy. Gold stays a fill colour, never text on white.
- Animations are unchanged.

Chosen from canvas variant "White theme A" (page "White theme").

## Consequences

New colours go through the tokens above. Any new heading accent or section label picks up burgundy from the
rule in `app/globals.css`; any new body text inherits ink.
