import type { Metadata } from "next";
import { pageMeta, faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/lib/site";
import { ServicesBento } from "@/components/home/ServicesBento";
import { FaqV5, FinalCta, HeroV5, PeopleBand, ProcessCards, WhyUs, WorkPanels } from "@/components/home/Sections";
import { Button, Arrow, Container } from "@/components/ui";

export const metadata: Metadata = pageMeta({
  path: "/",
  title: "Website Design & Web Development Company in India | Makvion",
  description:
    "Makvion Technologies builds fast business websites, D2C e-commerce stores, web apps and Android apps for companies across India. Get a free quote today.",
  keywords: [
    "website design company in India",
    "web development company India",
    "custom business websites India",
    "e-commerce website development India",
    "web app development India",
    "website design agency India",
  ],
});

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs.slice(0, 6))} />
      <link rel="canonical" href="https://makvion.com/" />
      <HeroV5 />
      <section className="bg-white py-24 sm:py-32">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-700"><span className="h-px w-10 bg-brand-500" />What we build</p>
              <h2 className="font-display mt-6 max-w-3xl text-[2.5rem] font-extrabold leading-[1] tracking-[-0.035em] sm:text-[4.4rem]">Everything your business needs to <span className="text-brand-500">win online</span>, built for India.</h2>
            </div>
            <Button href="/services" variant="secondary">All services <Arrow /></Button>
          </div>
          <ServicesBento />
        </Container>
      </section>
      <WorkPanels />
      <WhyUs />
      <PeopleBand />
      <ProcessCards />
      <FaqV5 />
      <FinalCta />
    </>
  );
}
