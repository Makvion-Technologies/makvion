import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Factory, Globe, IndianRupee, Languages, MapPin, MessageCircle, ShoppingBag, Sparkles, Truck, UtensilsCrossed } from "lucide-react";
import type { ReactNode } from "react";
import { Arrow, Button, Container } from "@/components/ui";
import { clientProjects, concepts, type ClientProject } from "@/lib/site";

type C = (typeof concepts)[number];
type Detail = {
  brief: string; problem: string; built: string[];
  india: { icon: ReactNode; title: string; body: string }[];
};

const ic = "h-5 w-5";
const details: Record<string, Detail> = {
  dental: {
    brief: "A family dental clinic serving nearby residential neighbourhoods.",
    problem: "Patients are often nervous and compare clinics on their phone. A site that only lists services doesn't reassure them or make booking easy, so they call somewhere else.",
    built: ["Home with a one-tap appointment request", "Treatment pages written in plain language", "Meet the dentists page", "Clinic timings, fees policy and FAQs", "Patient-friendly contact page", "Admin inbox for appointment requests"],
    india: [
      { icon: <MessageCircle className={ic} />, title: "WhatsApp booking", body: "A pre-filled WhatsApp message so patients can ask a question or book without a call." },
      { icon: <Languages className={ic} />, title: "Regional language ready", body: "Key pages structured cleanly for English and regional Indian languages." },
      { icon: <MapPin className={ic} />, title: "Google Maps & reviews", body: "Directions, parking notes and a link to the clinic's Google Business Profile." },
    ],
  },
  restaurant: {
    brief: "A neighbourhood North Indian restaurant open for lunch and dinner, with dine-in and delivery.",
    problem: "Diners decide in seconds on mobile. A heavy PDF menu and hidden timings send them straight to a delivery app or a competitor.",
    built: ["Fast, phone-friendly HTML menu", "Table booking request", "Timings, location and parking", "Specials and festive menus", "Private dining & events enquiry", "Simple menu editor for staff"],
    india: [
      { icon: <UtensilsCrossed className={ic} />, title: "Zomato & Swiggy links", body: "Order buttons that open the restaurant's own delivery listings." },
      { icon: <IndianRupee className={ic} />, title: "UPI for advance bookings", body: "Optional UPI deposit for large groups and festive nights." },
      { icon: <MapPin className={ic} />, title: "Maps & timings at a glance", body: "Open-now status, Google Maps directions and a tap-to-call button." },
    ],
  },
  store: {
    brief: "A D2C handloom clothing brand selling sarees and kurtas made by weavers, shipping across India.",
    problem: "Shoppers can't touch the fabric online, so they need close-up images, honest details and a checkout that supports how they like to pay, or they abandon the cart.",
    built: ["Image-first product pages with zoom", "Collections and filters by fabric and colour", "Cart and checkout with UPI, cards and COD", "Order tracking page", "Order and stock admin", "Weaver stories section"],
    india: [
      { icon: <IndianRupee className={ic} />, title: "UPI, cards & COD", body: "Razorpay checkout with UPI first, plus cash on delivery where it's available." },
      { icon: <Truck className={ic} />, title: "Pincode delivery check", body: "Shoppers check delivery and COD availability for their pincode before paying." },
      { icon: <Languages className={ic} />, title: "English & Hindi", body: "Product care and size guides available in Hindi." },
    ],
  },
};

function DesktopFrame({ host, image, alt }: { host: string; image: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-[1.25rem] bg-white shadow-[0_50px_100px_-45px_rgba(15,41,37,.55)] ring-1 ring-black/10">
      <div className="flex items-center gap-1.5 border-b border-line bg-cream px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-[#e8806f]" /><span className="h-2 w-2 rounded-full bg-gold-300" /><span className="h-2 w-2 rounded-full bg-brand-300" />
        <span className="ml-3 hidden truncate rounded-md bg-white px-3 py-0.5 text-[11px] text-muted ring-1 ring-line sm:inline">{host}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-white">
        <Image src={image} alt={alt} fill sizes="(min-width:1024px) 820px, 100vw" className="object-cover object-top" />
      </div>
    </div>
  );
}

function PhoneFrame({ image, alt }: { image: string; alt: string }) {
  return (
    <div className="w-[120px] overflow-hidden rounded-[1.5rem] border-[5px] border-ink bg-white shadow-[0_40px_70px_-30px_rgba(15,41,37,.7)] sm:w-[210px] sm:rounded-[2rem] sm:border-[6px]">
      <div className="relative aspect-[9/17] overflow-hidden bg-white">
        <Image src={image} alt={alt} fill sizes="(min-width:640px) 210px, 120px" className="object-cover object-top" />
      </div>
    </div>
  );
}

function ProjectMockups({ host, image, mobileImage, client }: { host: string; image: string; mobileImage: string; client: string }) {
  return (
    <div className="relative pb-16 pr-6 sm:pb-20 sm:pr-14">
      <DesktopFrame host={host} image={image} alt={`${client} website homepage, desktop screenshot`} />
      <div className="absolute bottom-0 right-0">
        <PhoneFrame image={mobileImage} alt={`${client} website homepage, mobile screenshot`} />
      </div>
    </div>
  );
}

