"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { stories, storiesSection as s, type Story } from "@/content/stories";
import { cardPosition, cardTransform, rotate } from "./stagger";

const WIDE = "(min-width: 640px)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useWide = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE).matches,
    () => true,
  );

type Card = { key: number; story: Story };

/**
 * StaggerTestimonials (from the approved canvas): a fanned row of square cards; the centre card is burgundy.
 * Click a card or use the arrows to bring a story to the centre.
 */
export function StaggerStories() {
  const cardSize = useWide() ? 365 : 290;
  const [cards, setCards] = useState<{ list: Card[]; next: number }>(() => ({
    list: stories.map((story, key) => ({ key, story })),
    next: stories.length,
  }));

  const move = (steps: number) => {
    if (steps === 0) return;
    setCards(({ list, next }) => {
      const n = list.length;
      const k = Math.abs(steps) % n;
      // Cards that wrap round get a fresh key so they slide in from the far side instead of across the row.
      const rotated = rotate(list, steps);
      const moved = steps > 0 ? rotated.slice(n - k) : rotated.slice(0, k);
      const movedKeys = new Set(moved.map((c) => c.key));
      let fresh = next;
      return {
        list: rotated.map((c) => (movedKeys.has(c.key) ? { ...c, key: fresh++ } : c)),
        next: fresh,
      };
    });
  };

  return (
    <div className="sto-scope" role="region" aria-roledescription="carousel" aria-label={s.carouselLabel}>
      {cards.list.map(({ key, story }, index) => {
        const position = cardPosition(index, cards.list.length);
        const center = position === 0;
        return (
          <figure
            key={key}
            className={center ? "sto-card is-center" : "sto-card"}
            style={{
              width: cardSize,
              height: cardSize,
              transform: cardTransform(position, cardSize),
            }}
            aria-current={center ? "true" : undefined}
            onClick={() => move(position)}
          >
            <span className="sto-corner" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element -- tiny placeholder avatars, no optimisation needed */}
            <img className="sto-avatar" src={story.img} alt="" width={48} height={56} />
            <blockquote className="sto-quote">&ldquo;{story.quote}&rdquo;</blockquote>
            <figcaption className="sto-by">- {story.by}</figcaption>
          </figure>
        );
      })}
      <div className="sto-nav">
        <button type="button" className="sto-arrow" onClick={() => move(-1)} aria-label={s.prev}>
          <ChevronLeft aria-hidden="true" />
        </button>
        <button type="button" className="sto-arrow" onClick={() => move(1)} aria-label={s.next}>
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
