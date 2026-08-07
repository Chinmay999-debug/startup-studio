import { motion } from "motion/react";
import { Reveal } from "@/components/site/Reveal";

const steps = [
  { title: "Discover", body: "We map how your business actually works today." },
  { title: "Design", body: "Screens and flows first, so nothing is built twice." },
  { title: "Develop", body: "Shipped in milestones you can see and use." },
  { title: "Launch", body: "Deploy, test on real data, hand over the keys." },
  { title: "Support", body: "Improvements, monitoring and changes as you grow." },
];

export function Process() {
  return (
    <section id="process" className="py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">How we work</p>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.1] sm:text-4xl md:text-5xl">
            Five steps. No surprises.
          </h2>
        </Reveal>

        <div className="relative mt-16">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-border md:left-1/2" />
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "top" }}
            className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-brand md:left-1/2"
          />

          <ol className="space-y-10 md:space-y-16">
            {steps.map((s, i) => (
              <li key={s.title} className="relative pl-12 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                  className="absolute left-0 top-1.5 size-[31px] rounded-full border border-border bg-background text-center font-mono text-[10px] leading-[29px] text-muted-foreground md:left-1/2 md:-translate-x-1/2"
                >
                  {String(i + 1).padStart(2, "0")}
                </motion.span>

                <Reveal
                  delay={i * 0.05}
                  className={
                    i % 2 === 0
                      ? "md:col-start-1 md:text-right md:pr-4"
                      : "md:col-start-2 md:pl-4"
                  }
                >
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{s.title}</h3>
                  <p className="mt-2.5 max-w-sm text-[0.92rem] leading-relaxed text-muted-foreground md:inline-block">
                    {s.body}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
