"use client";

import { SplitReveal } from "@/components/motion/SplitReveal";
import type { CSSProperties, FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { finalCall as c } from "@/content/final-call";
import { site } from "@/content/site";
import { useMotionTier } from "@/hooks/useMotionTier";
import { type EnquiryField, firstName, validateEnquiry } from "@/lib/enquiry";
import { whatsappLink } from "@/lib/whatsapp";
import * as Art from "./final-call-art";
import { sendEnquiry } from "./send-enquiry";
import "./final-call.css";

const TYPING_MS = 850;
const CHIP_MS = 420;

/** The advisor's typing dots. */
function Typing() {
  return (
    <div className="fca-typing" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}

type Bad = Record<EnquiryField, boolean>;
const NOT_BAD: Bad = { name: false, phone: false, consent: false };

/**
 * Final call, variant A: an advisor chat. Tap a course, tap a batch, then leave a name and WhatsApp number.
 * Each new advisor question shows typing dots first (skipped when motion is off).
 */
export function FinalCallSection() {
  const tier = useMotionTier();
  const typingMs = tier === "none" ? 0 : TYPING_MS;
  const rootRef = useRef<HTMLElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const interacted = useRef(false);

  const [at, setAt] = useState(1);
  const [typing, setTyping] = useState<number | null>(null);
  const [course, setCourse] = useState("");
  const [batch, setBatch] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [bad, setBad] = useState<Bad>(NOT_BAD);
  const [error, setError] = useState<EnquiryField | null>(null);
  const [sent, setSent] = useState({ name: "", phone: "" });

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const go = (n: number) => {
    const forward = n > at;
    setAt(n);
    if (forward && n > 1 && typingMs > 0) {
      setTyping(n);
      later(() => setTyping(null), typingMs);
    } else setTyping(null);
  };

  // The section's entry animations wait until it is on screen.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (tier === "none" || typeof IntersectionObserver === "undefined") {
      root.classList.add("is-live");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          root.classList.add("is-live");
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(root);
    return () => io.disconnect();
  }, [tier]);

  // Keep the newest message in view, and move focus to the new step once the advisor has "typed".
  useEffect(() => {
    const thread = threadRef.current;
    if (!thread) return;
    const raf = requestAnimationFrame(() => {
      thread.scrollTop = thread.scrollHeight;
    });
    if (!interacted.current || typing !== null) return () => cancelAnimationFrame(raf);
    const t = setTimeout(() => {
      thread
        .querySelector<HTMLElement>(`[data-step="${at}"] :is(button.fc-chip, input, .fc-reset)`)
        ?.focus({ preventScroll: true });
    }, 450);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, [at, typing]);

  const pick = (step: number, value: string) => {
    if (step !== at) return;
    interacted.current = true;
    if (step === 1) setCourse(value);
    else setBatch(value);
    later(() => go(step + 1), CHIP_MS);
  };

  const check = (next: { name: string; phone: string; consent: boolean }) => {
    const v = validateEnquiry(next);
    setBad(v.bad);
    setError(v.first);
    return v;
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    interacted.current = true;
    const v = check({ name, phone, consent });
    if (v.first) {
      e.currentTarget.querySelector<HTMLInputElement>(`[name="${v.first}"]`)?.focus();
      return;
    }
    setSent({ name: name.trim(), phone: phone.trim() });
    sendEnquiry({ course, batch, name, phone });
    go(4);
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setCourse("");
    setBatch("");
    setName("");
    setPhone("");
    setConsent(false);
    setBad(NOT_BAD);
    setError(null);
    setSent({ name: "", phone: "" });
    setTyping(null);
    setAt(1);
  };

  // While a field is marked wrong, re-check as the student types.
  const edit = (field: "name" | "phone" | "consent", value: string | boolean) => {
    const next = { name, phone, consent, [field]: value } as {
      name: string;
      phone: string;
      consent: boolean;
    };
    if (field === "name") setName(value as string);
    if (field === "phone") setPhone(value as string);
    if (field === "consent") setConsent(value as boolean);
    if (bad[field]) check(next);
  };

  const stepClass = (i: number) =>
    ["fc-step", i <= at && "on", i === at && "cur", i < at && "done", typing === i && "typing"]
      .filter(Boolean)
      .join(" ");

  const style = { "--q": String((at - 1) / 3), "--p": String(Math.min(1, (at - 1) / 2)) } as CSSProperties;

  return (
    <section
      ref={rootRef}
      className="fc fca"
      id="talk-to-advisor"
      data-at={at}
      style={style}
      aria-labelledby="fca-title"
    >
      <div className="fca-left">
        <SplitReveal as="p" className="fc-label" by="words">
          {c.label}
        </SplitReveal>
        <SplitReveal as="h2" className="fc-title" id="fca-title" delay={0.1}>
          {c.title.before}
          <em>{c.title.em}</em>
        </SplitReveal>
        <SplitReveal as="p" className="fc-body" by="words" delay={0.5}>
          {c.body}
        </SplitReveal>
        <a
          className="fc-wa"
          href={whatsappLink(site.whatsappNumber, c.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          data-reveal="left"
          style={{ "--rd": "0.8s" } as CSSProperties}
        >
          <Art.WhatsApp />
          <span>{c.whatsappLabel}</span>
        </a>
        <div
          className="fca-note fc-hand"
          aria-hidden="true"
          data-reveal="fade"
          style={{ "--rd": "1.4s" } as CSSProperties}
        >
          <Art.NoteArrow />
          <span>
            {c.note.line1}
            <br />
            {c.note.line2}
          </span>
        </div>
        <Art.RoughFilter />
      </div>

      <div className="fca-wrap" data-reveal="right" style={{ "--rd": "0.3s" } as CSSProperties}>
        <div className="fca-pal" aria-hidden="true">
          <Art.Pal />
        </div>
        <div className="fca-panel">
          <div className="fca-head">
            <div className="fca-ava">
              <Art.Avatar />
            </div>
            <div>
              <b>{c.advisor.name}</b>
              <small>
                <i />
                {c.advisor.replies}
              </small>
            </div>
            <span className="fca-prog">
              {c.stepWord} {Math.min(at, 3)} / 3
            </span>
          </div>
          <div className="fca-bar" aria-hidden="true">
            <i />
          </div>
          <div className="fca-thread" ref={threadRef} aria-live="polite">
            <p className="fca-bub adv" style={{ animationDelay: ".4s" }}>
              {c.intro}
            </p>

            <div className={stepClass(1)} data-step="1" role="group" aria-labelledby="fca-q1">
              <Typing />
              <p className="fca-bub adv" id="fca-q1">
                {c.q1}
              </p>
              <div className="fca-act">
                <div className="fc-chips fc-courses">
                  {[c.helpChoose, ...c.courses].map((val) => (
                    <button
                      key={val}
                      type="button"
                      className={val === c.helpChoose ? "fc-chip help" : "fc-chip"}
                      aria-pressed={course === val}
                      onClick={() => pick(1, val)}
                    >
                      {val}
                    </button>
                  ))}
                </div>
                <span className="fc-swipe" aria-hidden="true">
                  {c.swipe}
                </span>
              </div>
              <p className="fca-bub me">
                <span>{course}</span>
                <button type="button" className="fc-edit" onClick={() => go(1)}>
                  {c.change}
                </button>
              </p>
            </div>

            <div className={stepClass(2)} data-step="2" role="group" aria-labelledby="fca-q2">
              <Typing />
              <p className="fca-bub adv" id="fca-q2">
                {c.q2}
              </p>
              <div className="fca-act">
                <div className="fc-chips">
                  {c.batches.map((b) => (
                    <button
                      key={b.value}
                      type="button"
                      className="fc-chip big"
                      aria-pressed={batch === b.value}
                      onClick={() => pick(2, b.value)}
                    >
                      <b>{b.value}</b>
                      <small>{b.small}</small>
                    </button>
                  ))}
                </div>
              </div>
              <p className="fca-bub me">
                <span>{batch}</span>
                {c.batchSuffix}
                <button type="button" className="fc-edit" onClick={() => go(2)}>
                  {c.change}
                </button>
              </p>
            </div>

            <div className={stepClass(3)} data-step="3" role="group" aria-labelledby="fca-q3">
              <Typing />
              <p className="fca-bub adv" id="fca-q3">
                {c.q3}
              </p>
              <div className="fca-act">
                <form className="fca-form" noValidate onSubmit={submit}>
                  <label className={bad.name ? "fc-field bad" : "fc-field"}>
                    <span>{c.fields.name.label}</span>
                    <input
                      name="name"
                      autoComplete="name"
                      placeholder={c.fields.name.placeholder}
                      value={name}
                      aria-invalid={bad.name}
                      aria-describedby="fca-err"
                      onChange={(e) => edit("name", e.target.value)}
                    />
                  </label>
                  <label className={bad.phone ? "fc-field bad" : "fc-field"}>
                    <span>{c.fields.phone.label}</span>
                    <input
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder={c.fields.phone.placeholder}
                      value={phone}
                      aria-invalid={bad.phone}
                      aria-describedby="fca-err"
                      onChange={(e) => edit("phone", e.target.value)}
                    />
                  </label>
                  <label className={bad.consent ? "fc-consent bad" : "fc-consent"}>
                    <input
                      type="checkbox"
                      name="consent"
                      checked={consent}
                      onChange={(e) => edit("consent", e.target.checked)}
                    />
                    <span>
                      {c.fields.consent} <a href={c.fields.privacy.href}>{c.fields.privacy.label}</a>
                    </span>
                  </label>
                  <p className="fc-err" id="fca-err" role="alert">
                    {error ? c.errors[error] : ""}
                  </p>
                  <button type="submit" className="fc-send">
                    {c.send}
                  </button>
                  <span className="fc-small">{c.small}</span>
                </form>
              </div>
              <p className="fca-bub me">
                <span>{sent.name}</span> \u00b7 <span>{sent.phone}</span>
              </p>
            </div>

            <div className={stepClass(4)} data-step="4">
              <Typing />
              <div className="fca-done">
                <span className="fca-check">
                  <Art.Check />
                </span>
                <p className="fca-bub adv">
                  {c.done.before}
                  <span>{firstName(sent.name)}</span>
                  {c.done.middle}
                  <b>{course}</b>
                  {c.done.after}
                </p>
              </div>
              <button type="button" className="fc-reset" style={{ alignSelf: "flex-start" }} onClick={reset}>
                {c.reset}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
