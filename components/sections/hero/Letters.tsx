import type { CSSProperties } from "react";
import styles from "./hero.module.css";

/**
 * Splits text into letter spans for the CSS reveal, numbered from `from` so the stagger runs on
 * across pieces. Words stay unbreakable; spaces stay plain text.
 */
export function Letters({ text, from }: { text: string; from: number }) {
  let i = from;
  return text.split(/( )/).map((part, k) =>
    part === " " ? (
      (i++, " ")
    ) : part ? (
      <span key={k} className={styles.w}>
        {[...part].map((ch) => (
          <span key={i} className={styles.ch} style={{ "--i": i++ } as CSSProperties}>
            {ch}
          </span>
        ))}
      </span>
    ) : null,
  );
}
