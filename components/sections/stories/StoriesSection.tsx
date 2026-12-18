import type { CSSProperties } from "react";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { storiesSection as s } from "@/content/stories";
import { StaggerStories } from "./StaggerStories";
import "./stories.css";

/** Student stories: heading with a link to the Google reviews, then the stagger carousel. */
export function StoriesSection() {
  return (
    <section className="sto" id="stories" aria-labelledby="sto-title">
      <div className="sto-head">
        <div>
          <SplitReveal as="p" className="sto-label" by="words">
            {s.label}
          </SplitReveal>
          <SplitReveal as="h2" className="sto-title" id="sto-title" delay={0.1}>
            {s.title.before}
            <em>{s.title.em}</em>
          </SplitReveal>
        </div>
        <a
          className="sto-link"
          href={s.reviewsLink.href}
          data-reveal="up"
          style={{ "--rd": "0.5s" } as CSSProperties}
        >
          {s.reviewsLink.label}{" "}
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>
      </div>
      <div className="sto-stage" data-reveal="left">
        <StaggerStories />
      </div>
    </section>
  );
}
