import { storiesSection as s } from "@/content/stories";
import { StaggerStories } from "./StaggerStories";
import "./stories.css";

/** Student stories: heading with a link to the Google reviews, then the stagger carousel. */
export function StoriesSection() {
  return (
    <section className="sto" id="stories" aria-labelledby="sto-title">
      <div className="sto-head">
        <div>
          <p className="sto-label">{s.label}</p>
          <h2 className="sto-title" id="sto-title">
            {s.title.before}
            <em>{s.title.em}</em>
          </h2>
        </div>
        <a className="sto-link" href={s.reviewsLink.href}>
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
      <div className="sto-stage">
        <StaggerStories />
      </div>
    </section>
  );
}
