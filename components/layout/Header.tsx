import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/illustrations/icons/WhatsAppIcon";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { hero } from "@/content/home";
import { nav } from "@/content/nav";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import styles from "./Header.module.css";

/** Site header from the canvas: logo, section links, gold WhatsApp button. The kinetic menu comes later. */
export function Header() {
  const links = nav.filter((item) => item.href !== "/#talk-to-advisor");
  return (
    <header className={styles.header}>
      <div className={styles.row}>
        <Link href="/" aria-label={`${site.name}, home`} className="block">
          <Image src="/logo.svg" alt={site.name} width={103} height={58} priority />
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          {links.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <ButtonLink
          href={whatsappLink(site.whatsappNumber, hero.primaryCta.message)}
          variant="gold"
          external
          className={`min-h-11 px-5 ${styles.cta}`}
        >
          <WhatsAppIcon />
          <span className={styles.ctaLong}>{hero.primaryCta.label}</span>
          <span className={styles.ctaShort} aria-hidden="true">
            {hero.primaryCta.short}
          </span>
        </ButtonLink>
      </div>
    </header>
  );
}
