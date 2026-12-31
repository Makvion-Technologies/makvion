import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { breadcrumbJsonLd, faqJsonLd, pageMeta, serviceJsonLd } from "@/lib/seo";
import { serviceLandings } from "@/lib/seo-pages";
import { JsonLd } from "@/components/JsonLd";
import { Arrow, Button, Container } from "@/components/ui";
import { FinalCta, Kicker, ProcessCards } from "@/components/home/Sections";
import { Faq } from "@/components/sections";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceLandings.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const svc = serviceLandings.find((s) => s.slug === slug);
  if (!svc) return {};
  return pageMeta({
    path: `/services/${svc.slug}`,
    title: svc.metaTitle,
    description: svc.metaDescription,
    keywords: svc.keywords,
  });
}

export default async function ServiceLandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const svc = serviceLandings.find((s) => s.slug === slug);
  if (!svc) notFound();

  const otherServices = serviceLandings.filter((s) => s.slug !== svc.slug).slice(0, 6);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Services", path: "/services" },
          { name: svc.navLabel, path: `/services/${svc.slug}` },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: svc.navLabel,
          serviceType: svc.serviceType,
          description: svc.metaDescription,
          path: `/services/${svc.slug}`,
        })}
      />
      <JsonLd data={faqJsonLd(svc.faqs)} />

      <section className="relative overflow-hidden bg-cream text-ink">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <Container className="relative pb-20 pt-32 sm:pb-28 sm:pt-24">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline">
            <ArrowLeft className="h-4 w-4" aria-hidden /> All services
          </Link>
          <div className="mt-6"><Kicker>{svc.kicker}</Kicker></div>
          <h1 className="font-display mt-6 max-w-5xl text-[2.5rem] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-[4.6rem] lg:text-[5.4rem]">
            {svc.h1Lead} <span className="text-brand-600">{svc.h1Accent}</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{svc.intro}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" size="lg">Get a free quote <Arrow /></Button>
            <Button href="/work" size="lg" variant="secondary">See real client work</Button>
          </div>
          <p className="mt-6 text-sm font-semibold text-brand-700">{svc.timeline} · Fixed written quote after a free call</p>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Kicker>Who it&apos;s for</Kicker>
              <h2 className="font-display mt-5 text-[2rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[2.6rem]">
                Built for growing businesses across India.
              </h2>
              <ul className="mt-6 space-y-3">
                {svc.bestFor.map((item) => (
                  <li key={item} className="flex gap-3 text-base text-ink">
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
                      <Check className="h-3 w-3" strokeWidth={3.5} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <Kicker>What&apos;s included</Kicker>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {svc.deliverables.map((d) => (
                  <div key={d.title} className="rounded-[1.25rem] bg-cream p-6 ring-1 ring-line">
                    <h3 className="font-display text-lg font-extrabold tracking-tight text-ink">{d.title}</h3>
                    <p className="mt-2 text-[0.94rem] leading-relaxed text-muted">{d.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-brand-950 py-20 text-white sm:py-24">
        <Container>
          <Kicker dark>Why Indian businesses choose Makvion</Kicker>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {svc.indiaAdvantages.map((adv) => (
              <div key={adv.title} className="rounded-[1.25rem] bg-white/[0.06] p-7 ring-1 ring-white/10">
                <h3 className="font-display text-xl font-extrabold tracking-tight text-white">{adv.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-white/75">{adv.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <Container>
          <Kicker>Related work</Kicker>
          <h2 className="font-display mt-5 text-[2rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[2.8rem]">
            Inspect live examples built by Makvion.
          </h2>
          <div className={`mt-8 grid gap-6 ${svc.relatedWork.length === 1 ? "" : "md:grid-cols-2"}`}>
            {svc.relatedWork.map((rw) => (
              <div key={rw.title} className="flex flex-col justify-between rounded-[1.5rem] bg-white p-7 ring-1 ring-line">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
                    {rw.type === "client" ? "Live client project" : "Interactive showcase"}
                  </p>
                  <h3 className="font-display mt-3 text-2xl font-extrabold tracking-tight text-ink">{rw.title}</h3>
                  <p className="mt-3 text-[0.96rem] leading-relaxed text-muted">{rw.summary}</p>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <a href={rw.liveUrl} target="_blank" rel={rw.liveUrl.startsWith("/") ? "nofollow noopener noreferrer" : "noopener noreferrer"} className="inline-flex items-center gap-1.5 font-semibold text-brand-700 underline underline-offset-4">
                    Visit live site <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                  <Link href={rw.slug} className="font-semibold text-ink underline underline-offset-4">
                    View details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ProcessCards kicker="How we deliver" title="Five steps from free concept to launch." />

      <section className="bg-white py-20 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Kicker>FAQs</Kicker>
            <h2 className="font-display mt-5 text-[2rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink sm:text-[2.6rem]">
              Common questions
            </h2>
            <p className="mt-4 text-muted">
              More questions? See our full <Link href="/faq" className="font-semibold text-brand-700 underline underline-offset-4">FAQ page</Link> or <Link href="/guides/website-cost-india" className="font-semibold text-brand-700 underline underline-offset-4">India website cost guide</Link>.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Faq items={svc.faqs} />
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-cream py-14">
        <Container className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-700">Explore other services</p>
          <div className="flex flex-wrap gap-4">
            {otherServices.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="text-sm font-semibold text-ink underline underline-offset-4 hover:text-brand-700">
                {o.navLabel}
              </Link>
            ))}
            <Link href="/services" className="text-sm font-semibold text-brand-700 underline underline-offset-4">
              All 12 services →
            </Link>
          </div>
        </Container>
      </section>

      <FinalCta tone="dark" />
    </>
  );
}
