export type ChatLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ChatOption = {
  label: string;
  nextId: string;
};

export type ChatNode = {
  id: string;
  text: string;
  bullets?: string[];
  links?: ChatLink[];
  options: ChatOption[];
};

const BACK_AND_QUOTE: ChatOption[] = [
  { label: "How pricing works", nextId: "pricing-how" },
  { label: "Back to main menu", nextId: "root" },
];

export const CHAT_NODES: Record<string, ChatNode> = {
  root: {
    id: "root",
    text: "Hi! Welcome to Makvion. Pick a topic below to get quick answers.",
    options: [
      { label: "Websites & Platforms", nextId: "websites" },
      { label: "SEO, GEO & Google Business", nextId: "seo-geo" },
      { label: "Social & WhatsApp Automation", nextId: "automation" },
      { label: "Directories & Marketplace Ops", nextId: "digital-ops" },
      { label: "Online Stores (Shopify & Dukaan)", nextId: "stores" },
      { label: "Website Redesign & Updates", nextId: "redesign-start" },
      { label: "Pricing, Timelines & Process", nextId: "pricing" },
      { label: "See Our Work / Talk to Us", nextId: "work-contact" },
    ],
  },

  /* ---------- 1. Websites & Platforms ---------- */
  websites: {
    id: "websites",
    text: "We build both custom-coded sites and platform stores (WordPress, Shopify, Dukaan, Wix, Webflow). What are you looking for?",
    options: [
      { label: "Custom Business Websites", nextId: "web-business" },
      { label: "WordPress & WooCommerce", nextId: "web-wordpress" },
      { label: "Shopify, Dukaan, Wix & Webflow", nextId: "web-platforms" },
      { label: "Website Redesign & Updates", nextId: "web-redesign" },
      { label: "Web & Android Apps", nextId: "web-apps" },
      { label: "Back to main menu", nextId: "root" },
    ],
  },
  "web-business": {
    id: "web-business",
    text: "We design fast, mobile-first custom websites for Indian manufacturers, clinics, consultants, coaching institutes, and service firms — with WhatsApp & call CTAs and built-in SEO.",
    bullets: [
      "Design approved by you before any coding starts",
      "Built for fast loading on Indian 4G/5G phones",
      "Full ownership of domain, code, and content",
    ],
    links: [
      { label: "Explore Business Websites", href: "/services/business-websites" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: [
      { label: "See live client websites", nextId: "work-clients" },
      ...BACK_AND_QUOTE,
    ],
  },
  "web-wordpress": {
    id: "web-wordpress",
    text: "Need a WordPress company site or WooCommerce store you can edit yourself? We handle custom themes, speed cleanups, security hardening, plugin updates, and ongoing maintenance.",
    bullets: [
      "Clean, bloat-free WordPress & WooCommerce builds",
      "Razorpay / UPI checkout & Shiprocket-ready setup",
      "Malware cleanup, backups, and regular updates",
    ],
    links: [
      { label: "WordPress & WooCommerce Services", href: "/services/wordpress-websites" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },
  "web-platforms": {
    id: "web-platforms",
    text: "We set up, customise, and optimise online stores and sites on Shopify, Dukaan, Wix, Webflow, and Squarespace — or build custom Next.js e-commerce stores when you outgrow templates.",
    bullets: [
      "Shopify & Dukaan store setup, themes & catalog upload",
      "Indian UPI / Razorpay / COD & shipping integration",
      "Custom D2C storefronts without monthly platform bloat",
    ],
    links: [
      { label: "Shopify, Dukaan & Platform Stores", href: "/services/shopify-ecommerce" },
      { label: "Custom E-Commerce Websites", href: "/services/ecommerce-websites" },
    ],
    options: BACK_AND_QUOTE,
  },
  "web-redesign": {
    id: "web-redesign",
    text: "Already have a website that looks dated, loads slowly, or needs regular content/design updates? We modernise layouts, fix mobile UX, preserve your Google URLs, and handle ongoing updates.",
    bullets: [
      "Full redesign or targeted section/page updates",
      "Core Web Vitals speed & mobile-readiness fixes",
      "301 redirects so you never lose existing Google rankings",
    ],
    links: [
      { label: "Website Redesign & Maintenance", href: "/services/website-redesign" },
      { label: "Request a free site review", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },
  "web-apps": {
    id: "web-apps",
    text: "We build custom web applications, SaaS MVPs, booking portals, admin dashboards, and Android apps tailored to how your business actually operates.",
    bullets: [
      "Next.js, React, TypeScript & Postgres backends",
      "Role-based logins, GST reports & Razorpay billing",
      "Android apps for customer ordering or field teams",
    ],
    links: [
      { label: "Web & Android App Services", href: "/services/web-applications" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },

  /* ---------- 2. SEO, GEO & Google Business ---------- */
  "seo-geo": {
    id: "seo-geo",
    text: "We help Indian businesses get found on Google Search, Google Maps, and AI search engines like ChatGPT and Perplexity. Which area do you want to explore?",
    options: [
      { label: "Technical & On-Page SEO", nextId: "seo-technical" },
      { label: "Google Business Profile & Local SEO", nextId: "seo-gbp" },
      { label: "GEO (AI Search — ChatGPT & Perplexity)", nextId: "seo-geo-ai" },
      { label: "Search Console & Analytics Setup", nextId: "seo-analytics" },
      { label: "Back to main menu", nextId: "root" },
    ],
  },
  "seo-technical": {
    id: "seo-technical",
    text: "Our website SEO covers everything Google checks — technical crawlability, Core Web Vitals speed, keyword-mapped titles & headings, internal linking, and structured JSON-LD schema.",
    bullets: [
      "Technical SEO audits, sitemaps, robots & canonical fixes",
      "On-page SEO, service/city pages & content optimisation",
      "Clean white-hat work — zero spammy backlink schemes",
    ],
    links: [
      { label: "Explore Complete SEO Services", href: "/services/seo-services" },
      { label: "Get a free SEO quote", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },
  "seo-gbp": {
    id: "seo-gbp",
    text: "For local shops, clinics, restaurants, and service businesses, Google Business Profile (Google Maps) often drives the fastest calls. We set up, verify, optimise, and manage your profile.",
    bullets: [
      "Category, services, photos, Q&A & weekly posts setup",
      "Review-generation workflows & response management",
      "Local citations and NAP consistency across Indian directories",
    ],
    links: [
      { label: "Google Business Profile & Local SEO", href: "/services/google-business-profile" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },
  "seo-geo-ai": {
    id: "seo-geo-ai",
    text: "GEO (Generative Engine Optimization) helps your business get cited and recommended by ChatGPT, Perplexity, Google AI Overviews, and Gemini when buyers ask for vendors in India.",
    bullets: [
      "llms.txt & llms-full.txt setup for AI crawlers",
      "Entity schema (Organization, Service, FAQPage, sameAs)",
      "Clear, factual answer-first copy AI engines can quote",
    ],
    links: [
      { label: "Explore GEO & AI Search Services", href: "/services/geo-ai-search" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },
  "seo-analytics": {
    id: "seo-analytics",
    text: "We set up clean measurement so you can actually see where enquiries come from — Google Search Console, Bing Webmaster Tools, GA4, Microsoft Clarity heatmaps, and WhatsApp/form conversion tracking.",
    links: [
      { label: "Complete SEO & Analytics Setup", href: "/services/seo-services" },
      { label: "Book a free call", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },

  /* ---------- 3. Social & WhatsApp Automation ---------- */
  automation: {
    id: "automation",
    text: "We automate replies and lead capture across Instagram, WhatsApp, and Facebook — plus handle ongoing page setup and management. What do you need?",
    options: [
      { label: "Instagram Comment-to-DM & Story Bots", nextId: "auto-insta" },
      { label: "WhatsApp Business API & Auto-Replies", nextId: "auto-whatsapp" },
      { label: "Facebook Messenger Automation", nextId: "auto-fb" },
      { label: "Social Media Setup & Management", nextId: "auto-social-mgmt" },
      { label: "Back to main menu", nextId: "root" },
    ],
  },
  "auto-insta": {
    id: "auto-insta",
    text: "When someone comments a keyword on your Reel or post (like 'PRICE' or 'LINK') or replies to your Story, we automatically send them an instant DM with your link, catalogue, or enquiry form.",
    bullets: [
      "Official Meta-compliant Comment-to-DM & Story triggers",
      "Auto-qualify leads and send them straight to WhatsApp or Google Sheets",
      "Works 24/7 so you never miss hot comments on viral Reels",
    ],
    links: [
      { label: "Social & WhatsApp Automation Services", href: "/services/social-whatsapp-automation" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },
  "auto-whatsapp": {
    id: "auto-whatsapp",
    text: "We set up WhatsApp Business profiles, catalogues, instant greeting & away messages, button-based enquiry menus, and WhatsApp Business API workflows connected to your website forms.",
    bullets: [
      "Instant auto-replies & product catalogue setup",
      "Website enquiry & order alerts straight to WhatsApp",
      "Lead capture directly into Google Sheets or your CRM",
    ],
    links: [
      { label: "Social & WhatsApp Automation Services", href: "/services/social-whatsapp-automation" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },
  "auto-fb": {
    id: "auto-fb",
    text: "We build Facebook Page Messenger auto-replies, comment-to-inbox flows, and ad-lead capture automations so every Facebook enquiry gets an immediate response.",
    links: [
      { label: "Social & WhatsApp Automation Services", href: "/services/social-whatsapp-automation" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },
  "auto-social-mgmt": {
    id: "auto-social-mgmt",
    text: "Need help running your handles consistently? Our team handles profile setup, bio & highlight optimisation, branded posts/Reels scheduling, and inbox hygiene across Instagram, Facebook, LinkedIn, and YouTube.",
    links: [
      { label: "Social Media Setup & Management", href: "/services/social-media-management" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },

  /* ---------- 4. Directories & Marketplace Ops ---------- */
  "digital-ops": {
    id: "digital-ops",
    text: "Beyond coding, our operations team handles essential non-coding digital tasks that bring leads and keep your business running smoothly. Pick one:",
    options: [
      { label: "IndiaMART & Justdial Optimization", nextId: "ops-directories" },
      { label: "Amazon, Flipkart & Meesho Catalogs", nextId: "ops-marketplaces" },
      { label: "Business Email & Lead-to-Sheet Setup", nextId: "ops-email-crm" },
      { label: "Back to main menu", nextId: "root" },
    ],
  },
  "ops-directories": {
    id: "ops-directories",
    text: "We set up and optimise your IndiaMART, Justdial, TradeIndia, and Sulekha profiles — clean product titles, specs, photos, categories, and keyword-rich descriptions so B2B and local buyers find you first.",
    links: [
      { label: "Explore Digital Operations Services", href: "/services/digital-operations" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },
  "ops-marketplaces": {
    id: "ops-marketplaces",
    text: "Selling on Amazon India, Flipkart, or Meesho? We handle seller onboarding, bulk product catalog uploads, keyword-optimised titles & bullet points, A+ visuals, and listing cleanups.",
    links: [
      { label: "Explore Digital Operations Services", href: "/services/digital-operations" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },
  "ops-email-crm": {
    id: "ops-email-crm",
    text: "We set up professional domain email (Google Workspace, Zoho Mail, Titan), DNS/SPF/DKIM records so emails land in the inbox, and automated lead routing from your website or ads into Google Sheets and WhatsApp.",
    links: [
      { label: "Explore Digital Operations Services", href: "/services/digital-operations" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },

  /* ---------- 5. Pricing, Timelines & Process ---------- */
  pricing: {
    id: "pricing",
    text: "Everything is quoted clearly in writing before we begin. What would you like to know?",
    options: [
      { label: "How Pricing Works", nextId: "pricing-how" },
      { label: "Typical Timelines", nextId: "pricing-timelines" },
      { label: "How We Work (5-Step Process)", nextId: "pricing-process" },
      { label: "Payment & Ownership", nextId: "pricing-ownership" },
      { label: "Back to main menu", nextId: "root" },
    ],
  },
  "pricing-how": {
    id: "pricing-how",
    text: "Every project is custom-quoted after a quick free call or WhatsApp chat so you only pay for what you actually need — never bloated agency retainers or hidden charges.",
    bullets: [
      "Fixed written quote shared within 24 hours",
      "Zero obligation and zero surprise add-ons",
      "Milestone-based payment so you stay in control",
    ],
    links: [
      { label: "Request a free quote", href: "/contact" },
      { label: "Read Website Cost Factors Guide", href: "/guides/website-cost-india" },
      { label: "Chat on WhatsApp", href: "https://wa.me/917499283045", external: true },
    ],
    options: [
      { label: "Typical Timelines", nextId: "pricing-timelines" },
      { label: "Back to main menu", nextId: "root" },
    ],
  },
  "pricing-timelines": {
    id: "pricing-timelines",
    text: "Timelines depend on scope, and we agree on dates before starting:",
    bullets: [
      "Google Business Profile / Automation / Ops setup: 3–7 days",
      "Business website or WordPress/Shopify store: 2–3 weeks",
      "Custom e-commerce store or web app: 3–8 weeks",
    ],
    links: [
      { label: "See our 5-step process", href: "/process" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: [
      { label: "How Pricing Works", nextId: "pricing-how" },
      { label: "Back to main menu", nextId: "root" },
    ],
  },
  "pricing-process": {
    id: "pricing-process",
    text: "We follow a clear 5-step workflow: Free discovery call -> Written quote -> Design mockup for your approval -> Build & SEO setup -> Launch & handover with full ownership.",
    links: [
      { label: "Read our full process", href: "/process" },
      { label: "Browse FAQs", href: "/faq" },
    ],
    options: [
      { label: "Payment & Ownership", nextId: "pricing-ownership" },
      { label: "Back to main menu", nextId: "root" },
    ],
  },
  "pricing-ownership": {
    id: "pricing-ownership",
    text: "You own 100% of your domain, hosting account, website code, Google Business Profile, and ad/social accounts from day one. We never lock clients in.",
    links: [
      { label: "Read all FAQs", href: "/faq" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: [
      { label: "Back to main menu", nextId: "root" },
    ],
  },

  /* ---------- 6. See Our Work / Talk to Us ---------- */
  "work-contact": {
    id: "work-contact",
    text: "Explore real live websites we've shipped for Indian businesses or reach our team directly:",
    options: [
      { label: "Live Client Projects (IVS & Craftora)", nextId: "work-clients" },
      { label: "Industry Showcases", nextId: "work-showcases" },
      { label: "Request a Free Quote", nextId: "contact-quote" },
      { label: "Chat on WhatsApp / Call Us", nextId: "contact-direct" },
      { label: "Back to main menu", nextId: "root" },
    ],
  },
  "work-clients": {
    id: "work-clients",
    text: "Here are two live client websites we designed, built, and launched:",
    bullets: [
      "Indian Vibratory System (IVS) — B2B industrial manufacturer catalog & RFQ website",
      "Craftora — Handmade DIY kits & gifting storefront with WhatsApp UPI ordering",
    ],
    links: [
      { label: "IVS Case Study", href: "/work/indian-vibratory-system" },
      { label: "Craftora Case Study", href: "/work/craftora" },
      { label: "See full portfolio", href: "/work" },
    ],
    options: [
      { label: "Request a Free Quote", nextId: "contact-quote" },
      { label: "Back to main menu", nextId: "root" },
    ],
  },
  "work-showcases": {
    id: "work-showcases",
    text: "We also have interactive industry showcases for clinics, restaurants, and D2C apparel brands so you can see our design quality up close.",
    links: [
      { label: "View Portfolio & Showcases", href: "/work" },
      { label: "Industries We Serve", href: "/industries" },
    ],
    options: [
      { label: "Request a Free Quote", nextId: "contact-quote" },
      { label: "Back to main menu", nextId: "root" },
    ],
  },
  "contact-quote": {
    id: "contact-quote",
    text: "Tell us what you need on our contact page — we reply within one business day with clear next steps and a written quote.",
    links: [
      { label: "Go to Contact & Free Quote", href: "/contact" },
      { label: "Explore All Services", href: "/services" },
    ],
    options: [
      { label: "Chat on WhatsApp / Call Us", nextId: "contact-direct" },
      { label: "Back to main menu", nextId: "root" },
    ],
  },
  "contact-direct": {
    id: "contact-direct",
    text: "Prefer talking directly? Reach our team Mon–Sat, 10 AM – 7 PM IST:",
    bullets: [
      "Phone / WhatsApp: +91 7499283045",
      "Email: contact@makvion.com",
    ],
    links: [
      { label: "Chat on WhatsApp", href: "https://wa.me/917499283045", external: true },
      { label: "Call +91 7499283045", href: "tel:+917499283045", external: true },
      { label: "Open Contact Page", href: "/contact" },
    ],
    options: [
      { label: "Back to main menu", nextId: "root" },
    ],
  },

  /* ---------- Online Stores ---------- */
  stores: {
    id: "stores",
    text: "We set up and improve online stores on Shopify, Dukaan, and WooCommerce — including catalog upload, Indian payments, and shipping. What do you need?",
    options: [
      { label: "Shopify & Dukaan Store Setup", nextId: "stores-platforms" },
      { label: "WooCommerce Stores", nextId: "web-wordpress" },
      { label: "Catalog, Payments & Shipping", nextId: "stores-catalog" },
      { label: "Back to main menu", nextId: "root" },
    ],
  },
  "stores-platforms": {
    id: "stores-platforms",
    text: "We design, customise, and launch Shopify and Dukaan stores so they look sharp and are ready to sell across India.",
    bullets: [
      "Theme customisation matched to your brand",
      "Product collections, variants, and photo cleanup",
      "Razorpay / UPI / COD checkout and shipping setup",
    ],
    links: [
      { label: "Shopify, Dukaan & Platform Stores", href: "/services/shopify-ecommerce" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },
  "stores-catalog": {
    id: "stores-catalog",
    text: "Already have a store but the catalog, checkout, or shipping feels messy? We organise products, connect Indian payments, and clean up the buying flow.",
    bullets: [
      "Product titles, variants, and collection structure",
      "UPI, cards, COD, and GST invoice setup",
      "Shiprocket or similar shipping rules",
    ],
    links: [
      { label: "Shopify, Dukaan & Platform Stores", href: "/services/shopify-ecommerce" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },

  /* ---------- Website Redesign starting topic ---------- */
  "redesign-start": {
    id: "redesign-start",
    text: "If your current website looks outdated, loads slowly, or needs new pages and ongoing updates, we can revamp it without losing your Google URLs. What should we look at?",
    options: [
      { label: "Full Website Redesign", nextId: "web-redesign" },
      { label: "New Pages, Features & Updates", nextId: "redesign-updates" },
      { label: "Speed & SEO Cleanup", nextId: "redesign-speed" },
      { label: "Ongoing Maintenance", nextId: "redesign-care" },
      { label: "Back to main menu", nextId: "root" },
    ],
  },
  "redesign-updates": {
    id: "redesign-updates",
    text: "We add new pages, sections, forms, and features to your existing website, and keep content, photos, and offers up to date.",
    bullets: [
      "New service, product, or landing pages",
      "Forms, WhatsApp buttons, and content updates",
      "Careful changes that keep existing URLs working",
    ],
    links: [
      { label: "Website Redesign & Maintenance", href: "/services/website-redesign" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },
  "redesign-speed": {
    id: "redesign-speed",
    text: "We speed up slow websites and clean up technical SEO so pages load faster on Indian mobile networks and stay easy for Google to understand.",
    bullets: [
      "Core Web Vitals and image optimisation",
      "Titles, headings, sitemap, and indexing fixes",
      "Mobile layout fixes without a full rebuild when possible",
    ],
    links: [
      { label: "Website Redesign & Maintenance", href: "/services/website-redesign" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },
  "redesign-care": {
    id: "redesign-care",
    text: "After launch, we can keep your website updated, backed up, and monitored — including small design changes, plugin or content updates, and ongoing care.",
    links: [
      { label: "Website Redesign & Maintenance", href: "/services/website-redesign" },
      { label: "Get a free quote", href: "/contact" },
    ],
    options: BACK_AND_QUOTE,
  },
};
