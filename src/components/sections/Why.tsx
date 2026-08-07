import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { Blocks, Cpu, Layers, LifeBuoy, Sparkles, Timer } from "lucide-react";

const items = [
  {
    icon: Blocks,
    title: "Custom built",
    body: "No templates, no theme wrestling. Built from the workflow up.",
  },
  {
    icon: Cpu,
    title: "Modern tech stack",
    body: "React, TypeScript and Postgres. Boring where it matters, sharp where it counts.",
  },
  {
    icon: Sparkles,
    title: "AI assisted development",
    body: "We use AI to move faster without shipping code we don't understand.",
  },
  {
    icon: Layers,
    title: "Scalable architecture",
    body: "Structured so your tenth feature is as easy as your first.",
  },
  {
    icon: LifeBuoy,
    title: "Long-term support",
    body: "We stay on after launch. Software is a relationship, not a handoff.",
  },
  {
    icon: Timer,
    title: "Fast delivery",
    body: "Websites in weeks. Software in focused, shippable milestones.",
  },
];

export function Why() {
  return (
    <section className="py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Why Startup Setup</p>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.1] sm:text-4xl md:text-5xl">
            Built by people who ship products.
          </h2>
        </Reveal>

        <Stagger className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {items.map((i) => (
            <StaggerItem key={i.title} className="bg-background">
              <div className="group h-full p-7 transition-colors duration-500 hover:bg-surface sm:p-8">
                <span className="inline-flex size-9 items-center justify-center rounded-xl border border-border bg-surface text-primary transition-transform duration-500 group-hover:-translate-y-0.5">
                  <i.icon className="size-4" />
                </span>
                <h3 className="mt-5 text-[1.02rem] font-semibold tracking-tight">{i.title}</h3>
                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-muted-foreground">
                  {i.body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
