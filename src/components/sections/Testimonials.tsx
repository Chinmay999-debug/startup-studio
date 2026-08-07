import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Reveal } from "@/components/site/Reveal";
import { ArrowLeft, ArrowRight } from "lucide-react";

// Placeholder testimonials — replace the copy, name, role and company here.
const testimonials = [
  {
    quote:
      "They asked better questions than our last two vendors combined, then built exactly what we described.",
    name: "Placeholder Name",
    role: "Founder",
    company: "Clinic Group",
  },
  {
    quote:
      "Our enquiries stopped falling through the cracks. The follow-ups now run without anyone remembering to send them.",
    name: "Placeholder Name",
    role: "Operations Head",
    company: "Education Company",
  },
  {
    quote:
      "The website looks like it belongs to a much bigger practice. Patients book on WhatsApp before they call.",
    name: "Placeholder Name",
    role: "Owner",
    company: "Physiotherapy Clinic",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i] ?? testimonials[0]!;

  const go = (d: number) => setI((v) => (v + d + testimonials.length) % testimonials.length);

  return (
    <section className="bg-surface py-28 md:py-40">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <Reveal>
          <p className="eyebrow text-center">Clients</p>
        </Reveal>

        <div className="relative mt-10 min-h-[240px] sm:min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <p className="text-balance text-[1.4rem] font-medium leading-snug tracking-tight sm:text-3xl md:text-[2.1rem]">
                “{t.quote}”
              </p>
              <footer className="mt-8 flex items-center justify-center gap-3">
                <span className="size-9 rounded-full bg-gradient-brand opacity-90" />
                <span className="text-left">
                  <span className="block text-[0.88rem] font-medium">{t.name}</span>
                  <span className="block text-[0.8rem] text-muted-foreground">
                    {t.role} · {t.company}
                  </span>
                </span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            aria-label="Previous testimonial"
            onClick={() => go(-1)}
            className="flex size-10 items-center justify-center rounded-full border border-border bg-background transition-colors hover:bg-surface-2"
          >
            <ArrowLeft className="size-4" />
          </button>
          <div className="flex gap-1.5">
            {testimonials.map((_, n) => (
              <button
                key={n}
                aria-label={`Testimonial ${n + 1}`}
                onClick={() => setI(n)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  n === i ? "w-6 bg-foreground" : "w-1.5 bg-border"
                }`}
              />
            ))}
          </div>
          <button
            aria-label="Next testimonial"
            onClick={() => go(1)}
            className="flex size-10 items-center justify-center rounded-full border border-border bg-background transition-colors hover:bg-surface-2"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
