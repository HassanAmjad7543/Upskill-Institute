/* Final call (variant A) drawings. Drawn on the approved canvas; decorative unless a label is given where used. */

export function WhatsApp() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M16 4C9.4 4 4 9 4 15.2c0 2.3.7 4.4 2 6.2L4.6 27l5.9-1.6c1.7.9 3.5 1.3 5.5 1.3 6.6 0 12-5 12-11.3S22.6 4 16 4Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M12 11.5c.3 2.9 3.7 6.9 7.6 8l1.6-1.8-2.6-1.4-1.1 1c-1.4-.6-2.8-2-3.4-3.4l1-1.1-1.4-2.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function NoteArrow() {
  return (
    <svg viewBox="0 0 74 64">
      <g filter="url(#fc-rough)">
        <path
          pathLength="1"
          d="M66 58 C40 56 18 40 14 8 M14 8 l-10 14 M14 8 l12 11"
          fill="none"
          stroke="#5A0618"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function RoughFilter() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        <filter id="fc-rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="2.2" />
        </filter>
      </defs>
    </svg>
  );
}

export function Pal() {
  return (
    <svg viewBox="0 0 240 170">
      <g filter="url(#fc-rough)">
        <g className="pal-bub">
          <path
            d="M6 34 Q6 22 18 22 H66 Q78 22 78 34 V52 Q78 64 66 64 H56 L62 78 L42 64 H18 Q6 64 6 52 Z"
            fill="#E5B45B"
            stroke="#5A0618"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <g className="pal-dots">
            <circle cx="26" cy="43" r="4.5" fill="#5A0618" />
            <circle cx="42" cy="43" r="4.5" fill="#5A0618" />
            <circle cx="58" cy="43" r="4.5" fill="#5A0618" />
          </g>
          <path
            className="pal-heart"
            d="M42 56 C26 46 26 32 35 32 C39 32 42 36 42 38 C42 36 45 32 49 32 C58 32 58 46 42 56 Z"
            fill="#5A0618"
          />
        </g>
        <g className="pal-head">
          <path
            d="M92 94 C62 90 60 52 92 48 C86 18 130 6 144 30 C158 4 206 12 202 46 C234 46 236 92 202 96 Z"
            fill="#FFFFFF"
            stroke="#5A0618"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M120 60 v16 M176 60 v16"
            stroke="#5A0618"
            strokeWidth="3"
            strokeLinecap="round"
            opacity=".45"
          />
          <rect
            x="92"
            y="92"
            width="112"
            height="62"
            rx="14"
            fill="#FFFFFF"
            stroke="#5A0618"
            strokeWidth="4"
          />
          <g className="pal-eyes">
            <circle cx="130" cy="118" r="6" fill="#5A0618" />
            <circle cx="166" cy="118" r="6" fill="#5A0618" />
            <circle cx="132" cy="116" r="2" fill="#FFFFFF" />
            <circle cx="168" cy="116" r="2" fill="#FFFFFF" />
          </g>
          <path
            className="pal-happy"
            d="M122 120 q8 -10 16 0 M158 120 q8 -10 16 0"
            fill="none"
            stroke="#5A0618"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="116" cy="134" r="7" fill="#F2B8A8" />
          <circle cx="180" cy="134" r="7" fill="#F2B8A8" />
          <path d="M140 132 q8 8 16 0" fill="none" stroke="#5A0618" strokeWidth="4" strokeLinecap="round" />
        </g>
        <g className="pal-wave">
          <path
            d="M204 118 C222 112 228 96 226 80"
            fill="none"
            stroke="#5A0618"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="226" cy="74" r="9" fill="#FFFFFF" stroke="#5A0618" strokeWidth="4" />
        </g>
        <ellipse cx="104" cy="160" rx="13" ry="9" fill="#FFFFFF" stroke="#5A0618" strokeWidth="4" />
        <ellipse cx="192" cy="160" rx="13" ry="9" fill="#FFFFFF" stroke="#5A0618" strokeWidth="4" />
      </g>
    </svg>
  );
}

export function Avatar() {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true">
      <g fill="#FFFFFF" stroke="#5A0618" strokeWidth="3" strokeLinejoin="round">
        <path d="M17 33c-7-1-7-11 0-11-1-8 10-11 13-5 3-7 15-5 14 3 8 0 8 12 0 13Z" />
        <rect x="17" y="33" width="27" height="13" rx="3" />
      </g>
    </svg>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        fill="none"
        stroke="#5A0618"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
