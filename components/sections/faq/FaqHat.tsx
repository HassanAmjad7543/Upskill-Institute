/** The FAQ's illustration: a chef's hat dozing on a rolling pin, with floating Zs (drawn on the canvas). */
export function FaqHat({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 560 520" role="img" aria-label={label}>
      <defs>
        <filter id="fqs-rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="2.2" />
        </filter>
      </defs>
      <g filter="url(#fqs-rough)">
        <g className="pin">
          <rect
            x="34"
            y="404"
            width="56"
            height="34"
            rx="12"
            fill="#FFFAF3"
            stroke="#5A0618"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="470"
            y="404"
            width="56"
            height="34"
            rx="12"
            fill="#FFFAF3"
            stroke="#5A0618"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="82"
            y="384"
            width="396"
            height="74"
            rx="37"
            fill="#E5B45B"
            stroke="#5A0618"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M130 404 q40 -6 80 0 M300 438 q50 6 100 0"
            fill="none"
            stroke="#5A0618"
            strokeWidth="4"
            strokeLinecap="round"
            opacity=".55"
          />
        </g>
        <g className="hat" transform="rotate(-9 280 330)">
          <path
            d="M168 250 C118 244 112 170 170 164 C160 104 238 84 262 130 C286 78 372 92 366 156 C424 156 426 244 362 252 Z"
            fill="#FFFAF3"
            stroke="#5A0618"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="170"
            y="250"
            width="196"
            height="120"
            rx="18"
            fill="#FFFAF3"
            stroke="#5A0618"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M206 262 v26 M330 262 v26"
            stroke="#5A0618"
            strokeWidth="5"
            strokeLinecap="round"
            opacity=".5"
          />
          <path
            d="M212 318 q14 12 28 0 M298 318 q14 12 28 0"
            fill="none"
            stroke="#5A0618"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="200" cy="338" r="11" fill="#F2B8A8" />
          <circle cx="338" cy="338" r="11" fill="#F2B8A8" />
          <ellipse cx="269" cy="346" rx="8" ry="10" fill="#5A0618" />
          <circle
            className="bubble"
            cx="296"
            cy="350"
            r="15"
            fill="#FFFAF3"
            stroke="#5A0618"
            strokeWidth="4"
          />
        </g>
        <path
          className="z z0"
          d="M392.0 190.0 h26.0 l-26.0 26.0 h26.0"
          fill="none"
          stroke="#5A0618"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="z z1"
          d="M426.0 144.0 h36.0 l-36.0 36.0 h36.0"
          fill="none"
          stroke="#5A0618"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="z z2"
          d="M474.0 86.0 h48.0 l-48.0 48.0 h48.0"
          fill="none"
          stroke="#5A0618"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
