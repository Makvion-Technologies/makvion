import type { Metadata } from "next";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import Link from "next/link";
import {
  ArrowUpRight,
  Globe,
  LayoutTemplate,
  ShoppingBag,
  Store,
  RefreshCw,
  AppWindow,
  Search,
  Sparkles,
  MapPin,
  MessageCircle,
  Share2,
  Building2,
  Package,
  Mail,
  ClipboardList,
  Check,
} from "lucide-react";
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

const JUMPS = [
  { href: "#pillar-web", num: "01", label: "Websites & Platforms" },
  { href: "#pillar-search", num: "02", label: "SEO, GEO & Local" },
  { href: "#pillar-automation", num: "03", label: "Social & Automation" },
  { href: "#pillar-ops", num: "04", label: "Digital Operations" },
];

const WEB_CARDS = [
  {
    slug: "business-websites",
    title: "Business Websites",
    pitch: "Custom company and B2B sites built for speed, Google, and WhatsApp enquiries.",
    tags: ["Next.js", "SEO", "WhatsApp"],
    timeline: "2–3 weeks",
    icon: Globe,
  },
  {
    slug: "wordpress-websites",
    title: "WordPress & WooCommerce",
    pitch: "Easy-to-edit WordPress sites and WooCommerce stores, with speed and ongoing care.",
    tags: ["WordPress", "WooCommerce", "UPI"],
    timeline: "2–3 weeks",
    icon: LayoutTemplate,
  },
  {
    slug: "shopify-ecommerce",
    title: "Shopify, Dukaan & Platforms",
    pitch: "Shopify, Dukaan, Wix, and Webflow stores with clean themes and UPI or COD checkout.",
    tags: ["Shopify", "Dukaan", "Catalog"],
    timeline: "1–3 weeks",
    icon: Store,
  },
  {
    slug: "ecommerce-websites",
    title: "Custom E-Commerce Stores",
    pitch: "Custom D2C storefronts with fast product pages and WhatsApp or UPI checkout.",
    tags: ["Next.js", "D2C", "WhatsApp UPI"],
    timeline: "3–6 weeks",
    icon: ShoppingBag,
  },
  {
    slug: "website-redesign",
    title: "Website Redesign & Updates",
    pitch: "Modernise a slow or outdated site, improve speed and SEO, and keep rankings.",
    tags: ["Redesign", "Speed", "SEO"],
    timeline: "2–4 weeks",
    icon: RefreshCw,
  },
  {
    slug: "web-applications",
    title: "Web & Android Apps",
    pitch: "Dashboards, portals, and SaaS MVPs with clear milestones and full ownership.",
    tags: ["Dashboards", "Portals", "SaaS MVP"],
    timeline: "5–10 weeks",
    icon: AppWindow,
  },
];

const SEARCH_CARDS = [
  {
    slug: "seo-services",
    title: "Complete SEO Services",
    pitch: "On-page, technical, and pan-India SEO so the right pages get found on Google.",
    bullets: ["Technical SEO and crawl fixes", "On-page structure and schema", "Core Web Vitals and speed"],
    timeline: "Audit in 1–2 weeks",
    icon: Search,
  },
  {
    slug: "geo-ai-search",
    title: "GEO & AI Search",
    pitch: "Help ChatGPT, Perplexity, and Gemini understand and cite your business.",
    bullets: ["llms.txt and entity signals", "Structured data for AI answers", "Clear service and location facts"],
    timeline: "1–2 weeks",
    icon: Sparkles,
  },
  {
    slug: "google-business-profile",
    title: "Google Business Profile",
    pitch: "Google Maps setup, reviews, and local ranking for calls and visits.",
    bullets: ["Profile setup and categories", "Review flow and replies", "Local Maps visibility"],
    timeline: "3–7 days",
    icon: MapPin,
  },
];

