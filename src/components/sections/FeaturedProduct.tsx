import { motion } from "motion/react";
import { Reveal } from "@/components/site/Reveal";
import { BrowserFrame, ClinicDashboardMock, FloatCard } from "@/components/site/mockups";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

export function FeaturedProduct() {
  return (
    <section id="product" className="relative overflow-hidden py-28 md:py-40">
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-border" />
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="eyebrow">Our product</p>
            <div className="mt-5 flex items-center gap-3">
              <span className="size-9 rounded-xl bg-gradient-brand shadow-soft" />
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Healvo</h2>
            </div>
            <p className="mt-6 text-xl leading-snug tracking-tight sm:text-2xl">
              Practice management software built for dental clinics.
            </p>
            <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-muted-foreground">
              Appointments, treatment records, billing and recalls in one calm interface. Built and
              owned by Startup Setup.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button variant="accent" size="xl" asChild>
                <a href="https://healvo.in" target="_blank" rel="noreferrer">
                  Learn more <ArrowUpRight className="size-4" />
                </a>
              </Button>
              <span className="text-xs text-muted-foreground">healvo.in</span>
            </div>
          </Reveal>

          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <BrowserFrame url="app.healvo.in">
              <ClinicDashboardMock />
            </BrowserFrame>
            <FloatCard
              title="Recalls automated"
              value="WhatsApp + Email"
              className="float-slow absolute -bottom-8 left-4 hidden sm:block"
              accent="teal"
            />
            <div className="pointer-events-none absolute -inset-x-6 -bottom-8 -z-10 h-28 rounded-full bg-violet/20 blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
