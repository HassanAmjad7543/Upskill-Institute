/**
 * How much of the road is drawn (0..1): drawing starts when the start dot reaches 70% of the viewport
 * height and ends when the bottom of the road area reaches 85% of it.
 */
export function drawProgress(viewportH: number, startDotY: number, stageBottom: number): number {
  const t = (viewportH * 0.7 - startDotY) / Math.max(1, stageBottom - viewportH * 0.15 - startDotY);
  return Math.min(1, Math.max(0, t));
}

/** A step's pop progress (0..1) once the road is drawn to p; it starts a little before the step. */
export function stepProgress(p: number, at: number): number {
  const start = at - 0.035;
  const q = (p - start) / Math.min(0.13, 1.001 - start);
  return Math.min(1, Math.max(0, q));
}
