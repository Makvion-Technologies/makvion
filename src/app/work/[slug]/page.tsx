import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { articleJsonLd, breadcrumbJsonLd, pageMeta } from "@/lib/seo";
import { clientProjects } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Arrow, Button, Container } from "@/components/ui";
import { FinalCta, Kicker } from "@/components/home/Sections";

export const dynamicParams = false;

export function generateStaticParams() {
  return clientProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = clientProjects.find((p) => p.slug === slug);
  if (!project) return {};

  const isIvs = project.slug === "indian-vibratory-system";
  const title = isIvs
    ? "Indian Vibratory System B2B Website Case Study | Makvion"
    : "Craftora D2C Handmade Storefront Case Study | Makvion";
  const description = isIvs
    ? "How Makvion built a fast B2B manufacturing website for Indian Vibratory System (200–600 mm vibratory bowl feeders) with WhatsApp RFQ flow on Cloudflare Pages."
    : "How Makvion built Craftora's mobile-first D2C storefront for handmade DIY kits and custom gifts with variant photo switching and WhatsApp UPI checkout.";

  return pageMeta({
    path: `/work/${project.slug}`,
    title,
    description,
    type: "article",
    keywords: isIvs
      ? ["B2B manufacturing website case study India", "industrial website design India", "Indian Vibratory System website"]
      : ["D2C storefront case study India", "WhatsApp UPI checkout website India", "Craftora website Makvion"],
  });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = clientProjects.find((p) => p.slug === slug);
  if (!project) notFound();

  const otherProject = clientProjects.find((p) => p.slug !== project.slug)!;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Work", path: "/work" },
          { name: project.client, path: `/work/${project.slug}` },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          headline: `${project.client}: ${project.title}`,
          description: project.summary,
          path: `/work/${project.slug}`,
          image: project.image,
        })}
      />

      {/* Inner page top hero: text-only per Makvion UI rules */}
      <section className="relative overflow-hidden bg-cream text-ink">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <Container className="relative pb-20 pt-32 sm:pb-24 sm:pt-24">
          <Link href="/work" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to all work
          </Link>
          <div className="mt-6">
            <Kicker>Live client case study · {project.industry}</Kicker>
          </div>
          <h1 className="font-display mt-6 max-w-4xl text-[2.5rem] font-extrabold leading-[1] tracking-[-0.04em] sm:text-[4.4rem] lg:text-[5rem]">
            {project.client}: <span className="text-brand-600">{project.category}.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{project.summary}</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href={project.liveUrl} external size="lg">
              Visit the live site <ArrowUpRight className="h-5 w-5" aria-hidden />
            </Button>
            <Button href="/contact" size="lg" variant="secondary">
              Build a site like this <Arrow />
            </Button>
          </div>
          <dl className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">Industry</dt>
              <dd className="mt-2 font-semibold text-ink">{project.industry}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">Coverage</dt>
              <dd className="mt-2 font-semibold text-ink">{project.location}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">Live URL</dt>
              <dd className="mt-2 font-semibold text-brand-700">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  {project.displayHost}
                </a>
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      {/* Screenshots section (below text-only hero) */}
      <section className="bg-brand-950 py-16 text-white sm:py-24">
        <Container>
          <div className="relative pb-16 pr-6 sm:pb-20 sm:pr-14">
            <div className="overflow-hidden rounded-[1.25rem] bg-white shadow-[0_50px_100px_-45px_rgba(0,0,0,.65)] ring-1 ring-white/15">
              <div className="flex items-center gap-1.5 border-b border-line bg-cream px-4 py-2.5">
                <span className="h-2 w-2 rounded-full bg-[#e8806f]" /><span className="h-2 w-2 rounded-full bg-gold-300" /><span className="h-2 w-2 rounded-full bg-brand-300" />
                <span className="ml-3 hidden truncate rounded-md bg-white px-3 py-0.5 text-[11px] text-muted ring-1 ring-line sm:inline">{project.displayHost}</span>
              </div>
              <div className="relative aspect-[16/10] bg-white">
                <Image src={project.image} alt={`${project.client} live website desktop screenshot`} fill sizes="(min-width:1024px) 1080px, 100vw" className="object-cover object-top" />
              </div>
            </div>
            <div className="absolute bottom-0 right-0 w-[120px] overflow-hidden rounded-[1.5rem] border-[5px] border-ink bg-white shadow-[0_40px_70px_-30px_rgba(0,0,0,.75)] sm:w-[220px] sm:rounded-[2rem] sm:border-[6px]">
              <div className="relative aspect-[9/17] bg-white">
                <Image src={project.mobileImage} alt={`${project.client} live website mobile screenshot`} fill sizes="(min-width:640px) 220px, 120px" className="object-cover object-top" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Challenge & Solution */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <Kicker>The challenge</Kicker>
              <h2 className="font-display mt-5 text-[2rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[2.5rem]">
                What buyers needed on desktop &amp; mobile
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">{project.challenge}</p>
            </div>
            <div>
              <Kicker>Our approach</Kicker>
              <h2 className="font-display mt-5 text-[2rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[2.5rem]">
                How Makvion engineered the solution
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">{project.solution}</p>
            </div>
          </div>

          <div className="mt-16 rounded-[1.5rem] bg-cream p-8 ring-1 ring-line sm:p-10">
            <Kicker>What we delivered</Kicker>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.deliverables.map((d) => (
                <li key={d} className="flex gap-3 text-base leading-relaxed text-ink">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
                    <Check className="h-3 w-3" strokeWidth={3.5} />
                  </span>
                  {d}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-16">
            <Kicker>Built for Indian buyers</Kicker>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {project.indiaFeatures.map((f) => (
                <div key={f.title} className="rounded-[1.25rem] bg-white p-6 ring-1 ring-line">
                  <h3 className="font-display text-lg font-extrabold tracking-tight text-ink">{f.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{f.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-8 rounded-[1.5rem] bg-brand-950 p-8 text-white sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <Kicker dark>Live outcome</Kicker>
              <p className="mt-4 text-lg leading-relaxed text-white/85">{project.outcome}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((st) => (
                  <span key={st} className="rounded-lg bg-white/10 px-3 py-1 text-xs font-semibold text-gold-200 ring-1 ring-white/15">
                    {st}
                  </span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Button href={project.liveUrl} external variant="gold" size="lg">
                Open {project.shortName} live <ArrowUpRight className="h-5 w-5" aria-hidden />
              </Button>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-10">
            <p className="text-base text-muted">
              Next client case study:{" "}
              <Link href={`/work/${otherProject.slug}`} className="font-semibold text-brand-700 underline underline-offset-4">
                {otherProject.client} ({otherProject.category}) →
              </Link>
            </p>
            <Link href="/work" className="text-sm font-semibold text-ink underline underline-offset-4">
              View all client work &amp; showcases
            </Link>
          </div>
        </Container>
      </section>

      <FinalCta tone="green" title="Want a website built with this level of craft?" />
    </>
  );
}
