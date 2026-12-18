"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { faqSection as s, faqs } from "@/content/faq";
import { FaqHat } from "./FaqHat";
import "./faq.css";

/** Width a question bubble shrinks to when open: its text on one line plus padding, never wider than the list. */
export function fitWidth(textWidth: number, available: number): number {
  return Math.min(available, textWidth + 64);
}

/**
 * FAQ: one question open at a time. The open question shrinks to fit its text, like a sent message,
 * and the answer replies below it.
 */
export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (open === null) return;
    const fit = () => {
      const item = itemsRef.current[open];
      const q = item?.querySelector<HTMLButtonElement>(".fqs-q");
      if (!item || !q) return;
      const probe = document.createElement("span");
      probe.textContent = q.textContent;
      probe.style.cssText =
        "position:absolute;visibility:hidden;white-space:nowrap;font:" + getComputedStyle(q).font;
      document.body.appendChild(probe);
      item.style.setProperty("--qw", fitWidth(probe.offsetWidth, item.clientWidth) + "px");
      probe.remove();
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [open]);

  return (
    <section className="fqs" id="faq" aria-labelledby="fqs-title">
      <div className="fqs-left">
        <SplitReveal as="p" className="fqs-label" by="words">
          {s.label}
        </SplitReveal>
        <SplitReveal as="h2" className="fqs-title" id="fqs-title" delay={0.1}>
          {s.title.line1}
          <br /> {s.title.before}
          <em>{s.title.em}</em>
        </SplitReveal>
        <div className="fqs-ill" data-reveal="left">
          <FaqHat label={s.illustrationLabel} />
        </div>
      </div>
      <div className="fqs-list">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div
              key={f.q}
              className={isOpen ? "fqs-item open" : "fqs-item"}
              data-reveal="up"
              style={{ "--rd": `${i * 0.08}s` } as CSSProperties}
              ref={(el) => {
                itemsRef.current[i] = el;
              }}
            >
              <button
                className="fqs-q"
                type="button"
                id={`fqs-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`fqs-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {f.q}
              </button>
              <div className="fqs-a" id={`fqs-a${i}`} role="region" aria-labelledby={`fqs-q${i}`}>
                <div>
                  <p>{f.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