const AUTO_CARDS = [
  {
    slug: "social-whatsapp-automation",
    title: "Social & WhatsApp Automation",
    pitch: "Turn comments, story replies, and WhatsApp messages into instant conversations.",
    highlights: [
      "Instagram Comment-to-DM",
      "Story reply triggers",
      "WhatsApp Business flows",
      "Facebook Messenger replies",
    ],
    timeline: "3–7 days",
    cta: "Explore automation",
    icon: MessageCircle,
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    pitch: "Set up and keep Instagram, Facebook, and LinkedIn handles clean and active.",
    highlights: [
      "Handle setup and profile polish",
      "Branded posting",
      "Inbox and comment care",
      "Instagram, Facebook, LinkedIn",
    ],
    timeline: "Setup in 3–5 days",
    cta: "Explore management",
    icon: Share2,
  },
];

const OPS_AREAS = [
  { title: "IndiaMART & Justdial", body: "B2B directory setup, listings, and enquiry routing.", icon: Building2 },
  { title: "Amazon, Flipkart & Meesho", body: "Seller setup and product catalog listings.", icon: Package },
  { title: "Google Workspace & Zoho Mail", body: "Domain email, DNS, and professional inboxes.", icon: Mail },
  { title: "CRM & Lead Tracking", body: "Lead sheets, WhatsApp routing, and follow-up lists.", icon: ClipboardList },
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
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }])} />
      <JsonLd data={servicesJsonLd} />
      <section className="relative overflow-hidden bg-cream text-ink">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <Container className="relative pb-4 pt-[84px] sm:pb-20 sm:pt-24">
          <Kicker>Services</Kicker>
          <h1 className="font-display mt-4 max-w-5xl text-[2.15rem] sm:mt-8 sm:text-[4.8rem] lg:text-[5.6rem] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-[4.8rem] lg:text-[5.6rem]">
            Websites, SEO, automation &amp; digital ops <span className="text-brand-600">for India.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-normal text-muted sm:mt-8 sm:text-xl sm:leading-relaxed">
            From custom websites, WordPress, Shopify, and Dukaan stores to SEO, GEO, Google Business Profile, Instagram/WhatsApp automation, and IndiaMART ops—every service is quoted clearly after a free call.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:mt-10 sm:flex-row">
            <Button href="/contact" size="lg">Get a free quote <Arrow /></Button>
            <Button href="/services#catalog" variant="secondary" size="lg">Browse all 12 services</Button>
          </div>
        </Container>
      </section>

      <nav id="catalog" aria-label="Service pillars" className="scroll-mt-24 border-y border-line bg-white">
        <Container className="py-2 sm:py-4">
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {JUMPS.map((jump) => (
              <a
                key={jump.href}
                href={jump.href}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-line bg-cream px-3 py-1.5 transition-colors sm:py-3 hover:border-brand-800 hover:bg-gold-50 sm:px-4"
              >
                <span className="font-display text-sm font-extrabold tabular-nums text-brand-700">{jump.num}</span>
                <span className="text-sm font-semibold leading-snug text-ink">{jump.label}</span>
              </a>
            ))}
          </div>
        </Container>
      </nav>

      <section id="pillar-web" className="scroll-mt-28 bg-cream py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <Kicker>01 · Websites &amp; Platforms</Kicker>
            <h2 className="font-display mt-5 text-[1.9rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[2.6rem]">
              Custom websites, WordPress, Shopify, Dukaan &amp; apps
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Whether you want a custom-coded Next.js site, an easy-to-edit WordPress/WooCommerce build, or a polished Shopify, Dukaan, Wix, or Webflow store.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WEB_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.slug}
                  href={`/services/${card.slug}`}
                  className="group flex cursor-pointer flex-col rounded-2xl border border-line bg-white p-6 shadow-[0_1px_0_rgba(15,41,37,0.04)] transition duration-200 hover:-translate-y-1 hover:border-brand-800 hover:shadow-[0_18px_40px_-24px_rgba(15,41,37,0.45)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-900 text-gold-300">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="rounded-full bg-gold-100 px-2.5 py-1 text-xs font-semibold text-gold-700">{card.timeline}</span>
                  </div>
                  <h3 className="font-display mt-5 text-xl font-extrabold tracking-tight text-ink">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{card.pitch}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {card.tags.map((tag) => (
                      <span key={tag} className="rounded-md bg-cream px-2 py-1 text-[0.72rem] font-semibold text-brand-800 ring-1 ring-line">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                    Explore service
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </p>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <section id="pillar-search" className="scroll-mt-28 bg-brand-950 py-16 text-white sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <Kicker dark>02 · SEO, GEO &amp; Local Search</Kicker>
            <h2 className="font-display mt-5 text-[1.9rem] font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-[2.6rem]">
              Get found on Google Search, Google Maps &amp; <span className="text-gold-300">AI engines</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
              Technical SEO, on-page optimisation, Google Business Profile management, and Generative Engine Optimization (GEO) for ChatGPT and Perplexity.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {SEARCH_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.slug}
                  href={`/services/${card.slug}`}
                  className="group flex cursor-pointer flex-col rounded-2xl border border-white/15 bg-brand-900 p-6 transition duration-200 hover:-translate-y-1 hover:border-gold-300/70"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-300 text-brand-950">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="text-xs font-semibold text-gold-200">{card.timeline}</span>
                  </div>
                  <h3 className="font-display mt-5 text-xl font-extrabold tracking-tight">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{card.pitch}</p>
                  <ul className="mt-4 space-y-2">
                    {card.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2 text-sm text-white/85">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300">
                    Explore service →
                  </p>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <section id="pillar-automation" className="scroll-mt-28 bg-[#f6f1e6] py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <Kicker>03 · Social &amp; Chat Automation</Kicker>
            <h2 className="font-display mt-5 text-[1.9rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[2.6rem]">
              Instagram Comment-to-DM, WhatsApp &amp; social handles
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Automate replies across Instagram, Facebook Messenger, and WhatsApp Business—and keep your social handles clean, active, and on-brand.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {AUTO_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.slug}
                  href={`/services/${card.slug}`}
                  className="group flex cursor-pointer flex-col rounded-2xl border border-line bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-brand-800 hover:shadow-[0_18px_40px_-24px_rgba(15,41,37,0.45)] sm:p-8"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-900 text-gold-300">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="rounded-full bg-gold-100 px-2.5 py-1 text-xs font-semibold text-gold-700">{card.timeline}</span>
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-extrabold tracking-tight text-ink">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{card.pitch}</p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {card.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 rounded-xl bg-cream px-3 py-2.5 text-sm font-medium text-ink">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 border-t border-line pt-4">
                    <span className="text-sm font-semibold text-brand-700">{card.cta} →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <section id="pillar-ops" className="scroll-mt-28 bg-white py-16 sm:py-24">
        <Container>
          <div className="overflow-hidden rounded-[1.75rem] border border-line bg-cream">
            <div className="grid lg:grid-cols-2">
              <div className="flex flex-col justify-center p-6 sm:p-10">
                <Kicker>04 · Non-Coding Digital Operations</Kicker>
                <h2 className="font-display mt-5 text-[1.9rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[2.5rem]">
                  IndiaMART, marketplace catalogs, business email &amp; CRM
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                  Practical technical-but-non-coding operations handled by our in-house team: B2B directories, Amazon/Flipkart/Meesho listings, domain email, and lead routing.
                </p>
                <p className="mt-5 text-sm font-semibold text-brand-700">Typically 3–7 days per setup · ongoing support available</p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Button href="/services/digital-operations" size="lg">Explore service <Arrow /></Button>
                  <Button href="/contact" variant="secondary" size="lg">Get a free quote</Button>
                </div>
              </div>
              <div className="grid gap-3 bg-brand-900 p-6 sm:grid-cols-2 sm:p-8">
                {OPS_AREAS.map((area) => {
                  const Icon = area.icon;
                  return (
                    <div key={area.title} className="rounded-2xl border border-white/15 bg-brand-950 p-5">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold-300 text-brand-950">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <h3 className="font-display mt-4 text-lg font-extrabold tracking-tight text-white">{area.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/70">{area.body}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ServicesDetail />
      <ProcessCards />
      <FinalCta title="Not sure which service you need?" body="Tell us your goal. We'll recommend the simplest option that gets you there, with a clear written quote." />
    </>
  );
}
