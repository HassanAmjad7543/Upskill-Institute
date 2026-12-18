import { WhatsAppIcon } from "@/components/illustrations/icons/WhatsAppIcon";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { hero } from "@/content/home";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import type { CSSProperties } from "react";
import { ClocheIcon, CupcakeIcon, PanIcon } from "./HeroIcons";
import { Letters } from "./Letters";
import { PhotoMarquee } from "./PhotoMarquee";
import { PlayBadge } from "./PlayBadge";
import styles from "./hero.module.css";

/** Hero from the canvas: the big heading with hand-drawn icons, play badge, CTAs and the photo strip. */
export function HeroSection() {
  const h = hero.heading;
  const parts = [
    h.lineA.before,
    h.lineA.word,
    h.lineA.after,
    h.lineB.word1,
    h.lineB.middle,
    h.lineB.word2,
    h.corner.line1,
    h.corner.line2,
  ];
  // Where each piece's letters start in the stagger.
  const at = parts.map((_, k) => parts.slice(0, k).join("").length);
  const label = `${h.lineA.before}${h.lineA.word}${h.lineA.after} ${h.lineB.word1}${h.lineB.middle}${h.lineB.word2} ${h.corner.line1} ${h.corner.line2}`;
  const d = (n: number) => ({ "--d": n }) as CSSProperties;
  return (
    <section id="top" aria-labelledby="hero-title" className={styles.hero}>
      <div className={styles.wrap}>
        <p className="sr-only">{hero.eyebrow}</p>
        {/* CSS reveal, so it starts with the first paint instead of waiting for JavaScript. */}
        <h1 id="hero-title" className={styles.title} aria-label={label}>
          <span aria-hidden="true">
            <span className={styles.line}>
              <Letters text={h.lineA.before} from={at[0]} />
              <span className={styles.word} style={d(0)}>
                <Letters text={h.lineA.word} from={at[1]} />
                <PanIcon className={styles.ico} />
              </span>
              <Letters text={h.lineA.after} from={at[2]} /> <br />
              <span className={`${styles.word} ${styles.indent}`} style={d(1)}>
                <Letters text={h.lineB.word1} from={at[3]} />
                <CupcakeIcon className={styles.ico} />
              </span>
              <Letters text={h.lineB.middle} from={at[4]} />
              <span className={styles.word} style={d(2)}>
                <Letters text={h.lineB.word2} from={at[5]} />
                <ClocheIcon className={styles.ico} />
              </span>
            </span>{" "}
            <span className={styles.corner}>
              <Letters text={h.corner.line1} from={at[6]} /> <br />
              <em>
                <Letters text={h.corner.line2} from={at[7]} />
              </em>
            </span>
          </span>
        </h1>

        <PlayBadge />

        <div className={styles.sub}>
          <p className={styles.subText}>
            {hero.sub.split(" ").map((w, i) => (
              <span key={i} className={styles.wd} style={{ "--i": i } as CSSProperties}>
                {w}{" "}
              </span>
            ))}
          </p>
          <div className={styles.ctas}>
            <ButtonLink
              href={whatsappLink(site.whatsappNumber, hero.primaryCta.message)}
              variant="burgundy"
              external
              className="min-h-13"
            >
              <WhatsAppIcon />
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="outline" className="min-h-13">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
      </div>

      <PhotoMarquee />

      <div className={styles.band} aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M-220 60 H1660" fill="none" stroke="var(--color-burgundy)" strokeWidth="120" />
        </svg>
      </div>
    </section>
  );
}