function Label({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return <p className={`text-xs font-bold uppercase tracking-[0.2em] ${dark ? "text-gold-300" : "text-brand-600"}`}>{children}</p>;
}

function ClientSection({ p, n, dark }: { p: ClientProject; n: number; dark?: boolean }) {
  const icons = p.slug === "indian-vibratory-system"
    ? [<MessageCircle key="0" className={ic} />, <Factory key="1" className={ic} />, <Globe key="2" className={ic} />]
    : [<MessageCircle key="0" className={ic} />, <Sparkles key="1" className={ic} />, <ShoppingBag key="2" className={ic} />];
  const t = dark ? "text-white/75" : "text-ink/75";
  return (
    <section id={p.slug} className={`scroll-mt-20 ${dark ? "bg-brand-950 text-white" : "bg-white text-ink"}`}>
      <Container className="py-20 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className={`lg:col-span-7 ${dark ? "lg:order-2" : ""}`}>
            <ProjectMockups host={p.displayHost} image={p.image} mobileImage={p.mobileImage} client={p.client} />
          </div>
          <div className={`lg:col-span-5 ${dark ? "lg:order-1" : ""}`}>
            <p className={`text-sm font-semibold ${dark ? "text-gold-200" : "text-brand-700"}`}>{String(n).padStart(2, "0")} · Live client project · {p.industry}</p>
            <h2 className="font-display mt-4 text-[2.4rem] font-extrabold leading-[1] tracking-[-0.035em] sm:text-[3.5rem]">{p.client}</h2>
            <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}>{p.summary}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href={p.liveUrl} external size="lg" variant={dark ? "gold" : "primary"}>
                Visit the live site <ArrowUpRight className="h-5 w-5" aria-hidden />
                <span className="sr-only"> of {p.client} (opens in a new tab)</span>
              </Button>
              <Link href={`/work/${p.slug}`} className={`inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline ${dark ? "text-gold-200" : "text-brand-700"}`}>
                Read full case study <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          <div><Label dark={dark}>The challenge</Label><p className={`mt-3 leading-relaxed ${t}`}>{p.challenge}</p></div>
          <div><Label dark={dark}>What we built</Label><p className={`mt-3 leading-relaxed ${t}`}>{p.solution}</p></div>
        </div>

        <div className={`mt-12 rounded-[1.5rem] p-7 sm:p-9 ${dark ? "bg-white/[0.06] ring-1 ring-white/10" : "bg-cream ring-1 ring-line"}`}>
          <Label dark={dark}>Key deliverables</Label>
          <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {p.deliverables.map((b) => (
              <li key={b} className={`flex gap-3 text-[0.95rem] ${dark ? "text-white/85" : "text-ink/85"}`}>
                <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${dark ? "bg-gold-300 text-ink" : "bg-brand-500 text-white"}`}><Check className="h-3 w-3" strokeWidth={3.5} /></span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12">
          <Label dark={dark}>Built for Indian buyers</Label>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {p.indiaFeatures.map((f, idx) => (
              <div key={f.title} className={`rounded-[1.25rem] p-6 ${dark ? "bg-white/[0.06] ring-1 ring-white/10" : "bg-white ring-1 ring-line"}`}>
                <span className={`grid h-11 w-11 place-items-center rounded-2xl ${dark ? "bg-gold-300/15 text-gold-300" : "bg-brand-500/10 text-brand-500"}`}>{icons[idx]}</span>
                <h3 className="font-display mt-5 text-lg font-extrabold tracking-tight">{f.title}</h3>
                <p className={`mt-2 text-[0.95rem] leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Intro({ c, n, dark }: { c: C; n: number; dark?: boolean }) {
  return (
    <div>
      <p className={`text-sm font-semibold ${dark ? "text-white/60" : "text-muted"}`}>{String(n).padStart(2, "0")} · Interactive industry showcase · {c.industry}</p>
      <h3 className="font-display mt-4 text-[2.4rem] font-extrabold leading-[1] tracking-[-0.035em] sm:text-[3.4rem]">{c.client}</h3>
      <p className={`mt-5 max-w-xl text-lg leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}>{c.title}.</p>
      <Button href={c.url} external rel="nofollow noopener noreferrer" size="lg" variant={dark ? "gold" : "primary"} className="mt-7">Visit the live site <Arrow /><span className="sr-only"> of {c.client} (opens in a new tab)</span></Button>
    </div>
  );
}
function BriefProblem({ d, dark }: { d: Detail; dark?: boolean }) {
  const t = dark ? "text-white/75" : "text-ink/75";
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div><Label dark={dark}>The brief</Label><p className={`mt-3 leading-relaxed ${t}`}>{d.brief}</p></div>
      <div><Label dark={dark}>The problem</Label><p className={`mt-3 leading-relaxed ${t}`}>{d.problem}</p></div>
    </div>
  );
}
function Built({ d, dark }: { d: Detail; dark?: boolean }) {
  return (
    <div className={`rounded-[1.5rem] p-7 sm:p-9 ${dark ? "bg-white/[0.06] ring-1 ring-white/10" : "bg-white ring-1 ring-line"}`}>
      <Label dark={dark}>What we built</Label>
      <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {d.built.map((b) => <li key={b} className={`flex gap-3 ${dark ? "text-white/85" : "text-ink/85"}`}><span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${dark ? "bg-gold-300 text-ink" : "bg-brand-500 text-white"}`}><Check className="h-3 w-3" strokeWidth={3.5} /></span>{b}</li>)}
      </ul>
    </div>
  );
}
function India({ d, dark }: { d: Detail; dark?: boolean }) {
  return (
    <div>
      <Label dark={dark}>Built for India</Label>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {d.india.map((f) => (
          <div key={f.title} className={`rounded-[1.25rem] p-6 ${dark ? "bg-white/[0.06] ring-1 ring-white/10" : "bg-white ring-1 ring-line"}`}>
            <span className={`grid h-11 w-11 place-items-center rounded-2xl ${dark ? "bg-gold-300/15 text-gold-300" : "bg-brand-500/10 text-brand-500"}`}>{f.icon}</span>
            <h4 className="font-display mt-5 text-lg font-extrabold tracking-tight">{f.title}</h4>
            <p className={`mt-2 text-[0.95rem] leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{f.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
function Cta({ c, dark }: { c: C; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <Button href="/contact" size="lg" variant={dark ? "secondary" : undefined}>Get a site like this <Arrow /></Button>
      <p className={`text-sm ${dark ? "text-white/60" : "text-muted"}`}>Interactive showcase for a fictional {c.industry.toLowerCase()} business, built to demonstrate our craft.</p>
    </div>
  );
}

export function WorkDetail() {
  const [ivs, craftora] = clientProjects;
  const [a, b, s] = concepts;
  const da = details[a.slug], db = details[b.slug], ds = details[s.slug];
  return (
    <>
      {/* REAL CLIENT PROJECTS FIRST */}
      <ClientSection p={ivs} n={1} />
      <ClientSection p={craftora} n={2} dark />

      {/* SEPARATE SECTION FOR INTERACTIVE INDUSTRY SHOWCASES */}
      <section className="border-t border-line bg-cream py-20 sm:py-24">
        <Container>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-700">
            <span className="h-px w-10 bg-brand-500" />Interactive industry showcases
          </p>
          <h2 className="font-display mt-5 max-w-3xl text-[2.2rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[3.6rem]">
            Explore complete multi-page showcases by industry.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Alongside our live client websites above, we built three full interactive websites for fictional Indian businesses so you can test our UI, speed, and mobile checkout flows first-hand.
          </p>
        </Container>
      </section>

      {/* Showcase 01 */}
      <section id={a.slug} className="scroll-mt-20 bg-white">
        <Container className="py-20 sm:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7"><ProjectMockups host="sahyadrismiles.in" image={a.image} mobileImage={a.mobileImage} client={a.client} /></div>
            <div className="lg:col-span-5"><Intro c={a} n={1} /><div className="mt-8"><BriefProblem d={da} /></div></div>
          </div>
          <div className="mt-14"><Built d={da} /></div>
          <div className="mt-12"><India d={da} /></div>
          <div className="mt-12"><Cta c={a} /></div>
        </Container>
      </section>

      {/* Showcase 02 */}
      <section id={b.slug} className="scroll-mt-20 bg-brand-950 text-white">
        <Container className="py-20 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6"><Intro c={b} n={2} dark /></div>
            <div className="lg:col-span-6"><BriefProblem d={db} dark /></div>
          </div>
          <div className="mx-auto mt-14 max-w-5xl"><ProjectMockups host="kesarkitchen.in" image={b.image} mobileImage={b.mobileImage} client={b.client} /></div>
          <div className="mt-14"><India d={db} dark /></div>
          <div className="mt-5"><Built d={db} dark /></div>
          <div className="mt-12"><Cta c={b} dark /></div>
        </Container>
      </section>

      {/* Showcase 03 */}
      <section id={s.slug} className="scroll-mt-20 bg-gold-200 text-ink">
        <Container className="py-20 sm:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="order-2 lg:order-1 lg:col-span-5"><Intro c={s} n={3} /><div className="mt-8"><BriefProblem d={ds} /></div></div>
            <div className="order-1 lg:order-2 lg:col-span-7"><ProjectMockups host="indigoloom.in" image={s.image} mobileImage={s.mobileImage} client={s.client} /></div>
          </div>
          <div className="mt-14"><Built d={ds} /></div>
          <div className="mt-12"><India d={ds} /></div>
          <div className="mt-12"><Cta c={s} /></div>
        </Container>
      </section>
    </>
  );
}
