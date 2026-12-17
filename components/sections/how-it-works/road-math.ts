type Point = { x: number; y: number };
type PathLike = { getPointAtLength: (l: number) => Point };

/**
 * Where along the road each step sits, as a fraction 0..1, found by sampling the path every 3 units
 * and taking the closest point to the step's (x, y).
 */
export function roadFractions(path: PathLike, length: number, at: readonly Point[]): number[] {
  return at.map(({ x, y }) => {
    let best = Infinity;
    let bestL = 0;
    for (let l = 0; l <= length; l += 3) {
      const p = path.getPointAtLength(l);
      const d = (p.x - x) ** 2 + (p.y - y) ** 2;
      if (d < best) {
        best = d;
        bestL = l;
      }
    }
    return length > 0 ? bestL / length : 0;
  });
}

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
