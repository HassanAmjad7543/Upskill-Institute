type Props = { id: string; seed?: number; scale?: number };

/**
 * The hand-drawn wobble used by every illustration. Render it inside an <svg> and reference it
 * with filter="url(#id)". The id must be unique on the page.
 */
export function RoughFilter({ id, seed = 7, scale = 2.2 }: Props) {
  return (
    <defs>
      <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves={2} seed={seed} />
        <feDisplacementMap in="SourceGraphic" scale={scale} />
      </filter>
    </defs>
  );
}
