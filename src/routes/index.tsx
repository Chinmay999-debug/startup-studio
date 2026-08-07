import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { FeaturedProduct } from "@/components/sections/FeaturedProduct";
import { Work } from "@/components/sections/Work";
import { Why } from "@/components/sections/Why";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Startup Setup — Websites & custom software studio" },
      {
        name: "description",
        content:
          "Startup Setup is a software studio. We design and build modern business websites and custom software, and we build our own products like Healvo.",
      },
      { property: "og:title", content: "Startup Setup — Websites & custom software studio" },
      {
        property: "og:description",
        content:
          "Business websites from ₹15,000 and custom software built around your workflow. Makers of Healvo.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Nav />
      <main>
        <Hero />
        <Services />
        <FeaturedProduct />
        <Work />
        <Why />
        <Process />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
