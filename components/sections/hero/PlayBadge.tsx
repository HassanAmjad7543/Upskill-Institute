import { hero } from "@/content/home";
import styles from "./hero.module.css";

/** Round "Watch our kitchen" badge: a play button inside slowly turning ring text. */
export function PlayBadge() {
  return (
    <a className={styles.playBadge} href={hero.video.href} aria-label={hero.video.label}>
      <svg className={styles.playRing} aria-hidden="true" viewBox="0 0 200 200">
        <defs>
          <path id="play-ring-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className={styles.playRingText}>
          <textPath href="#play-ring-path" textLength="486" lengthAdjust="spacing">
            {hero.video.ring}
          </textPath>
        </text>
      </svg>
      <span className={styles.playDot}>
        <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </a>
  );
}
