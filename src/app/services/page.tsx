import type { Metadata } from "next";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import Link from "next/link";
import { Arrow, Button, Container } from "@/components/ui";
import { serviceLandings } from "@/lib/seo-pages";
import { FinalCta, Kicker, ProcessCards } from "@/components/home/Sections";
import { ServicesDetail } from "@/components/ServicesDetail";

export const metadata: Metadata = pageMeta({
  path: "/services",
  title: "Web Design, SEO, Automation & Digital Services | Makvion",
  description:
    "Custom websites, WordPress, Shopify & Dukaan stores, SEO & GEO, Google Business Profile, Instagram & WhatsApp automation, and digital ops in India.",
  keywords: [
    "web design and development services India",
    "WordPress and Shopify setup India",
    "SEO and GEO services India",
    "Google Business Profile optimization India",
    "Instagram and WhatsApp automation India",
  ],
});

const SERVICE_PILLARS = [
  {
    id: "pillar-web",
    kicker: "01 · Websites & Platforms",
    title: "Custom websites, WordPress, Shopify, Dukaan & apps",
    summary:
      "Whether you want a custom-coded Next.js site, an easy-to-edit WordPress/WooCommerce build, or a polished Shopify, Dukaan, Wix, or Webflow store.",
    slugs: [
      "business-websites",
      "wordpress-websites",
      "shopify-ecommerce",
      "ecommerce-websites",
      "website-redesign",
      "web-applications",
    ],
  },
  {
    id: "pillar-search",
    kicker: "02 · SEO, GEO & Local Search",
    title: "Get found on Google Search, Google Maps & AI engines",
    summary:
      "Technical SEO, on-page optimisation, Google Business Profile management, and Generative Engine Optimization (GEO) for ChatGPT and Perplexity.",
    slugs: ["seo-services", "geo-ai-search", "google-business-profile"],
  },
  {
    id: "pillar-automation",
    kicker: "03 · Social & Chat Automation",
    title: "Instagram Comment-to-DM, WhatsApp & social handles",
    summary:
      "Automate replies across Instagram, Facebook Messenger, and WhatsApp Business—and keep your social handles clean, active, and on-brand.",
    slugs: ["social-whatsapp-automation", "social-media-management"],
  },
  {
    id: "pillar-ops",
    kicker: "04 · Non-Coding Digital Operations",
    title: "IndiaMART, marketplace catalogs, business email & CRM",
    summary:
      "Practical technical-but-non-coding operations handled by our in-house team: B2B directories, Amazon/Flipkart/Meesho listings, domain email, and lead routing.",
    slugs: ["digital-operations"],
  },
];

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@graph": serviceLandings.map((sv) => ({
    "@type": "Service",
    name: sv.navLabel,
    description: sv.metaDescription,
    serviceType: sv.serviceType,
    url: `${site.url}/services/${sv.slug}`,
    provider: { "@id": `${site.url}/#business` },
    areaServed: [{ "@type": "Country", name: "India" }],
  })),
};

export default function ServicesPage() {
  const bySlug = new Map(serviceLandings.map((s) => [s.slug, s]));

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }])} />
      <JsonLd data={servicesJsonLd} />
      <section className="relative overflow-hidden bg-cream text-ink">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <Container className="relative pb-20 pt-32 sm:pb-24 sm:pt-24">
          <Kicker>Services</Kicker>
          <h1 className="font-display mt-8 max-w-5xl text-[2.7rem] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-[4.8rem] lg:text-[5.6rem]">
            Websites, SEO, automation &amp; digital ops <span className="text-brand-600">for India.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            From custom websites, WordPress, Shopify, and Dukaan stores to SEO, GEO, Google Business Profile, Instagram/WhatsApp automation, and IndiaMART ops—every service is quoted clearly after a free call.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" size="lg">Get a free quote <Arrow /></Button>
            <Button href="/services#catalog" variant="secondary" size="lg">Browse all 12 services</Button>
          </div>
        </Container>
      </section>

      <section id="catalog" className="scroll-mt-24 bg-white py-20 sm:py-28">
        <Container className="space-y-16">
          {SERVICE_PILLARS.map((pillar) => (
            <div key={pillar.id} id={pillar.id} className="scroll-mt-24 border-t border-line pt-12 first:border-t-0 first:pt-0">
              <div className="max-w-3xl">
                <Kicker>{pillar.kicker}</Kicker>
                <h2 className="font-display mt-5 text-[1.9rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[2.6rem]">
                  {pillar.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{pillar.summary}</p>
              </div>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {pillar.slugs.map((slug) => {
                  const sl = bySlug.get(slug);
                  if (!sl) return null;
                  return (
                    <Link
                      key={sl.slug}
                      href={`/services/${sl.slug}`}
                      className="flex flex-col justify-between rounded-2xl bg-cream p-6 ring-1 ring-line transition-colors hover:ring-brand-500"
                    >
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">{sl.timeline}</p>
                        <h3 className="font-display mt-2.5 text-xl font-extrabold tracking-tight text-ink">{sl.navLabel}</h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-muted">{sl.metaDescription}</p>
                      </div>
                      <p className="mt-5 text-sm font-semibold text-brand-700">Explore service →</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </Container>
      </section>

      <ServicesDetail />
      <ProcessCards />
      <FinalCta title="Not sure which service you need?" body="Tell us your goal. We'll recommend the simplest option that gets you there, with a clear written quote." />
    </>
  );
}
