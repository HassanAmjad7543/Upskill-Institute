import type { CSSProperties } from "react";
import { about } from "@/content/home";
import { AboutDoodles } from "./AboutDoodles";
import { splitAbout } from "./split-chars";
import styles from "./about.module.css";

/**
 * "A bit about us": the section pins while you scroll and the paragraph fills in letter by letter,
 * each letter wobbling as it darkens; three handwritten notes draw themselves on the way.
 * Pure CSS (scroll-driven animations), no JavaScript. Browsers without support, and reduced motion,
 * show the finished paragraph.
 */
export function AboutSection() {
  const words = splitAbout(about.text, about.emphasis);
  return (
    <section id="about" className={styles.pin} aria-labelledby="about-label">
      <div className={styles.stick}>
        <p id="about-label" className={styles.label}>
          {about.label}
        </p>
        <div className={styles.body}>
          <p className={styles.text}>
            <span className="sr-only">{about.text}</span>
            <span aria-hidden="true">
              {words.map((w, wi) => {
                const word = (
                  <span className={styles.w}>
                    {w.chars.map((c, ci) => (
                      <span
                        key={ci}
                        className={styles.ch}
                        style={{ "--p": c.p, "--r": `${c.r}deg` } as CSSProperties}
                      >
                        {c.ch}
                      </span>
                    ))}
                  </span>
                );
                return (
                  <span key={wi}>
                    {w.em ? <em>{word}</em> : word}
                    {wi < words.length - 1 ? " " : null}
                  </span>
                );
              })}
            </span>
          </p>
          <AboutDoodles />
        </div>
      </div>
    </section>
  );
}
