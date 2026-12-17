import { Container } from "@/components/ui/Container";

type Props = { id: string; label: string; title: string; tone?: "ivory" | "burgundy" };

/**
 * Temporary stand-in for a homepage section that is not built yet.
 * Each section replaces this with its real component, one branch at a time.
 */
export function SectionPlaceholder({ id, label, title, tone = "ivory" }: Props) {
  const dark = tone === "burgundy";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      data-placeholder
      className={dark ? "bg-burgundy text-ivory" : "bg-ivory text-burgundy"}
    >
      <Container className="py-28">
        <p className={`text-sm font-semibold tracking-[0.14em] uppercase ${dark ? "text-gold" : ""}`}>
          {label}
        </p>
        <h2 id={`${id}-title`} className="mt-4 font-serif text-5xl font-bold">
          {title}
        </h2>
        <p className="mt-4 text-sm opacity-70">This section is built in its own step.</p>
      </Container>
    </section>
  );
}
