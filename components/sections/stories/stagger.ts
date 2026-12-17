/** Pure helpers for the stagger carousel (kept apart so they can be unit tested). */

/** Offset of card `index` from the centre card (0 = centre), as in StaggerTestimonials. */
export function cardPosition(index: number, length: number): number {
  return length % 2 ? index - (length + 1) / 2 : index - length / 2;
}

/** Rotates the list: positive steps move cards from the front to the back, negative the other way. */
export function rotate<T>(list: readonly T[], steps: number): T[] {
  const n = list.length;
  if (n === 0) return [];
  const k = ((steps % n) + n) % n;
  return [...list.slice(k), ...list.slice(0, k)];
}

/** Transform for a card at `position`: the centre card lifts, the others tilt left and right in turn. */
export function cardTransform(position: number, cardSize: number): string {
  const center = position === 0;
  const y = center ? -65 : position % 2 ? 15 : -15;
  const r = center ? 0 : position % 2 ? 2.5 : -2.5;
  return `translate(-50%, -50%) translateX(${(cardSize / 1.5) * position}px) translateY(${y}px) rotate(${r}deg)`;
}
