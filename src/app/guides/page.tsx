import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { breadcrumbJsonLd, pageMeta } from "@/lib/seo";
import { guideArticles } from "@/lib/seo-pages";
import { JsonLd } from "@/components/JsonLd";
import { Arrow, Button, Container } from "@/components/ui";
import { FinalCta, Kicker } from "@/components/home/Sections";

export const metadata: Metadata = pageMeta({
  path: "/guides",
  title: "Website Design & SEO Guides for Indian Businesses | Makvion",
  description:
    "Practical, jargon-free guides for Indian business owners on website cost factors, hiring a web design agency, launch checklists, and SEO & GEO readiness.",
  keywords: [
    "website design guides India",
    "website cost guide India",
    "SEO checklist India",
    "small business website guide India",
  ],
});

export default function GuidesHubPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Guides", path: "/guides" }])} />

      <section className="relative overflow-hidden bg-cream text-ink">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <Container className="relative pb-20 pt-32 sm:pb-24 sm:pt-24">
          <Kicker>Buyer guides · Pan-India</Kicker>
          <h1 className="font-display mt-8 max-w-4xl text-[2.6rem] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-[4.6rem] lg:text-[5.4rem]">
            Practical website &amp; SEO guides for <span className="text-brand-600">Indian businesses.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            Honest breakdowns of website cost factors, agency red flags, launch essentials, and technical SEO—written to help you make confident decisions before spending a rupee.
          </p>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {guideArticles.map((g) => (
              <article key={g.slug} className="flex flex-col justify-between rounded-[1.5rem] bg-cream p-8 ring-1 ring-line">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
                    {g.kicker} · {g.readTime}
                  </p>
                  <h2 className="font-display mt-4 text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-[1.75rem]">
                    <Link href={`/guides/${g.slug}`} className="hover:text-brand-700">
                      {g.title}
                    </Link>
                  </h2>
                  <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">{g.summary}</p>
                </div>
                <div className="mt-7 flex items-center justify-between border-t border-line pt-5">
                  <span className="text-xs font-medium text-muted">Updated {g.updated}</span>
                  <Link href={`/guides/${g.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 underline underline-offset-4">
                    Read guide <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-[1.5rem] bg-brand-950 p-8 text-white sm:p-10">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                Ready to discuss your own website?
              </h2>
              <p className="mt-2 max-w-xl text-white/75">
                Tell us what your business sells and we&apos;ll send a clear, written, itemised quote plus a free homepage concept.
              </p>
            </div>
            <Button href="/contact" variant="gold" size="lg">Get a free quote <Arrow /></Button>
          </div>
        </Container>
      </section>

      <FinalCta tone="green" />
    </>
  );
}
