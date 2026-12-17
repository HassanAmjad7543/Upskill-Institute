/** Frequently asked questions. The first question is open when the page loads. */
export const faqSection = {
  label: "Frequently asked questions",
  title: { line1: "Things you", before: "might ", em: "ask." },
  illustrationLabel: "A chef's hat character dozing on a rolling pin",
} as const;

export type Faq = { q: string; a: string };

export const faqs: readonly Faq[] = [
  {
    q: "Will this course get me a job?",
    a: "No course can promise a job, and we won’t either. You learn the practical skills kitchens, cafés and restaurants look for, and you get a certificate when you finish.",
  },
  {
    q: "Is the certificate recognised?",
    a: "Every student who completes a course receives a certificate from Upskill Star Institute, a KHDA-approved training centre in Dubai. It is not a City & Guilds diploma. If you need an international qualification, ask us and we’ll explain your options honestly.",
  },
  {
    q: "Can I study while I work?",
    a: "Yes. We run weekday, evening and weekend batches: [times].",
  },
  {
    q: "How much does a course cost?",
    a: "Fees depend on the course and batch. Message us on WhatsApp and an advisor sends the current fee and payment options.",
  },
  {
    q: "Do I need experience?",
    a: "Not for most courses. Chef de Partie Development is for working commis chefs. Three courses are for ages 21 and over: Private Chef Skills, F&B Cost Control, and Cloud Kitchen Business Setup.",
  },
];
