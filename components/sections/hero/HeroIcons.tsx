/**
 * Hand-drawn line icons that sit on "cook", "bake" and "serve", each with a dotted gold trail.
 * Positions are in em, so they scale with the heading.
 */
const ICON = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};
const TRAIL = {
  fill: "none",
  stroke: "var(--color-gold)",
  strokeWidth: 2.6,
  strokeLinecap: "round" as const,
  strokeDasharray: "2 7",
};

export function PanIcon({ className }: { className: string }) {
  return (
    <>
      <svg
        className={className}
        data-hero-ico
        viewBox="0 0 48 48"
        aria-hidden="true"
        style={{ right: "-0.66em", top: "-0.5em", rotate: "10deg" }}
        {...ICON}
      >
        <path d="M3 26h32l-2.5 9a4 4 0 0 1-3.9 3H9.4a4 4 0 0 1-3.9-3z" />
        <path d="M35 28l10-3" />
        <path d="M13 20c-2-3 2-5 0-8M19 20c-2-3 2-5 0-8M25 20c-2-3 2-5 0-8" />
      </svg>
      <svg
        className={className}
        data-hero-trail
        viewBox="0 0 60 40"
        aria-hidden="true"
        style={{ width: "0.62em", height: "0.42em", right: "-0.34em", top: "-0.08em", rotate: "-8deg" }}
        {...TRAIL}
      >
        <path d="M4 34C14 10 40 4 56 14" />
      </svg>
    </>
  );
}

export function CupcakeIcon({ className }: { className: string }) {
  return (
    <>
      <svg
        className={className}
        data-hero-ico
        viewBox="0 0 48 48"
        aria-hidden="true"
        style={{ left: "-0.78em", top: "-0.16em", rotate: "-14deg" }}
        {...ICON}
      >
        <path d="M12 26h24l-3 14H15z" />
        <path d="M20 26l1 14M28 26l-1 14" />
        <path d="M12 26c-2-6 3-10 7-9 1-5 9-5 10 0 4-1 9 3 7 9z" />
        <circle cx="24" cy="10" r="2.5" />
      </svg>
      <svg
        className={className}
        data-hero-trail
        viewBox="0 0 60 40"
        aria-hidden="true"
        style={{ width: "0.62em", height: "0.42em", left: "-0.5em", top: "0.26em", rotate: "4deg" }}
        {...TRAIL}
      >
        <path d="M4 6C20 4 34 18 40 36" />
      </svg>
    </>
  );
}

export function ClocheIcon({ className }: { className: string }) {
  return (
    <>
      <svg
        className={className}
        data-hero-ico
        viewBox="0 0 48 48"
        aria-hidden="true"
        style={{ right: "-0.7em", top: "-0.42em", rotate: "14deg" }}
        {...ICON}
      >
        <path d="M6 35a18 18 0 0 1 36 0z" />
        <path d="M3 39h42" />
        <circle cx="24" cy="14" r="2.5" />
      </svg>
      <svg
        className={className}
        data-hero-trail
        viewBox="0 0 60 40"
        aria-hidden="true"
        style={{ width: "0.62em", height: "0.42em", right: "-0.36em", top: "0.06em", rotate: "-6deg" }}
        {...TRAIL}
      >
        <path d="M56 6C40 4 24 16 18 36" />
      </svg>
    </>
  );
}
