import { WhatsAppIcon } from "@/components/illustrations/icons/WhatsAppIcon";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { hero } from "@/content/home";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import { HeroHeading } from "./HeroHeading";
import { ClocheIcon, CupcakeIcon, PanIcon } from "./HeroIcons";
import { PhotoMarquee } from "./PhotoMarquee";
import { PlayBadge } from "./PlayBadge";
import styles from "./hero.module.css";

/** Hero from the canvas: the big heading with hand-drawn icons, play badge, CTAs and the photo strip. */
export function HeroSection() {
  const h = hero.heading;
  return (
    <section id="top" aria-labelledby="hero-title" className={styles.hero}>
      <div className={styles.wrap}>
        <p className="sr-only">{hero.eyebrow}</p>
        <HeroHeading className={styles.title}>
          <span className={styles.line}>
            {h.lineA.before}
            <span className={styles.word}>
              {h.lineA.word}
              <PanIcon className={styles.ico} />
            </span>
            {h.lineA.after} <br />
            <span className={`${styles.word} ${styles.indent}`}>
              {h.lineB.word1}
              <CupcakeIcon className={styles.ico} />
            </span>
            {h.lineB.middle}
            <span className={styles.word}>
              {h.lineB.word2}
              <ClocheIcon className={styles.ico} />
            </span>
          </span>{" "}
          <span className={styles.corner}>
            {h.corner.line1} <br />
            <em>{h.corner.line2}</em>
          </span>
        </HeroHeading>

        <PlayBadge />

        <div className={styles.sub}>
          <p className={styles.subText}>{hero.sub}</p>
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
