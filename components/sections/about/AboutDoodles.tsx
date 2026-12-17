import type { ReactNode } from "react";
import styles from "./about.module.css";

const BLOB = "M22 50c-2-18 14-32 31-31 18 1 30 14 28 31-2 18-16 29-32 28-16-1-26-11-27-28z";

function Doodle({ className, note, paths }: { className: string; note: ReactNode; paths: string[] }) {
  return (
    <div className={`${styles.doodle} ${className}`} aria-hidden="true">
      <svg
        className={styles.dic}
        viewBox="0 0 100 100"
        fill="none"
        stroke="var(--color-burgundy)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          className={styles.db}
          transform="translate(6 6)"
          d={BLOB}
          fill="var(--color-gold)"
          stroke="none"
          opacity=".55"
        />
        {paths.map((d) => (
          <path key={d} className={styles.dl} pathLength={1} d={d} />
        ))}
      </svg>
      <span className={styles.dnote}>{note}</span>
    </div>
  );
}

/** The three handwritten notes that draw themselves while the About paragraph fills. */
export function AboutDoodles() {
  return (
    <>
      <Doodle
        className={styles.d1}
        note="yes, chef!"
        paths={[
          "M30 60c-13-1-20-13-14-24 5-9 16-10 22-4 2-11 13-17 23-13 9 3 13 11 11 19 9-5 19 0 21 9 2 10-6 16-15 15",
          "M31 60l2 21c12 4 26 4 37 0l2-21",
          "M34 71c11 3 24 3 35 0",
        ]}
      />
      <Doodle
        className={styles.d2}
        note={
          <>
            taste it
            <br /> again
          </>
        }
        paths={[
          "M50 94V64",
          "M50 64C35 57 30 38 36 22c5-11 23-11 28 0 6 16 1 35-14 42z",
          "M50 64c-7-9-9-27 0-45M50 64c7-9 9-27 0-45",
          "M43 94h14",
        ]}
      />
      <Doodle
        className={styles.d3}
        note="no shortcuts"
        paths={[
          "M50 92c-17 0-27-12-24-27 2-14 15-21 14-35 11 7 16 17 14 27 4-3 7-8 6-13 10 8 15 19 13 29-2 11-11 19-23 19z",
          "M50 92c-7 0-11-5-10-11 1-7 7-9 8-15 6 4 8 10 7 16",
        ]}
      />
    </>
  );
}
