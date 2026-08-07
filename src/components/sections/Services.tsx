import { Reveal } from "@/components/site/Reveal";
import { BrowserFrame, CrmMock, WebsiteMock } from "@/components/site/mockups";
import { Check } from "lucide-react";

const websiteIncludes = [
  "Fully custom website",
  "Responsive design",
  "Modern UI/UX",
  "WhatsApp integration",
  "Contact forms",
  "Basic SEO",
];

const presenceIncludes = [
  "Google Business Profile setup",
  "Google Maps setup",
  "Verification assistance",
  "Business profile optimization",
  "Local SEO foundation",
];

const softwareExamples = [
  "CRM",
  "ERP",
  "Clinic Management",
  "Hospital Management",
  "Inventory Systems",
  "Booking Platforms",
  "Dashboards",
  "Admin Panels",
  "Automation Software",
  "Internal Business Software",
  "AI-powered Workflows",
];

export function Services() {
  return (
    <section id="services" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">What we build</p>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.1] sm:text-4xl md:text-5xl">
            Two services. Nothing average.
          </h2>
          <p className="mt-5 text-[0.98rem] leading-relaxed text-muted-foreground">
            We do two things exceptionally well instead of twenty things adequately.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Service 01 */}
          <Reveal className="group h-full">
            <article className="flex h-full flex-col rounded-3xl border border-border bg-background p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-8">
              <header className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                <div className="min-w-0">
                  <span className="font-mono text-[0.7rem] text-muted-foreground">01</span>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">Business Websites</h3>
                </div>
                <div className="shrink-0 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium">
                  Starting at ₹15,000
                </div>
              </header>

              <div className="mt-7 overflow-hidden rounded-2xl border border-border bg-surface p-3">
                <div className="transition-transform duration-700 group-hover:-translate-y-1">
                  <BrowserFrame url="physiozen.in" className="shadow-lift">
                    <WebsiteMock label="PhysioZen" />
                  </BrowserFrame>
                </div>
              </div>

              <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                {websiteIncludes.map((i) => (
                  <li key={i} className="flex items-center gap-2.5 text-[0.86rem]">
                    <Check className="size-3.5 shrink-0 text-teal" />
                    <span className="min-w-0 truncate">{i}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">
                Domain &amp; hosting are billed separately.
              </p>

              <div className="mt-7 rounded-2xl border border-border bg-surface p-5">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                  <h4 className="min-w-0 text-[0.95rem] font-semibold tracking-tight">
                    Business Presence Package
                  </h4>
                  <span className="shrink-0 text-sm font-semibold">₹20,000</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Everything in the website package, plus
                </p>
                <ul className="mt-3 grid gap-2">
                  {presenceIncludes.map((i) => (
                    <li key={i} className="flex items-center gap-2.5 text-[0.84rem]">
                      <span className="size-1 shrink-0 rounded-full bg-primary" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>

          {/* Service 02 */}
          <Reveal delay={0.1} className="group h-full">
            <article className="flex h-full flex-col rounded-3xl border border-border bg-background p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-8">
              <header className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                <div className="min-w-0">
                  <span className="font-mono text-[0.7rem] text-muted-foreground">02</span>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">Custom Software</h3>
                </div>
                <div className="shrink-0 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium">
                  Scoped per project
                </div>
              </header>

              <div className="mt-7 overflow-hidden rounded-2xl border border-border bg-surface p-3">
                <div className="transition-transform duration-700 group-hover:-translate-y-1">
                  <BrowserFrame url="app.saralvidya.com/pipeline" className="shadow-lift">
                    <CrmMock />
                  </BrowserFrame>
                </div>
              </div>

              <p className="mt-7 text-[0.9rem] leading-relaxed text-muted-foreground">
                Every system is built specifically around each client's workflow.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {softwareExamples.map((i) => (
                  <span
                    key={i}
                    className="rounded-full border border-border px-3 py-1.5 text-[0.8rem] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
