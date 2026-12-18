"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { WhatsAppIcon } from "@/components/illustrations/icons/WhatsAppIcon";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { howItWorks, ROAD, ROAD_PHONE, ROAD_PHONE_SIZE, steps } from "@/content/how-it-works";
import { site } from "@/content/site";
import { useMotionTier } from "@/hooks/useMotionTier";
import { whatsappLink } from "@/lib/whatsapp";
import { drawProgress, stepProgress } from "./road-math";
import "./how-it-works.css";

const PHONE = "(max-width: 640px)";
function subscribePhone(cb: () => void) {
  const mq = window.matchMedia(PHONE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const isPhone = () => window.matchMedia(PHONE).matches;

type LottieAnim = {
  goToAndPlay: (v: number, isFrame?: boolean) => void;
  goToAndStop: (v: number, isFrame?: boolean) => void;
  destroy: () => void;
};

/**
 * How it works: the dark road draws itself as you scroll (with a soft lag), and each step's icon tile,
 * words and note pop in with a bounce when the road reaches them; the icon then loops.
 * Reduced motion: drawn, still, nothing moves.
 */
export function HowItWorksSection() {
  const secRef = useRef<HTMLElement>(null);
  const inkRef = useRef<SVGPathElement>(null);
  const inkPhoneRef = useRef<SVGPathElement>(null);
  const animsRef = useRef<(LottieAnim | undefined)[]>([]);
  const tier = useMotionTier();
  // Phones draw their own road; the scroll drawing follows whichever road is shown.
  const phone = useSyncExternalStore(subscribePhone, isPhone, () => false);

  // Lottie icons load only when the section comes near the screen.
  useEffect(() => {
    const sec = secRef.current;
    // Without IntersectionObserver (very old browsers) the steps show without icons.
    if (!sec || typeof IntersectionObserver === "undefined") return;
    const anims = animsRef.current;
    let cancelled = false;
    const io = new IntersectionObserver(
      async (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        try {
          const lottie = (await import("lottie-web/build/player/lottie_light")).default;
          const els = Array.from(sec.querySelectorAll<HTMLElement>(".lot"));
          await Promise.all(
            els.map(async (el, i) => {
              const res = await fetch(`/lottie/${el.dataset.k}.json`);
              if (!res.ok || cancelled) return;
              const data = await res.json();
              if (cancelled) return;
              el.textContent = "";
              const a = lottie.loadAnimation({
                container: el,
                renderer: "svg",
                loop: true,
                autoplay: false,
                animationData: data,
              });
              a.goToAndStop(0, true);
              anims[i] = a;
            }),
          );
          if (!cancelled) sec.dispatchEvent(new Event("hiw:lottie"));
        } catch (err) {
          console.error("How it works icons failed to load", err);
        }
      },
      { rootMargin: "100% 0px 100% 0px" },
    );
    io.observe(sec);
    return () => {
      cancelled = true;
      io.disconnect();
      anims.forEach((a) => a?.destroy());
      anims.length = 0;
    };
  }, [tier]);

  // Scroll-scrubbed road and step pops.
  useEffect(() => {
    const sec = secRef.current;
    const ink = phone ? inkPhoneRef.current : inkRef.current;
    if (!sec || !ink || tier === "none" || typeof ink.getTotalLength !== "function") return;
    const road = ink.ownerSVGElement;
    const blocks = Array.from(sec.querySelectorAll<HTMLElement>(".blk"));
    const stage = sec.querySelector<HTMLElement>(".stage");
    const startCap = road?.querySelector<SVGCircleElement>(".cap-s") ?? null;
    const endCap = road?.querySelector<SVGCircleElement>(".cap-e") ?? null;
    if (!stage) return;
    // Measured once and stored with the steps: measuring on load froze phones for seconds.
    const at = steps.map((s) => (phone ? s.phone.at : s.at));
    const playing = steps.map(() => false);

    ink.style.strokeDasharray = "1 1";
    sec.classList.add("is-live");

    const target = () => {
      const st = stage.getBoundingClientRect();
      const c = startCap ? startCap.getBoundingClientRect() : st;
      return drawProgress(window.innerHeight, c.top + c.height / 2, st.bottom);
    };

    let cur = target();
    let raf = 0;
    let last = 0;

    const paint = (p: number) => {
      ink.style.strokeDashoffset = `${1 - p}px`;
      endCap?.classList.toggle("on", p > 0.995);
      blocks.forEach((b, i) => {
        const q = stepProgress(p, at[i]);
        b.style.setProperty("--q", q.toFixed(4));
        const a = animsRef.current[i];
        if (!a) return;
        if (q > 0.3 && !playing[i]) {
          playing[i] = true;
          a.goToAndPlay(0, true);
        } else if (q < 0.02 && playing[i]) {
          playing[i] = false;
          a.goToAndStop(0, true);
        }
      });
    };

    const tick = () => {
      const now = performance.now();
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
      last = now;
      const t = target();
      cur += (t - cur) * (1 - Math.exp(-dt / 0.32));
      if (Math.abs(t - cur) < 0.0005) cur = t;
      paint(cur);
      raf = Math.abs(t - cur) > 0 ? requestAnimationFrame(tick) : 0;
      if (!raf) last = 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onIcons = () => paint(cur);

    paint(cur);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    sec.addEventListener("hiw:lottie", onIcons);
    kick();

    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      sec.removeEventListener("hiw:lottie", onIcons);
      cancelAnimationFrame(raf);
      sec.classList.remove("is-live");
      ink.style.strokeDasharray = "";
      ink.style.strokeDashoffset = "";
      endCap?.classList.remove("on");
      blocks.forEach((b) => b.style.removeProperty("--q"));
    };
  }, [tier, phone]);

  return (
    <section ref={secRef} className="hiw" id="how-it-works" aria-labelledby="hiw-title">
      <div className="hiw-in">
        <header className="hiw-head">
          <SplitReveal as="p" className="hiw-label" by="words">
            {howItWorks.label}
          </SplitReveal>
          <SplitReveal as="h2" className="hiw-title" id="hiw-title" delay={0.1}>
            {howItWorks.title.before}
            <em>{howItWorks.title.em}</em>
            {howItWorks.title.after}
          </SplitReveal>
        </header>
        <div className="stage">
          <svg className="road-desk" viewBox="0 0 1440 1568" aria-hidden="true">
            <path className="road ghost" d={ROAD} />
            <path ref={inkRef} className="road ink" pathLength={1} d={ROAD} />
            <circle className="cap cap-s" cx="1440.0" cy="123.7" r="15" />
            <circle className="cap cap-e" cx="0.0" cy="1434.0" r="15" />
          </svg>
          <svg
            className="road-phone"
            viewBox={`0 0 ${ROAD_PHONE_SIZE.w} ${ROAD_PHONE_SIZE.h}`}
            aria-hidden="true"
          >
            <path className="road ghost" d={ROAD_PHONE} />
            <path ref={inkPhoneRef} className="road ink" pathLength={1} d={ROAD_PHONE} />
            <circle className="cap cap-s" cx="392" cy="10" r="9" />
            <circle className="cap cap-e" cx="330" cy="1010" r="9" />
          </svg>
          <ol className="blks">
            {steps.map((s, i) => (
              <li
                key={s.icon}
                className={`blk pill-${s.side} lay-side ph-${s.phone.x < ROAD_PHONE_SIZE.w / 2 ? "l" : "r"}`}
                style={{ left: `${s.leftPct}%`, top: `${s.topPct}%`, "--py": s.phone.y } as CSSProperties}
                data-x={s.x}
                data-y={s.y}
                data-at={s.at}
                data-px={s.phone.x}
                data-py={s.phone.y}
                data-at-phone={s.phone.at}
              >
                <span className="w w1">{s.left}</span>
                <span className="tile" aria-hidden="true">
                  <span className="lot" data-k={s.icon} />
                </span>
                <span className="w w2">{s.right}</span>
                <span className="words" aria-hidden="true">
                  {s.left} {s.right}
                </span>
                <span className="pill">
                  <b className="sr">Step {i + 1}: </b>
                  {s.note}
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="hiw-cta" data-reveal="up">
          <a
            href={whatsappLink(site.whatsappNumber, howItWorks.cta.message)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon /> {howItWorks.cta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
