import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function FinalCta() {
  return (
    <section id="contact" className="px-4 pb-16 sm:px-5 md:px-8">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-ink px-6 py-24 text-center sm:px-10 md:rounded-[2.5rem] md:py-36">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-[0.07]" />
        <div className="pointer-events-none absolute -top-24 left-1/2 size-[420px] -translate-x-1/2 rounded-full bg-primary/25 blur-[110px]" />

        <Reveal className="relative">
          <h2 className="mx-auto max-w-3xl text-[2.1rem] font-semibold leading-[1.06] tracking-tight text-background sm:text-5xl md:text-[3.75rem]">
            Let's build software your business deserves.
          </h2>
          <p className="mx-auto mt-6 max-w-md text-[0.98rem] leading-relaxed text-background/60">
            One call. We'll tell you honestly whether we're the right studio for it.
          </p>
          <div className="mt-10">
            <Button variant="onDark" size="xl" className="w-full sm:w-auto" asChild>
              <a href="mailto:hello@startupsetup.in">
                Book a free consultation <ArrowRight className="size-4" />
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
