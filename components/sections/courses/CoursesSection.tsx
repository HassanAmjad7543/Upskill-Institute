"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { coursesSection, featuredCourses } from "@/content/courses";
import { useMotionTier } from "@/hooks/useMotionTier";
import "./courses.css";

/**
 * Courses: centred heading with two hand-drawn notes, then five course cards that rise in one after
 * another once the grid reaches 85% of the screen. Plays once. Reduced motion: everything just shows.
 */
export function CoursesSection() {
  const secRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const tier = useMotionTier();
  const [active, setActive] = useState(0);

  // Phones: the dots under the swipe row follow the card in view.
  const onSwipe = () => {
    const grid = gridRef.current;
    const first = grid?.firstElementChild as HTMLElement | null;
    if (!grid || !first) return;
    const step = first.offsetWidth + parseFloat(getComputedStyle(grid).columnGap || "0");
    const atEnd = grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 2;
    setActive(atEnd ? featuredCourses.length - 1 : Math.round(grid.scrollLeft / Math.max(1, step)));
  };

  useEffect(() => {
    const sec = secRef.current;
    const grid = gridRef.current;
    if (!sec || !grid || tier === "none") return;
    sec.classList.add("anim-ready");
    grid.classList.add("anim-ready");
    let frame = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        frame = requestAnimationFrame(() => {
          grid.classList.add("is-in");
          sec.classList.add("is-in");
        });
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(grid);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      sec.classList.remove("anim-ready", "is-in");
      grid.classList.remove("anim-ready", "is-in");
    };
  }, [tier]);

  return (
    <section ref={secRef} className="crs" id="courses" aria-labelledby="crs-title">
      <div className="crs-head">
        <div className="cdood cdood-l" aria-hidden="true">
          <svg
            className="cd-ic"
            viewBox="0 0 100 100"
            fill="none"
            stroke="var(--color-burgundy)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              className="cd-b"
              d="M24 52c-2-17 13-30 29-29 17 1 28 13 26 29-2 17-15 27-30 26-15-1-24-10-25-26z"
              fill="var(--color-gold)"
              stroke="none"
              opacity=".55"
            />
            <path className="cd-l" pathLength={1} d="M36 64 L76 24 Q84 28 78 38 L46 70 Z" />
            <path className="cd-l" pathLength={1} d="M36 64 L20 80" strokeWidth="7" />
            <path className="cd-l" pathLength={1} d="M52 56 L70 38" />
          </svg>
          <span className="cd-note">{coursesSection.notes.left}</span>
        </div>
        <div className="cdood cdood-r" aria-hidden="true">
          <svg
            className="cd-ic"
            viewBox="0 0 100 100"
            fill="none"
            stroke="var(--color-burgundy)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              className="cd-b"
              d="M22 54c-2-17 13-30 29-29 17 1 28 13 26 29-2 17-15 27-30 26-15-1-24-10-25-26z"
              fill="var(--color-gold)"
              stroke="none"
              opacity=".55"
            />
            <path className="cd-l" pathLength={1} d="M26 46h42v12c0 12-9 21-21 21s-21-9-21-21z" />
            <path className="cd-l" pathLength={1} d="M68 50c8 0 12 4 12 9s-5 9-12 8" />
            <path className="cd-l" pathLength={1} d="M38 36c-4-4 4-8 0-14" />
            <path className="cd-l" pathLength={1} d="M50 36c-4-4 4-8 0-14" />
            <path className="cd-l" pathLength={1} d="M18 86h58" />
          </svg>
          <span className="cd-note">{coursesSection.notes.right}</span>
        </div>
        <div>
          <SplitReveal as="p" className="crs-label" by="words">
            {coursesSection.label}
          </SplitReveal>
          <SplitReveal as="h2" className="crs-title" id="crs-title" delay={0.1}>
            {coursesSection.title.before}
            <em>{coursesSection.title.em}</em>
          </SplitReveal>
        </div>
        <a
          className="crs-all"
          href={coursesSection.allCourses.href}
          data-reveal="up"
          style={{ "--rd": "0.4s" } as CSSProperties}
        >
          {coursesSection.allCourses.label}{" "}
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <path d="M3 11L11 3M5 3h6v6" />
          </svg>
        </a>
      </div>

      <ul ref={gridRef} className="crs-grid" onScroll={onSwipe}>
        {featuredCourses.map((c, i) => (
          <li key={c.name} className="card" style={{ "--i": i } as CSSProperties}>
            <a href={c.href}>
              <div className="card-media">
                <div className="pills">
                  {c.tags.map((t) => (
                    <span key={t} className="pill">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="ph">{c.photo}</div>
              </div>
              <div className="card-row">
                <h3 className="card-name">{c.name}</h3>
                <span className="card-hrs">{c.hours} hrs</span>
              </div>
              <p className="card-sub">{c.sub}</p>
            </a>
          </li>
        ))}
      </ul>
      <div className="crs-dots" aria-hidden="true">
        {featuredCourses.map((c, i) => (
          <span key={c.name} className={i === active ? "on" : undefined} />
        ))}
      </div>
    </section>
  );
}
