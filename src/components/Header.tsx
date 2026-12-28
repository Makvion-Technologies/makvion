"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Logo } from "./Logo";
import { Arrow, Button } from "./ui";
import { nav } from "@/lib/site";

const SERVICE_MENU_GROUPS = [
  {
    title: "Websites & Platforms",
    links: [
      { href: "/services/business-websites", label: "Business Websites", note: "Custom company & B2B sites" },
      { href: "/services/wordpress-websites", label: "WordPress & WooCommerce", note: "Custom themes, speed & care" },
      { href: "/services/shopify-ecommerce", label: "Shopify, Dukaan & Platforms", note: "Shopify, Dukaan, Wix, Webflow" },
      { href: "/services/ecommerce-websites", label: "Custom E-Commerce Stores", note: "Next.js D2C & WhatsApp UPI" },
      { href: "/services/website-redesign", label: "Website Redesign & Updates", note: "Modernise, speed up & maintain" },
    ],
  },
  {
    title: "SEO, GEO & Google",
    links: [
      { href: "/services/seo-services", label: "Complete SEO Services", note: "On-page, local & pan-India SEO" },
      { href: "/services/seo-services", label: "Technical SEO & Speed Audits", note: "Core Web Vitals, crawl & schema" },
      { href: "/services/geo-ai-search", label: "GEO & AI Search", note: "ChatGPT, Perplexity & Gemini" },
      { href: "/services/google-business-profile", label: "Google Business Profile", note: "Google Maps, reviews & local rank" },
      { href: "/services/website-redesign", label: "Monthly Care & SEO Retainers", note: "Ongoing updates, fixes & tracking" },
    ],
  },
  {
    title: "Automation, Apps & Ops",
    links: [
      { href: "/services/social-whatsapp-automation", label: "Social & WhatsApp Automation", note: "Insta Comment-to-DM & WhatsApp" },
      { href: "/services/social-media-management", label: "Social Media Management", note: "Instagram, Facebook, LinkedIn" },
      { href: "/services/digital-operations", label: "Amazon, Flipkart & Catalogs", note: "Seller setup & product listings" },
      { href: "/services/digital-operations", label: "Directories, Email & CRM Ops", note: "IndiaMART, Workspace & lead sheets" },
      { href: "/services/web-applications", label: "Web & Android Apps", note: "Dashboards, portals & SaaS MVPs" },
    ],
  },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [servicesOpen]);

  return (
    <header
      className={`sticky top-0 z-50 -mb-[72px] border-b transition-all duration-300 ${
        scrolled || open
          ? "border-line/80 bg-white/70 shadow-[0_10px_30px_-20px_rgba(15,41,37,.35)] backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1200px] items-center justify-between px-5 transition-all sm:px-8">
        <Logo />

        {/* Desktop nav (strictly no rounded/pill background on top-level links) */}
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => {
            const isServices = n.href === "/services";
            const active = isServices
              ? pathname === "/services" || pathname.startsWith("/services/")
              : pathname === n.href;

            if (!isServices) {
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={`px-4 py-1.5 text-[0.92rem] font-medium transition-colors ${
                    active ? "font-semibold text-brand-500" : "text-ink/75 hover:text-ink"
                  }`}
                >
                  {n.label}
                </Link>
              );
            }

            return (
              <div
                key={n.href}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
                onFocus={() => setServicesOpen(true)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setServicesOpen(false);
                  }
                }}
              >
                <Link
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  className={`inline-flex items-center gap-1 px-4 py-1.5 text-[0.92rem] font-medium transition-colors ${
                    active || servicesOpen ? "font-semibold text-brand-500" : "text-ink/75 hover:text-ink"
                  }`}
                >
                  {n.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                    aria-hidden
                  />
                </Link>

                {/* Hover bridge + 3-column Services dropdown */}
                {(
                  <div
                    aria-hidden={!servicesOpen}
                    inert={!servicesOpen}
                    className={"absolute left-1/2 top-full z-50 w-[min(820px,calc(100vw-2rem))] -translate-x-1/2 pt-3 transition-opacity duration-150 " + (
                      servicesOpen ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
                    )}
                  >
                    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_-20px_rgba(15,41,37,.28)]">
                      <div className="grid gap-6 p-6 md:grid-cols-3">
                        {SERVICE_MENU_GROUPS.map((group) => (
                          <div key={group.title}>
                            <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-brand-700">
                              {group.title}
                            </p>
                            <ul className="mt-3 space-y-1.5">
                              {group.links.map((item) => {
                                const itemActive = pathname === item.href;
                                return (
                                  <li key={item.label}>
                                    <Link
                                      href={item.href}
                                      onClick={() => setServicesOpen(false)}
                                      className={`block cursor-pointer rounded-lg px-2.5 py-2 transition-colors ${
                                        itemActive
                                          ? "bg-brand-50 text-brand-700"
                                          : "hover:bg-cream"
                                      }`}
                                    >
                                      <p className="text-[0.86rem] font-semibold leading-tight text-ink">
                                        {item.label}
                                      </p>
                                      <p className="mt-0.5 text-[0.74rem] leading-snug text-muted">
                                        {item.note}
                                      </p>
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between border-t border-line bg-cream px-6 py-3.5 text-sm">
                        <Link
                          href="/services"
                          onClick={() => setServicesOpen(false)}
                          className="font-semibold text-brand-700 hover:underline"
                        >
                          View all services →
                        </Link>
                        <Link
                          href="/contact"
                          onClick={() => setServicesOpen(false)}
                          className="font-semibold text-ink hover:text-brand-700"
                        >
                          Get a free quote →
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button href="/contact">
            Get a free quote <Arrow />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-11 w-11 items-center justify-center rounded-lg ring-1 ring-line lg:hidden"
        >
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-white px-5 pb-10 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {nav.map((n) => {
              if (n.href !== "/services") {
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    className="flex items-center justify-between border-b border-line py-4 text-lg font-semibold"
                  >
                    {n.label}
                    <Arrow className="text-muted" />
                  </Link>
                );
              }
              return (
                <div key={n.href} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((v) => !v)}
                    aria-expanded={mobileServicesOpen}
                    className="flex w-full items-center justify-between py-4 text-left text-lg font-semibold"
                  >
                    <span>{n.label}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-muted transition-transform duration-200 ${
                        mobileServicesOpen ? "rotate-180 text-brand-600" : ""
                      }`}
                      aria-hidden
                    />
                  </button>
                  {mobileServicesOpen && (
                    <div className="space-y-5 pb-5 pl-2">
                      {SERVICE_MENU_GROUPS.map((group) => (
                        <div key={group.title}>
                          <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-brand-700">
                            {group.title}
                          </p>
                          <ul className="mt-2 space-y-1.5">
                            {group.links.map((item) => (
                              <li key={item.label}>
                                <Link
                                  href={item.href}
                                  className="block cursor-pointer py-1 text-[0.95rem] font-medium text-ink hover:text-brand-700"
                                >
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <Link
                        href="/services"
                        className="inline-block text-sm font-semibold text-brand-700 underline underline-offset-4"
                      >
                        View all services →
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
          <Button href="/contact" size="lg" className="mt-8 w-full">
            Get a free quote <Arrow />
          </Button>
        </div>
      )}
    </header>
  );
}
