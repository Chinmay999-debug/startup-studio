import { Reveal } from "@/components/site/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How long does a website take?",
    a: "Most business websites go live in two to three weeks once we have your content. Custom software runs in milestones, scoped after the first call.",
  },
  {
    q: "What does the ₹15,000 website include?",
    a: "A fully custom, responsive website with modern UI/UX, WhatsApp integration, contact forms and basic SEO. Domain and hosting are billed separately.",
  },
  {
    q: "How is custom software priced?",
    a: "It depends on scope. We map your workflow first, then quote a fixed price per milestone so you always know what the next step costs.",
  },
  {
    q: "Do you only work with clinics?",
    a: "No. Clinics and education businesses are where we have shipped most, but the approach fits any business with a workflow worth systemising.",
  },
  {
    q: "Do you maintain what you build?",
    a: "Yes. We stay on after launch for changes, monitoring and improvements.",
  },
  {
    q: "Who owns the code?",
    a: "You do. On delivery, the codebase and accounts are yours.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="py-28 md:py-40">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.1] sm:text-4xl">
            Questions, answered.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q} className="border-b border-border">
                <AccordionTrigger className="py-5 text-left text-[1rem] font-medium tracking-tight hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 pr-6 text-[0.92rem] leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
