import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { About, Approach, Contact, Footer, Hero, Highlights, Services, Work, useReveal } from "@/components/portfolio/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sakith Lomitha — Security Researcher & Penetration Tester" },
      { name: "description", content: "Sakith Lomitha: offensive testing, vulnerability research and security tooling with clear, responsible reporting." },
      { property: "og:title", content: "Sakith Lomitha — Security Researcher & Penetration Tester" },
      { property: "og:description", content: "Offensive testing, vulnerability research and security tooling." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Navbar />
      <main className="portfolio-shell">
        <Hero />
        <Highlights />
        <Services />
        <Approach />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
