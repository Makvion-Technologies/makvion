import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { breadcrumbJsonLd, faqJsonLd, pageMeta, serviceJsonLd } from "@/lib/seo";
import { industryLandings } from "@/lib/seo-pages";
import { JsonLd } from "@/components/JsonLd";
import { Arrow, Button, Container } from "@/components/ui";
import { FinalCta, Kicker } from "@/components/home/Sections";
import { Faq } from "@/components/sections";

export const dynamicParams = false;

export function generateStaticParams() {
  return industryLandings.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ind = industryLandings.find((i) => i.slug === slug);
  if (!ind) return {};
  return pageMeta({
    path: `/industries/${ind.slug}`,
    title: ind.metaTitle,
    description: ind.metaDescription,
    keywords: ind.keywords,
  });
}

export default async function IndustryLandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = industryLandings.find((i) => i.slug === slug);
  if (!ind) notFound();

  const otherIndustries = industryLandings.filter((i) => i.slug !== ind.slug);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Industries", path: "/industries" },
          { name: ind.name, path: `/industries/${ind.slug}` },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: `${ind.name} Website Design in India`,
          serviceType: `${ind.name} Website Design`,
          description: ind.metaDescription,
          path: `/industries/${ind.slug}`,
        })}
      />
      <JsonLd data={faqJsonLd(ind.faqs)} />

      {/* Text-only hero per Makvion UI rules */}
      <section className="relative overflow-hidden bg-cream text-ink">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <Container className="relative pb-20 pt-32 sm:pb-28 sm:pt-24">
          <Link href="/industries" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline">
            <ArrowLeft className="h-4 w-4" aria-hidden /> All industries
          </Link>
          <div className="mt-6"><Kicker>{ind.kicker}</Kicker></div>
          <h1 className="font-display mt-6 max-w-5xl text-[2.5rem] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-[4.6rem] lg:text-[5.4rem]">
            {ind.h1Lead} <span className="text-brand-600">{ind.h1Accent}</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{ind.intro}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" size="lg">Get a free quote <Arrow /></Button>
            <Button href="/work" size="lg" variant="secondary">Explore our work</Button>
          </div>
        </Container>
      </section>

      {/* Buyer behavior & must-haves */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="max-w-3xl">
            <Kicker>How your buyers decide</Kicker>
            <h2 className="font-display mt-5 text-[2rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[2.8rem]">
              Designed around real Indian buyer behaviour.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{ind.buyerBehavior}</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {ind.mustHaves.map((m) => (
              <div key={m.title} className="rounded-[1.25rem] bg-cream p-7 ring-1 ring-line">
                <div className="flex items-start gap-3">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
                    <Check className="h-3 w-3" strokeWidth={3.5} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-extrabold tracking-tight text-ink">{m.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{m.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured project screenshot below hero */}
      <section className="bg-brand-950 py-20 text-white sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Kicker dark>{ind.featuredProject.label}</Kicker>
            <h2 className="font-display mt-5 text-[2.2rem] font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-[3rem]">
              {ind.featuredProject.name}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/75">{ind.featuredProject.summary}</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Button href={ind.featuredProject.liveUrl} external rel={ind.featuredProject.liveUrl.startsWith("/") ? "nofollow noopener noreferrer" : "noopener noreferrer"} variant="gold" size="lg">
                Visit the live site <ArrowUpRight className="h-5 w-5" aria-hidden />
              </Button>
              <Link href={ind.featuredProject.caseStudyPath} className="font-semibold text-gold-200 underline underline-offset-4">
                View full details →
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[1.25rem] bg-white shadow-[0_50px_100px_-45px_rgba(0,0,0,.65)] ring-1 ring-white/15">
              <div className="flex items-center gap-1.5 border-b border-line bg-cream px-4 py-2.5">
                <span className="h-2 w-2 rounded-full bg-[#e8806f]" /><span className="h-2 w-2 rounded-full bg-gold-300" /><span className="h-2 w-2 rounded-full bg-brand-300" />
              </div>
              <div className="relative aspect-[16/10] bg-white">
                <Image
                  src={ind.featuredProject.image}
                  alt={`${ind.featuredProject.name} website homepage screenshot`}
                  fill
                  sizes="(min-width:1024px) 700px, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQs */}
      <section className="bg-white py-20 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Kicker>Industry FAQs</Kicker>
            <h2 className="font-display mt-5 text-[2rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[2.6rem]">
              Common questions
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Faq items={ind.faqs} />
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-cream py-14">
        <Container className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-700">Other industries we serve</p>
          <div className="flex flex-wrap gap-4">
            {otherIndustries.map((o) => (
              <Link key={o.slug} href={`/industries/${o.slug}`} className="text-sm font-semibold text-ink underline underline-offset-4 hover:text-brand-700">
                {o.name}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <FinalCta tone="green" />
    </>
  );
}
