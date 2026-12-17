/** One visible character of the About paragraph. */
export type AboutChar = { ch: string; p: number; r: number };
/** A word: its characters and whether it is in the italic part. */
export type AboutWord = { chars: AboutChar[]; em: boolean };

/** Small deterministic PRNG, so server and client always agree on the tilt of each letter. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Splits the paragraph into words and characters for the scroll fill.
 * p: when the letter fills, as a % of the pinned scroll (0 to `end`), in reading order.
 * r: a small random tilt (-4deg to 4deg) the letter wobbles to while it fills.
 */
export function splitAbout(text: string, emphasis: string, end = 82.6, seed = 7): AboutWord[] {
  const rand = mulberry32(seed);
  const emStart = emphasis ? text.indexOf(emphasis) : -1;
  const emEnd = emStart >= 0 ? emStart + emphasis.length : -1;
  const last = Math.max(1, text.length - 1);
  const words: AboutWord[] = [];
  let current: AboutWord | null = null;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === " ") {
      current = null;
      continue;
    }
    if (!current) {
      current = { chars: [], em: i >= emStart && i < emEnd };
      words.push(current);
    }
    current.chars.push({
      ch,
      p: Math.round((end * i * 10) / last) / 10,
      r: Math.round((rand() * 8 - 4) * 10) / 10,
    });
  }
  return words;
}
