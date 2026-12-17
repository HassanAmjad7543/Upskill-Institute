import { hero } from "@/content/home";
import styles from "./hero.module.css";

function PhotoSet({ hidden }: { hidden?: boolean }) {
  return (
    <div className={styles.marqueeSet} aria-hidden={hidden || undefined}>
      {hero.photos.map((p) => (
        <div key={p.label} className={styles.photo} style={{ width: p.w, height: p.h }}>
          {p.label}
        </div>
      ))}
    </div>
  );
}

/** Endless strip of kitchen photos (placeholders for now). Pauses on hover; still with reduced motion. */
export function PhotoMarquee() {
  return (
    <div className={styles.marquee} role="region" aria-label="Photos from our training kitchen">
      <div className={styles.marqueeTrack}>
        <PhotoSet />
        <PhotoSet hidden />
      </div>
    </div>
  );
}
