import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, pageMeta } from "@/lib/seo";
import { guideArticles } from "@/lib/seo-pages";
import { JsonLd } from "@/components/JsonLd";
import { Arrow, Button, Container } from "@/components/ui";
import { FinalCta, Kicker } from "@/components/home/Sections";
import { Faq } from "@/components/sections";

export const dynamicParams = false;

export function generateStaticParams() {
  return guideArticles.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideArticles.find((g) => g.slug === slug);
  if (!guide) return {};
  return pageMeta({
    path: `/guides/${guide.slug}`,
    title: guide.metaTitle,
    description: guide.metaDescription,
    type: "article",
    keywords: guide.keywords,
  });
}

export default async function GuideArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = guideArticles.find((g) => g.slug === slug);
  if (!guide) notFound();

  const related = guideArticles.filter((g) => g.slug !== guide.slug);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Guides", path: "/guides" },
          { name: guide.shortTitle, path: `/guides/${guide.slug}` },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          headline: guide.title,
          description: guide.metaDescription,
          path: `/guides/${guide.slug}`,
        })}
      />
      <JsonLd data={faqJsonLd(guide.faqs)} />

      <section className="relative overflow-hidden bg-cream text-ink">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <Container className="relative pb-16 pt-32 sm:pb-20 sm:pt-24">
          <Link href="/guides" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline">
            <ArrowLeft className="h-4 w-4" aria-hidden /> All guides
          </Link>
          <div className="mt-6"><Kicker>{guide.kicker} · {guide.readTime}</Kicker></div>
          <h1 className="font-display mt-6 max-w-4xl text-[2.4rem] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-[4rem] lg:text-[4.6rem]">
            {guide.title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{guide.summary}</p>
          <p className="mt-5 text-sm font-medium text-muted">Updated {guide.updated} · By Makvion Technologies</p>
        </Container>
      </section>

      <article className="bg-white py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            {guide.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="font-display text-[1.75rem] font-extrabold leading-tight tracking-[-0.025em] text-ink sm:text-[2.1rem]">
                  {sec.heading}
                </h2>
                <div className="mt-4 space-y-4 text-[1.03rem] leading-relaxed text-muted">
                  {sec.paragraphs.map((p) => <p key={p}>{p}</p>)}
                </div>
                {sec.bullets && (
                  <ul className="mt-6 space-y-3 rounded-[1.25rem] bg-cream p-6 ring-1 ring-line">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-[0.98rem] leading-relaxed text-ink">
                        <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
                          <Check className="h-3 w-3" strokeWidth={3.5} />
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-[1.5rem] bg-brand-950 p-7 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-200">Free consultation</p>
              <h2 className="font-display mt-3 text-2xl font-extrabold leading-tight tracking-tight">
                Want a tailored quote for your business?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Share your goals and we&apos;ll send a fixed, written, itemised quote—plus a free homepage concept before you pay anything.
              </p>
              <div className="mt-6">
                <Button href="/contact" variant="gold" size="md">Get a free quote <Arrow /></Button>
              </div>
            </div>

            <div className="rounded-[1.5rem] bg-cream p-7 ring-1 ring-line">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">More guides</p>
              <ul className="mt-4 space-y-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/guides/${r.slug}`} className="text-[0.95rem] font-semibold text-ink underline-offset-4 hover:text-brand-700 hover:underline">
                      {r.shortTitle} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </article>

      <section className="border-t border-line bg-cream py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Kicker>Guide FAQs</Kicker>
            <h2 className="font-display mt-5 text-[2rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink">
              Quick answers
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Faq items={guide.faqs} />
          </div>
        </Container>
      </section>

      <FinalCta tone="dark" />
    </>
  );
}
