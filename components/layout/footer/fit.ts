/** Font size that makes the wordmark fill its row (with a small margin), from its width at 200px. */
export function wordmarkSize(widthAt200: number, available: number): number | null {
  if (widthAt200 <= 0 || available <= 0) return null;
  return Number((((200 * available) / widthAt200) * 0.955).toFixed(1));
}
