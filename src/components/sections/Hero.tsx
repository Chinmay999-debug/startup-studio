import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { BrowserFrame, ClinicDashboardMock, FloatCard } from "@/components/site/mockups";
import { ArrowRight } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 md:pt-40">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-glow opacity-70" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] grid-lines opacity-[0.35] [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-[0.72rem] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-teal" />
            Software studio · Two services, done properly
          </span>

          <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl md:text-[4.25rem]">
            Software built around
            <br className="hidden sm:block" /> <span className="text-gradient">your business.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-[1rem] leading-relaxed text-muted-foreground sm:text-lg">
            We design and build modern websites and custom software that help businesses grow.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button variant="hero" size="xl" className="w-full sm:w-auto" asChild>
              <a href="#contact">
                Start your project <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button variant="quiet" size="xl" className="w-full sm:w-auto" asChild>
              <a href="#work">View our work</a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease }}
          className="relative mx-auto mt-16 max-w-5xl md:mt-20"
        >
          <BrowserFrame url="app.healvo.in/today">
            <ClinicDashboardMock />
          </BrowserFrame>

          <FloatCard
            title="Deployed"
            value="12 projects live"
            className="float-slow absolute -left-3 top-24 hidden md:block"
            accent="teal"
          />
          <FloatCard
            title="Avg. delivery"
            value="3–5 weeks"
            className="float-slower absolute -right-4 bottom-16 hidden md:block"
          />
          <div className="pointer-events-none absolute inset-x-8 -bottom-6 -z-10 h-24 rounded-full bg-primary/20 blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
