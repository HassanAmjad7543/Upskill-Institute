"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef } from "react";
import { footer as f } from "@/content/footer";
import { site } from "@/content/site";
import { useMotionTier } from "@/hooks/useMotionTier";
import { whatsappLink } from "@/lib/whatsapp";
import { wordmarkSize } from "./footer/fit";
import * as I from "./footer/footer-icons";
import "./footer/footer.css";

const PAGE_ICONS: Record<string, () => ReactNode> = {
  "/#courses": I.Courses,
  "/#how-it-works": I.HowItWorks,
  "/#gallery": I.Gallery,
  "/#stories": I.Stories,
  "/#faq": I.Faq,
};
const SOCIAL_ICONS: Record<string, () => ReactNode> = {
  Instagram: I.Instagram,
  TikTok: I.TikTok,
  Facebook: I.Facebook,
  YouTube: I.YouTube,
};

const v = (name: string, value: number) => ({ [name]: value }) as CSSProperties;

function FootLink(props: {
  href: string;
  i: number;
  icon: () => ReactNode;
  label: string;
  external?: boolean;
}) {
  const Icon = props.icon;
  const inner = (
    <>
      <i className="ftd-ico" aria-hidden="true">
        <Icon />
      </i>
      <span>{props.label}</span>
      {props.external ? <I.Ext /> : null}
    </>
  );
  const cls = "ftd-l has-ico";
  return props.external ? (
    <a className={cls} href={props.href} style={v("--i", props.i)} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link className={cls} href={props.href} style={v("--i", props.i)}>
      {inner}
    </Link>
  );
}

/**
 * Footer F: "Hungry for a career?", a hand-drawn WhatsApp button, page / follow / contact columns with
 * hand-drawn icons, and the Upskill Star wordmark with the cloche character peeking over it.
 * The wordmark is sized to fill its row; everything rises in once the footer is on screen.
 */
