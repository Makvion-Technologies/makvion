import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { faqCategories } from "@/lib/seo-pages";
import { JsonLd } from "@/components/JsonLd";
import { Arrow, Button, Container } from "@/components/ui";
import { FinalCta, Kicker } from "@/components/home/Sections";
import { Faq } from "@/components/sections";

export const metadata: Metadata = pageMeta({
  path: "/faq",
  title: "Website Design & Development FAQs for India | Makvion",
  description:
    "Answers to common questions about Makvion's website design process, timelines, milestone payments, SEO & GEO, code ownership, and pan-India collaboration.",
  keywords: [
    "website design FAQs India",
    "web development company questions India",
    "Makvion Technologies FAQ",
    "website ownership and timelines India",
  ],
});

const allFaqs = faqCategories.flatMap((c) => c.items);

export default function FaqPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "FAQs", path: "/faq" }])} />
      <JsonLd data={faqJsonLd(allFaqs)} />

      <section className="relative overflow-hidden bg-cream text-ink">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <Container className="relative pb-20 pt-32 sm:pb-24 sm:pt-24">
          <Kicker>Frequently asked questions</Kicker>
          <h1 className="font-display mt-8 max-w-4xl text-[2.6rem] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-[4.6rem] lg:text-[5.4rem]">
            Website design &amp; development <span className="text-brand-600">questions, answered.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            Clear answers on scope, timelines, milestone payments, technical SEO, and working with Makvion Technologies from anywhere in India.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {faqCategories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-line transition-colors hover:ring-brand-500"
              >
                {cat.title}
              </a>
            ))}
          </div>
        </Container>
      </section>

      {faqCategories.map((cat, idx) => (
        <section
          key={cat.id}
          id={cat.id}
          className={`scroll-mt-24 py-16 sm:py-24 ${idx % 2 === 0 ? "bg-white" : "bg-cream"}`}
        >
          <Container className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Kicker>0{idx + 1}</Kicker>
              <h2 className="font-display mt-5 text-[2rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink sm:text-[2.6rem]">
                {cat.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{cat.intro}</p>
            </div>
            <div className="lg:col-span-8">
              <Faq items={cat.items} />
            </div>
          </Container>
        </section>
      ))}

      <section className="border-t border-line bg-white py-16 sm:py-20">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Want a deeper breakdown before booking a call?
            </h2>
            <p className="mt-2 text-muted">
              Read our practical pan-India buyer guides on website cost factors, choosing an agency, and launch checklists.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/guides" variant="secondary">Read buyer guides <Arrow /></Button>
            <Link href="/contact" className="inline-flex items-center font-semibold text-brand-700 underline underline-offset-4">
              Ask us directly
            </Link>
          </div>
        </Container>
      </section>

      <FinalCta tone="dark" />
    </>
  );
}
