import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { BrowserFrame, CrmMock, WebsiteMock } from "@/components/site/mockups";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Project = {
  n: string;
  name: string;
  url: string;
  summary: string;
  delivered: string[];
  visual: ReactNode;
};

const projects: Project[] = [
  {
    n: "01",
    name: "PhysioZen Physiotherapy",
    url: "physiozen.in",
    summary: "A clean clinic website with direct WhatsApp booking.",
    delivered: ["Business Website", "Google Business Profile Setup"],
    visual: <WebsiteMock label="PhysioZen" />,
  },
  {
    n: "02",
    name: "Arise Physiotherapy",
    url: "arisephysio.in",
    summary: "Local-first presence built to be found on Maps and search.",
    delivered: ["Business Website", "Google Business Profile Setup"],
    visual: <WebsiteMock label="Arise" />,
  },
  {
    n: "03",
    name: "Saral Vidya",
    url: "app.saralvidya.com",
    summary: "A CRM shaped around their admissions workflow, with follow-ups on autopilot.",
    delivered: [
      "Custom CRM",
      "Email Automation",
      "WhatsApp Automation",
      "Custom Workflow Management",
    ],
    visual: <CrmMock />,
  },
];

export function Work() {
  return (
    <section id="work" className="bg-surface py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Our work</p>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.1] sm:text-4xl md:text-5xl">
            Shipped, and in daily use.
          </h2>
        </Reveal>

        <Stagger className="mt-14 space-y-6">
          {projects.map((p, i) => (
            <StaggerItem key={p.name}>
              <article className="group grid gap-8 rounded-3xl border border-border bg-background p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-8 lg:grid-cols-[1fr_1.25fr] lg:items-center">
                <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
                  <span className="font-mono text-[0.7rem] text-muted-foreground">{p.n}</span>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-[1.7rem]">
                    {p.name}
                  </h3>
                  <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-muted-foreground">
                    {p.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.delivered.map((d) => (
                      <span
                        key={d}
                        className="rounded-full bg-surface-2 px-3 py-1.5 text-[0.78rem] text-foreground/80"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                  <span className="mt-7 inline-flex items-center gap-1.5 text-[0.82rem] font-medium text-primary">
                    Case study
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <div
                  className={`overflow-hidden rounded-2xl bg-surface p-3 ${i % 2 === 1 ? "lg:order-1" : ""}`}
                >
                  <div className="transition-transform duration-700 group-hover:scale-[1.015]">
                    <BrowserFrame url={p.url}>{p.visual}</BrowserFrame>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
