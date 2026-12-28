import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Container } from "@/components/ui";
import { FinalCta, Kicker } from "@/components/home/Sections";
import { PageHeroV6, ProductPanels } from "@/components/v6";

export const metadata: Metadata = pageMeta({
  path: "/products",
  title: "In-House Software & SaaS Products in India | Makvion",
  description:
    "Explore software and SaaS products engineered in-house by Makvion Technologies LLP, including Websites With Punch (uptime & SSL monitoring) and Lost Seahorse.",
  keywords: ["Makvion Technologies products", "Websites With Punch", "Lost Seahorse", "Indian SaaS products"],
});

const engineeringPrinciples = [
  {
    title: "Built to stay online, not just look good on launch day",
    body: "Operating our own SaaS tools means we deal with real monitoring alerts, DNS renewals, SSL certificates, database migrations, and mobile browser quirks every week. That hands-on operational discipline goes directly into every client website and web app we ship.",
  },
  {
    title: "Fast on Indian mobile networks by default",
    body: "We engineer our own products with lean Next.js bundles, compressed WebP/AVIF media, clean semantic HTML, and edge caching so pages load quickly on everyday 4G phones—not just office fibre connections.",
  },
  {
    title: "Clean architecture and full ownership",
    body: "Every product we build uses typed TypeScript, modular components, and maintainable hosting setups. When we build a custom business website, D2C store, or web application for your company, you get the same clean codebase and 100% ownership.",
  },
];

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Products", path: "/products" }])} />
      <PageHeroV6
        eyebrow="Products"
        title={
          <>
            Software &amp; SaaS products{" "}
            <span className="text-brand-600">built in-house by Makvion.</span>
          </>
        }
        intro="Alongside building custom websites and online stores for businesses across India, Makvion Technologies engineers and operates its own software products. Everything we learn running live production apps goes straight into the software we build for our clients."
      />
      <ProductPanels />
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <Kicker>Why it matters for clients</Kicker>
          <h2 className="font-display mt-5 max-w-3xl text-[2.2rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[3.4rem]">
            Product engineering habits applied to every business website.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Most agencies hand over a site and never experience what happens six months later when an SSL certificate lapses, a server slows down, or a feature needs extending. Because Makvion builds and maintains its own SaaS products—starting with{" "}
            <a href="https://www.websiteswithpunch.com/" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 underline underline-offset-4">
              Websites With Punch
            </a>{" "}
            and{" "}
            <a href="https://www.lostseahorse.com/solo" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 underline underline-offset-4">
              Lost Seahorse
            </a>
            —we design client platforms for long-term reliability from day one.
          </p>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {engineeringPrinciples.map((item) => (
              <div key={item.title} className="rounded-[1.5rem] bg-cream p-7 ring-1 ring-line">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-white">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                <h3 className="font-display mt-5 text-xl font-extrabold leading-snug text-ink">{item.title}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-base text-muted">
            Planning a custom SaaS MVP, internal portal, or customer-facing web app? Explore our{" "}
            <Link href="/services/web-applications" className="font-semibold text-brand-700 underline underline-offset-4">
              custom web application development service
            </Link>{" "}
            or see our{" "}
            <Link href="/work" className="font-semibold text-brand-700 underline underline-offset-4">
              recent client portfolio
            </Link>
            .
          </p>
        </Container>
      </section>
      <FinalCta
        tone="dark"
        title="Have a product idea? Let's build it properly."
        body="From scoping and UX wireframes to production launch, engineered with the same care we give our own software products."
      />
    </>
  );
}