export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const tier = useMotionTier();
  const wa = whatsappLink(site.whatsappNumber, f.whatsappMessage);

  useEffect(() => {
    const ft = ref.current;
    if (!ft) return;
    const word = ft.querySelector<HTMLElement>("[data-fit]");
    const pal = ft.querySelector<HTMLElement>(".ftd-pal");
    const whisk = ft.querySelector<HTMLElement>(".ico-whisk");
    const fit = () => {
      if (!word) return;
      word.style.fontSize = "200px";
      const w = Array.from(word.children).reduce((s, el) => s + el.getBoundingClientRect().width, 0);
      const size = wordmarkSize(w, word.clientWidth);
      if (size !== null) word.style.fontSize = size + "px";
      // The whisk sits just after "a career?" (offsets ignore the rise transform).
      const line2 = ft.querySelectorAll<HTMLElement>(".ftd-tag .ln > span")[1];
      if (whisk && line2) {
        whisk.style.setProperty("--wx", line2.offsetLeft + line2.offsetWidth + 10 + "px");
        whisk.style.setProperty(
          "--wy",
          line2.offsetTop + line2.offsetHeight / 2 - whisk.offsetHeight * 0.55 + "px",
        );
      }
      // The cloche peeks over the wordmark, as placed on the canvas.
      const letter = word.querySelectorAll<HTMLElement>("span")[4];
      if (pal && letter)
        pal.style.setProperty(
          "--px",
          letter.offsetLeft + letter.offsetWidth / 2 - pal.offsetWidth * 0.5 + "px",
        );
    };
    fit();
    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive) fit();
    });
    window.addEventListener("resize", fit);

    let io: IntersectionObserver | undefined;
    if (tier === "none" || typeof IntersectionObserver === "undefined") ft.classList.add("is-live");
    else {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            ft.classList.add("is-live");
            io?.disconnect();
          }
        },
        { threshold: 0.15 },
      );
      io.observe(ft);
    }
    return () => {
      alive = false;
      window.removeEventListener("resize", fit);
      io?.disconnect();
    };
  }, [tier]);

  const letters = [...f.wordmark.upright];
  const italic = [...f.wordmark.italic];

  return (
    <footer ref={ref} className="ftd ftdf" id="contact" aria-label="Footer">
      <div className="ftd-top-row">
        <div className="ftdf-cta" data-reveal="right">
          <p className="ftd-tag">
            <span className="ln">
              <span style={v("--i", 0)}>{f.tagline.line1}</span>
            </span>
            <span className="ln">
              <span style={v("--i", 1)}>
                {f.tagline.before}
                <em>{f.tagline.em}</em>
              </span>
            </span>
          </p>
          <span className="ftdf-ico ico-whisk" style={v("--d", 1)} aria-hidden="true">
            <I.Whisk />
          </span>
          <a className="ftdf-btn" href={wa} target="_blank" rel="noopener noreferrer">
            <I.ButtonBg />
            <i className="ftdf-btn-ico" aria-hidden="true">
              <I.ButtonChat />
            </i>
            <span>{f.whatsappLabel}</span>
            <I.Ext />
          </a>
          <p className="ftd-sub" style={{ marginTop: 4 }}>
            {site.address.line1}
            <br />
            {site.address.line2}
          </p>
        </div>
        <nav
          className="ftd-col"
          aria-label={f.pagesLabel}
          data-reveal="down"
          style={{ "--rd": "0.1s" } as CSSProperties}
        >
          <span className="ftd-k">{f.pagesLabel}</span>
          <ul>
            {f.pages.map((p, i) => (
              <li key={p.href}>
                <FootLink href={p.href} i={i} icon={PAGE_ICONS[p.href] ?? I.Courses} label={p.label} />
              </li>
            ))}
          </ul>
        </nav>
        <nav
          className="ftd-col"
          aria-label={f.followLabel}
          data-reveal="down"
          style={{ "--rd": "0.2s" } as CSSProperties}
        >
          <span className="ftd-k">{f.followLabel}</span>
          <ul>
            {site.socials.map((s, i) => (
              <li key={s.label}>
                <FootLink
                  href={s.href}
                  i={5 + i}
                  icon={SOCIAL_ICONS[s.label] ?? I.Instagram}
                  label={s.label}
                  external
                />
              </li>
            ))}
          </ul>
        </nav>
        <div data-reveal="left" style={{ "--rd": "0.3s" } as CSSProperties}>
          <nav className="ftd-col" aria-label={f.contactLabel}>
            <span className="ftd-k">{f.contactLabel}</span>
            <ul>
              <li>
                <FootLink href={wa} i={10} icon={I.Phone} label={site.whatsappNumber} external />
              </li>
              <li>
                <FootLink
                  href={whatsappLink(site.whatsappNumber, f.visit.message)}
                  i={11}
                  icon={I.Visit}
                  label={f.visit.label}
                  external
                />
              </li>
              <li>
                <FootLink href={site.address.mapUrl} i={12} icon={I.Map} label={f.mapLabel} external />
              </li>
            </ul>
          </nav>
          <p className="ftdf-hours">
            <b />
            {f.hours}
          </p>
          <span className="ftdf-ico ico-cup" style={v("--d", 3)} aria-hidden="true">
            <I.Cup />
          </span>
        </div>
      </div>
      <div className="ftdf-wordwrap">
        <div className="ftd-pal" aria-hidden="true">
          <I.Cloche />
        </div>
        <div className="ftd-wordclip">
          <div className="ftd-word" data-fit aria-label={f.wordmark.label} role="img">
            {letters.map((ch, i) => (
              <span key={"u" + i} style={v("--i", i)}>
                {ch}
              </span>
            ))}
            <span className="sp" />
            {italic.map((ch, i) => (
              <span key={"s" + i} className="it" style={v("--i", letters.length + i)}>
                {ch}
              </span>
            ))}
          </div>
        </div>
        <I.Swoosh />
      </div>
      <div className="ftd-bot" data-reveal="up">
        <span>{f.copyright}</span>
        <span>{site.legal.note}</span>
        <nav aria-label="Legal" className="ftd-legal">
          {f.legal.map((l) => (
            <a key={l.label} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="ftd-top" href="#top">
          <span>{f.backToTop}</span>
          <I.Up />
        </a>
      </div>
      <span className="ftdf-ico ico-croi" style={v("--d", 5)} aria-hidden="true">
        <I.Croissant />
      </span>
    </footer>
  );
}
