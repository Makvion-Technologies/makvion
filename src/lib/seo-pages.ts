export type FaqItem = { q: string; a: string };

export type ServiceLanding = {
  slug: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  serviceType: string;
  kicker: string;
  h1Lead: string;
  h1Accent: string;
  intro: string;
  timeline: string;
  bestFor: string[];
  deliverables: { title: string; body: string }[];
  indiaAdvantages: { title: string; body: string }[];
  relatedWork: { slug: string; title: string; summary: string; liveUrl: string; type: "client" | "showcase" }[];
  faqs: FaqItem[];
};

export const serviceLandings: ServiceLanding[] = [
  {
    slug: "business-websites",
    navLabel: "Business websites",
    metaTitle: "Business Website Design Company in India | Makvion",
    metaDescription:
      "Custom business website design in India built for speed, Google rankings, and WhatsApp or phone enquiries. Approve your design first with Makvion.",
    keywords: [
      "business website design company in India",
      "custom company website India",
      "small business website design India",
      "corporate website development India",
    ],
    serviceType: "Business Website Design and Development",
    kicker: "Business websites · Pan-India",
    h1Lead: "Custom business websites built to win customers",
    h1Accent: "across India.",
    intro:
      "Whether your buyers are in Mumbai, Delhi NCR, Bengaluru, Hyderabad, Pune, Chennai, Ahmedabad, or industrial hubs nationwide, your website is the first thing they judge. We design fast, mobile-first business websites that rank on Google and turn visitors into calls and WhatsApp enquiries.",
    timeline: "Typically 2–3 weeks from approved design",
    bestFor: [
      "B2B manufacturers, exporters, and industrial suppliers",
      "Clinics, dental practices, labs, and diagnostic centres",
      "CA firms, architects, consultants, and service businesses",
      "Coaching institutes, schools, real estate firms, and local showrooms",
    ],
    deliverables: [
      { title: "Custom design approved before coding", body: "We design your homepage and key screens around your brand and buyers—never a recycled theme—and start building only after you sign off." },
      { title: "Mobile-first speed on Indian 4G & 5G", body: "Optimised WebP/AVIF images, clean semantic HTML, and lightweight scripts so pages open smoothly on budget Android phones as well as laptops." },
      { title: "Built-in technical SEO & GEO", body: "Clean URLs, unique titles and meta descriptions, XML sitemap, structured JSON-LD schema, and search-intent headings from day one." },
      { title: "WhatsApp, call & quote enquiry flows", body: "Direct tap-to-call, pre-filled WhatsApp buttons, and reliable enquiry forms routed straight to your inbox so leads never slip away." },
      { title: "Analytics & Search Console handover", body: "Google Search Console, sitemap submission, and privacy-respecting analytics configured on your own accounts." },
      { title: "100% ownership, zero lock-in", body: "Once complete, you own the domain, hosting account, design assets, and full source code." },
    ],
    indiaAdvantages: [
      { title: "Built for how Indian buyers enquire", body: "Indian buyers prefer quick WhatsApp chats and direct phone calls over long multi-step forms. We put both front and centre without clutter." },
      { title: "Remote delivery across every Indian city", body: "From discovery calls to live preview links and launch, we collaborate smoothly online with business owners across India." },
      { title: "Milestone payments via UPI or bank transfer", body: "Pay in clear stages as you approve design and build milestones, with a fixed written quote upfront." },
    ],
    relatedWork: [
      {
        slug: "/work/indian-vibratory-system",
        title: "Indian Vibratory System (IVS)",
        summary: "Fast B2B manufacturing website for custom vibratory bowl feeders and automation units, built for industrial buyers across India.",
        liveUrl: "https://indianvibratorysystem.com/",
        type: "client",
      },
      {
        slug: "/work#dental",
        title: "Sahyadri Smiles Dental",
        summary: "Interactive healthcare showcase with treatment pages and two-tap appointment requests.",
        liveUrl: "/sahyadri-smiles",
        type: "showcase",
      },
    ],
    faqs: [
      {
        q: "How long does a custom business website take to launch?",
        a: "Most custom business websites take 2–3 weeks from design approval, depending on the number of pages and how quickly content and photos are ready.",
      },
      {
        q: "Will my business website rank on Google across India?",
        a: "Every business website we build ships with clean technical SEO—fast Core Web Vitals, proper heading hierarchy, unique metadata, canonical tags, sitemap.xml, and structured data—giving your site a strong foundation for national and city-level rankings.",
      },
      {
        q: "Can we update text and photos later without paying every time?",
        a: "Yes. We can set up simple content editing or provide clean documentation, and you own the full codebase and hosting so you are never locked in.",
      },
      {
        q: "Do you work with businesses outside Pune and Maharashtra?",
        a: "Yes. We work with businesses across India—including Mumbai, Delhi NCR, Bengaluru, Hyderabad, Chennai, Ahmedabad, Surat, and Jaipur—over video calls, WhatsApp, and live preview links.",
      },
    ],
  },
  {
    slug: "ecommerce-websites",
    navLabel: "E-commerce websites",
    metaTitle: "Custom E-Commerce Store Development India | Makvion",
    metaDescription:
      "Custom e-commerce and D2C storefront development in India with fast product pages, Razorpay UPI/COD or WhatsApp checkout. Request a free quote.",
    keywords: [
      "e-commerce website development India",
      "D2C online store design India",
      "Razorpay UPI website India",
      "custom online store India",
    ],
    serviceType: "E-Commerce Website Development",
    kicker: "E-commerce & D2C · Pan-India",
    h1Lead: "E-commerce websites built for higher conversion",
    h1Accent: "across India.",
    intro:
      "Indian online shoppers browse on mobile, inspect product photos closely, and expect smooth UPI, card, COD, or WhatsApp ordering. We build fast, brand-first D2C storefronts without bloated monthly plugin stacks.",
    timeline: "Typically 3–6 weeks depending on catalogue and checkout scope",
    bestFor: [
      "Handmade, gifting, apparel, and lifestyle D2C brands",
      "Instagram-first brands upgrading from DM orders to a real storefront",
      "Retailers and wholesalers expanding pan-India online",
      "Speciality food, home décor, and niche consumer brands",
    ],
    deliverables: [
      { title: "Fast category & variant product pages", body: "Clear INR pricing, instant colour/design photo switching, mobile-friendly galleries, and crisp add-to-cart flows." },
      { title: "Flexible Indian checkout options", body: "Integrate Razorpay (UPI, cards, net banking, wallets) and COD—or launch with a zero-commission cart-to-WhatsApp UPI order flow like Craftora." },
      { title: "Order, stock & catalogue management", body: "Practical admin tools and clean order emails so your team can update products, variants, and availability without developer help." },
      { title: "Pan-India shipping & policy pages", body: "Clear shipping timelines, returns policy, pincode/delivery guidance, and trust cues that reduce cart abandonment." },
      { title: "Product SEO & fast edge hosting", body: "Clean product URLs, structured metadata, and fast hosting on Cloudflare or Vercel so social and Google shoppers never wait." },
      { title: "Zero platform lock-in", body: "Own your store, customer relationships, and codebase outright without rising monthly app fees." },
    ],
    indiaAdvantages: [
      { title: "UPI-first & WhatsApp-ready", body: "Designed around how Indian D2C shoppers actually pay—whether instant Razorpay UPI checkout or direct WhatsApp order confirmation." },
      { title: "Built for mobile traffic from Instagram & Google", body: "Product photos and variant pickers fit cleanly on phone and laptop screens so buyers never hunt for the buy button." },
      { title: "Lower ongoing overhead", body: "Avoid stacking expensive monthly SaaS plugins just to get basic variant switching, custom gift forms, or clean speed." },
    ],
    relatedWork: [
      {
        slug: "/work/craftora",
        title: "Craftora",
        summary: "Live mobile-first D2C storefront for handmade DIY kits, activity calendars, and custom gifts with variant photo-switching and WhatsApp UPI checkout.",
        liveUrl: "https://gowithcraftora.com/",
        type: "client",
      },
      {
        slug: "/work#store",
        title: "Indigo Loom",
        summary: "Interactive apparel D2C showcase with editorial product galleries, pincode checks, and UPI/COD checkout flows.",
        liveUrl: "/indigo-loom",
        type: "showcase",
      },
    ],
    faqs: [
      {
        q: "Should my Indian D2C brand use Razorpay checkout or WhatsApp UPI ordering?",
        a: "If you process high daily volume with automated shipping labels, Razorpay UPI/card checkout is ideal. If you sell custom, handmade, or high-touch items and want zero gateway fees, a cart-to-WhatsApp UPI flow (like we built for Craftora) converts strongly with zero recurring overhead.",
      },
      {
        q: "Can you migrate our products from Instagram DMs or an existing store?",
        a: "Yes. We help organise your product categories, variants, descriptions, and optimised photos into a clean, searchable storefront.",
      },
      {
        q: "Do you support custom gift orders, return gifts, or bulk enquiries?",
        a: "Yes. We build dedicated custom-order forms and category pages tailored to festive seasons, corporate gifting, or bulk B2B buyers.",
      },
      {
        q: "How fast will our product pages load on mobile data?",
        a: "We serve modern WebP/AVIF images and lean frontend code on edge CDN infrastructure so product pages open quickly on 4G across India.",
      },
    ],
  },
  {
    slug: "web-applications",
    navLabel: "Web applications",
    metaTitle: "Custom Web App & SaaS Development in India | Makvion",
    metaDescription:
      "Custom web application and SaaS MVP development in India using Next.js, React, TypeScript, and Postgres. Built with milestone transparency.",
    keywords: [
      "custom web application development India",
      "SaaS MVP development company India",
      "Next.js web app development India",
      "internal business software India",
    ],
    serviceType: "Custom Web Application and SaaS Development",
    kicker: "Web apps & SaaS · Pan-India",
    h1Lead: "Custom web apps and SaaS products engineered",
    h1Accent: "to ship cleanly.",
    intro:
      "Whether you are launching a SaaS MVP or replacing messy spreadsheets with an internal operations portal, we build reliable web applications on the same modern stack we use for our own software products.",
    timeline: "Typically 5–10 weeks depending on scope",
    bestFor: [
      "Founders building a focused SaaS MVP to reach paying users",
      "Growing businesses replacing manual spreadsheets and WhatsApp tracking",
      "B2B teams needing client portals, order trackers, or quote calculators",
      "Operations teams needing role-based admin dashboards and reports",
    ],
    deliverables: [
      { title: "Product scoping & UX flows", body: "Clear user journeys, database schema, and screen wireframes agreed before engineering starts." },
      { title: "Authentication & role-based access", body: "Secure logins, team permissions, and admin panels built cleanly from day one." },
      { title: "Payments & subscription billing", body: "Razorpay, UPI Autopay, and card billing integrations built cleanly for Indian SaaS and web app subscriptions." },
      { title: "Modern TypeScript & cloud stack", body: "Next.js, React, TypeScript, Postgres/Prisma, and reliable cloud deployment on Vercel or Cloudflare." },
      { title: "Milestone previews you can click", body: "Test real working features on a live staging link at every milestone instead of waiting until the final week." },
      { title: "Clean handover & documentation", body: "Readable repository, environment setup notes, and full IP ownership transferred to your team." },
    ],
    indiaAdvantages: [
      { title: "Built by product makers", body: "We build and run our own SaaS products like Websites With Punch, so we think about reliability, monitoring, and user retention—not just ticking spec boxes." },
      { title: "Lean scope that reaches launch faster", body: "We help cut bloated features from v1 so you launch sooner, learn from real users, and keep budget focused." },
      { title: "Transparent milestone billing", body: "Fixed scope per milestone with written estimates before each phase begins." },
    ],
    relatedWork: [
      {
        slug: "/products",
        title: "Websites With Punch",
        summary: "Makvion's own SaaS monitoring platform for website uptime, SSL expiry, and domain renewal alerts.",
        liveUrl: "https://www.websiteswithpunch.com/",
        type: "client",
      },
      {
        slug: "/work/craftora",
        title: "Craftora Storefront",
        summary: "Custom Cloudflare Workers web application powering interactive cart state and variant switching.",
        liveUrl: "https://gowithcraftora.com/",
        type: "client",
      },
    ],
    faqs: [
      {
        q: "What tech stack do you use for custom web applications?",
        a: "We primarily build with Next.js, React, TypeScript, Tailwind CSS, Postgres/Prisma, and Cloudflare or Vercel—choosing proven, maintainable tools that any strong developer can work with later.",
      },
      {
        q: "Do I own 100% of the source code and intellectual property?",
        a: "Yes. Upon payment of milestones, all source code, repositories, and cloud accounts belong completely to you.",
      },
      {
        q: "Can we start with an MVP and add features in Phase 2?",
        a: "Yes—in fact, we recommend it. Shipping a focused v1 in 5–8 weeks lets you validate with real customers before investing in secondary features.",
      },
      {
        q: "Do you provide post-launch support and monitoring?",
        a: "Yes. Every launch includes a post-launch support window, and we offer ongoing maintenance and uptime monitoring.",
      },
    ],
  },
  {
    slug: "website-redesign",
    navLabel: "Website redesign",
    metaTitle: "Website Redesign & Speed Upgrade in India | Makvion",
    metaDescription:
      "Turn a slow or outdated website into a fast, modern, SEO-ready site without losing Google rankings. Free homepage redesign concept from Makvion.",
    keywords: [
      "website redesign services India",
      "website speed optimization India",
      "Core Web Vitals upgrade India",
      "modernize business website India",
    ],
    serviceType: "Website Redesign and Performance Optimization",
    kicker: "Website redesign · Pan-India",
    h1Lead: "Upgrade your outdated website without losing",
    h1Accent: "your Google rankings.",
    intro:
      "If your current site looks dated, loads slowly on mobile, or fails to convert ad and search visitors into enquiries, a structured redesign fixes both first impressions and technical SEO—while protecting your existing URLs.",
    timeline: "Typically 2–4 weeks",
    bestFor: [
      "Established businesses whose website no longer matches their real-world quality",
      "Slow WordPress or builder sites failing Core Web Vitals on mobile",
      "Businesses running Google or Meta ads to pages that don't convert",
      "Sites with broken mobile layouts, unclear CTAs, or weak Google visibility",
    ],
    deliverables: [
      { title: "Free homepage redesign concept first", body: "See how your refreshed homepage can look before committing to the full rebuild." },
      { title: "Full SEO & URL redirect mapping", body: "We audit your existing indexed URLs and map 301 redirects so you keep hard-earned search equity." },
      { title: "Core Web Vitals & mobile overhaul", body: "Lean code, optimised media, and crisp mobile layouts engineered to load fast across Indian networks." },
      { title: "Clearer conversion architecture", body: "Sharper headings, proof points, and visible call/WhatsApp/quote CTAs that make taking action effortless." },
      { title: "Structured data & GEO readiness", body: "Clean Organization, Service, and FAQ schema plus llms.txt so both Google and AI search engines understand your business." },
      { title: "Smooth zero-downtime cutover", body: "Tested on a preview URL first, then switched cleanly on your domain with Search Console verification." },
    ],
    indiaAdvantages: [
      { title: "Fix mobile drop-offs immediately", body: "Over 75% of Indian business discovery happens on phones—fixing mobile speed and tap targets often unlocks enquiries right away." },
      { title: "No bloated page-builder renewals", body: "Move off heavy themes and broken plugins onto a clean, low-maintenance modern stack." },
      { title: "Keep your domain & email untouched", body: "We handle DNS transitions carefully so your business email and domain stay online without interruption." },
    ],
    relatedWork: [
      {
        slug: "/work/indian-vibratory-system",
        title: "Indian Vibratory System (IVS)",
        summary: "Clean, spec-driven industrial B2B presence built for fast mobile speed and direct WhatsApp enquiries.",
        liveUrl: "https://indianvibratorysystem.com/",
        type: "client",
      },
      {
        slug: "/work/craftora",
        title: "Craftora",
        summary: "Brand-true D2C storefront replacing messy manual ordering with clean category browsing and WhatsApp checkout.",
        liveUrl: "https://gowithcraftora.com/",
        type: "client",
      },
    ],
    faqs: [
      {
        q: "Will redesigning my website hurt my existing Google rankings?",
        a: "Not when done properly. We preserve working URLs wherever possible, set up clean 301 redirects for any changed paths, improve page speed, and strengthen on-page SEO.",
      },
      {
        q: "Can you redesign a slow WordPress or Wix site onto a faster stack?",
        a: "Yes. We regularly rebuild slow builder sites into lean, fast custom websites while keeping your domain and business email intact.",
      },
      {
        q: "Can I see a homepage concept before paying?",
        a: "Yes. Share your current website URL and goals, and we will show you a free homepage design concept before you decide.",
      },
      {
        q: "Will my business email go down during the switch?",
        a: "No. We preserve your existing MX and email DNS records and only update the web records once the new site is verified.",
      },
    ],
  },
  {
    "slug": "wordpress-websites",
    "navLabel": "WordPress & WooCommerce",
    "metaTitle": "WordPress & WooCommerce Development India | Makvion",
    "metaDescription": "Custom WordPress website design and WooCommerce store development in India. Fast themes, Razorpay UPI checkout, speed cleanups, and ongoing care.",
    "keywords": [
      "WordPress website development India",
      "WooCommerce store development India",
      "WordPress speed optimization India",
      "WordPress maintenance services India"
    ],
    "serviceType": "WordPress and WooCommerce Website Development",
    "kicker": "WordPress & WooCommerce · Pan-India",
    "h1Lead": "Fast, clean WordPress & WooCommerce websites",
    "h1Accent": "without plugin bloat.",
    "intro": "WordPress powers thousands of Indian company websites and online stores—when built cleanly, it is easy for your team to update every day. We build lightweight WordPress sites and WooCommerce stores, fix slow legacy sites, and handle security, backups, and plugin updates.",
    "timeline": "Typically 2–3 weeks from approved design",
    "bestFor": [
      "Businesses that want an easy dashboard to edit pages and blogs in-house",
      "Retailers and D2C brands running WooCommerce with UPI, cards, and COD",
      "Companies stuck with a slow, hacked, or plugin-heavy WordPress site",
      "Consultants, clinics, academies, and B2B firms across India"
    ],
    "deliverables": [
      {
        "title": "Clean custom layout (no heavy theme bloat)",
        "body": "We build with lean blocks and minimal plugins so your site stays fast, stable, and easy to edit without breaking layouts."
      },
      {
        "title": "WooCommerce with Indian payments & shipping",
        "body": "Razorpay / Cashfree UPI checkout, GST invoice support, pincode checks, and Shiprocket-ready order workflows."
      },
      {
        "title": "Speed & Core Web Vitals tuning",
        "body": "Image compression to WebP, caching, database cleanup, and script trimming so pages load quickly on Indian 4G networks."
      },
      {
        "title": "Security hardening, backups & updates",
        "body": "Malware cleanup, login hardening, automated off-site backups, and routine WordPress/plugin update care."
      },
      {
        "title": "On-page SEO & schema setup",
        "body": "Clean permalinks, XML sitemap, structured data, and Google Search Console configuration included at launch."
      },
      {
        "title": "Full admin handover & training",
        "body": "You own your hosting, domain, and WordPress admin. We show your team how to publish updates confidently."
      }
    ],
    "indiaAdvantages": [
      {
        "title": "Built for easy in-house edits",
        "body": "Update banners, product prices, job openings, or blog posts yourself without waiting on a developer for every small text change."
      },
      {
        "title": "Rescue & speed-up for existing sites",
        "body": "Already on WordPress? We audit what is slowing it down, remove redundant plugins, and stabilise it without losing your Google URLs."
      },
      {
        "title": "Pan-India support, Mon–Sat IST",
        "body": "Direct communication on WhatsApp and calls with our team in India—zero ticket-queue delays."
      }
    ],
    "relatedWork": [
      {
        "slug": "/work/indian-vibratory-system",
        "title": "Indian Vibratory System (IVS)",
        "summary": "B2B industrial manufacturer website with structured product catalogues and WhatsApp RFQ lead flows.",
        "liveUrl": "https://indianvibratorysystem.com/",
        "type": "client"
      },
      {
        "slug": "/work/craftora",
        "title": "Craftora",
        "summary": "Handmade DIY kits & gifting storefront designed for effortless mobile browsing and UPI ordering.",
        "liveUrl": "https://gowithcraftora.com/",
        "type": "client"
      }
    ],
    "faqs": [
      {
        "q": "Should I choose WordPress or a custom Next.js website?",
        "a": "Choose WordPress if your team wants a familiar visual dashboard to publish frequent blogs, pages, or WooCommerce products. Choose custom Next.js when maximum speed, custom software features, or zero plugin maintenance matters most. We help you pick honestly on our free call."
      },
      {
        "q": "Can you fix and speed up our existing slow WordPress website?",
        "a": "Yes. We audit heavy themes, unused plugins, oversized images, and hosting bottlenecks, then clean and optimise your existing WordPress site without breaking your pages."
      },
      {
        "q": "Do you handle WooCommerce setup with Razorpay and UPI?",
        "a": "Yes. We configure WooCommerce products, categories, variations, Razorpay/UPI/COD checkout, GST tax slabs, and shipping rules for India."
      },
      {
        "q": "Will we be able to update text and photos ourselves?",
        "a": "Yes. We set up clean editable blocks and walk your team through making everyday text, photo, and product updates."
      }
    ]
  },
  {
    "slug": "shopify-ecommerce",
    "navLabel": "Shopify, Dukaan & Platforms",
    "metaTitle": "Shopify, Dukaan, Wix & Webflow Setup India | Makvion",
    "metaDescription": "Shopify, Dukaan, Wix, Webflow, and Squarespace store setup & customisation in India. Clean themes, UPI/COD checkout, catalog uploads, and SEO.",
    "keywords": [
      "Shopify store setup India",
      "Dukaan store setup India",
      "Wix and Webflow website design India",
      "Shopify developer India"
    ],
    "serviceType": "Shopify, Dukaan, Wix and Webflow Store Setup",
    "kicker": "E-commerce & no-code platforms · Pan-India",
    "h1Lead": "Shopify, Dukaan, Wix & Webflow stores set up",
    "h1Accent": "to convert buyers.",
    "intro": "Want to launch quickly on Shopify, Dukaan, Wix, Webflow, or Squarespace without wrestling with messy themes, broken mobile layouts, or confusing payment settings? We design, configure, upload your catalog, and optimise your platform store so it looks sharp and sells from day one.",
    "timeline": "Typically 1–3 weeks depending on catalog size",
    "bestFor": [
      "D2C brands launching or revamping on Shopify or Dukaan in India",
      "Retailers moving from Instagram DMs or WhatsApp broadcasts to a real store",
      "Founders and creators who want a polished Wix, Webflow, or Squarespace site",
      "Brands needing clean catalog uploads, collection structure, and checkout fixes"
    ],
    "deliverables": [
      {
        "title": "Brand-matched theme customisation",
        "body": "We tailor typography, colours, homepage sections, and product templates so your store looks custom—not like a default starter theme."
      },
      {
        "title": "Complete catalog & variant setup",
        "body": "Structured collections, clean product titles, size/colour variants, optimised product photos, and trust badges."
      },
      {
        "title": "Indian checkout, UPI, COD & shipping",
        "body": "Razorpay / Cashfree / Shopify Payments, COD rules, Shiprocket or Delhivery shipping zones, and GST invoice configuration."
      },
      {
        "title": "WhatsApp chat & abandoned-cart basics",
        "body": "Quick WhatsApp enquiry buttons, order notifications, and clean cart flows built for Indian mobile shoppers."
      },
      {
        "title": "Platform SEO & speed cleanup",
        "body": "Collection/product meta titles, alt text, clean URLs, Google Search Console, and removal of slow unnecessary apps."
      },
      {
        "title": "Store handover for daily operations",
        "body": "Your team gets a clean admin ready to add products, run festive sales, and fulfill orders smoothly."
      }
    ],
    "indiaAdvantages": [
      {
        "title": "Right platform for your stage",
        "body": "We work across Shopify, Dukaan, Wix, Webflow, and Squarespace—and tell you upfront if a custom-coded store is smarter long term."
      },
      {
        "title": "App-bloat prevention",
        "body": "Too many paid Shopify plugins slow your store down and inflate monthly bills. We keep your stack lean."
      },
      {
        "title": "Catalog work handled for you",
        "body": "Our team handles product uploads, image resizing, and collection tagging so you don't spend weeks in spreadsheets."
      }
    ],
    "relatedWork": [
      {
        "slug": "/work/craftora",
        "title": "Craftora",
        "summary": "Indian handmade DIY kits & gifts storefront with clean collections and instant mobile ordering.",
        "liveUrl": "https://gowithcraftora.com/",
        "type": "client"
      },
      {
        "slug": "/work#store",
        "title": "Indigo Loom",
        "summary": "Apparel D2C showcase demonstrating clean product galleries, pincode delivery checks, and UPI/COD flows.",
        "liveUrl": "/indigo-loom",
        "type": "showcase"
      }
    ],
    "faqs": [
      {
        "q": "Can you set up a store on Dukaan as well as Shopify?",
        "a": "Yes. We set up and customise stores on Shopify, Dukaan, Wix, Webflow, and Squarespace—covering theme polish, collections, product uploads, Indian payments, and shipping."
      },
      {
        "q": "What is the difference between this and your Custom E-Commerce service?",
        "a": "This service is for brands that want to run on hosted platforms like Shopify, Dukaan, Wix, or Webflow. Our Custom E-Commerce service builds bespoke Next.js storefronts when you want zero platform fees or custom checkout workflows."
      },
      {
        "q": "Can you upload all our products and fix our existing Shopify store?",
        "a": "Yes. Whether you are starting from scratch or need an existing Shopify or Dukaan store cleaned up, sped up, and restyled, we handle both."
      },
      {
        "q": "Do you integrate Shiprocket and Razorpay?",
        "a": "Yes. We configure Razorpay/UPI/COD payment gateways and shipping partners like Shiprocket or Delhivery as part of the store setup."
      }
    ]
  },
  {
    "slug": "seo-services",
    "navLabel": "Complete SEO Services",
    "metaTitle": "Website SEO Services Company in India | Makvion",
    "metaDescription": "Complete website SEO services in India: technical SEO audits, on-page & content SEO, Core Web Vitals speed, schema markup, and Search Console setup.",
    "keywords": [
      "website SEO services India",
      "technical SEO audit India",
      "on-page SEO services India",
      "SEO agency for Indian businesses"
    ],
    "serviceType": "Search Engine Optimization Services",
    "kicker": "Search Engine Optimization · Pan-India",
    "h1Lead": "Complete website SEO built for real",
    "h1Accent": "Google enquiries.",
    "intro": "A good-looking website does nothing if buyers cannot find it on Google. We fix the technical, structural, and content issues holding your site back—covering technical SEO, on-page optimisation, Core Web Vitals speed, schema markup, and clean Search Console & analytics tracking.",
    "timeline": "Initial audit & fixes in 1–2 weeks; optional monthly growth",
    "bestFor": [
      "Websites getting impressions or zero clicks in Google Search Console",
      "Businesses losing Google leads to competitors in their city or industry",
      "New websites that need proper indexing, sitemaps, and keyword-mapped pages",
      "Companies wanting honest, white-hat SEO without spammy backlink tricks"
    ],
    "deliverables": [
      {
        "title": "Technical SEO & crawlability audit",
        "body": "Fix redirect errors, canonical mismatches, broken links, robots.txt blocks, XML sitemaps, and duplicate indexable pages."
      },
      {
        "title": "Keyword research & page mapping",
        "body": "Map real Indian buyer searches to dedicated service, industry, and location pages so pages stop competing with each other."
      },
      {
        "title": "On-page SEO & content structure",
        "body": "Optimise titles, meta descriptions, search-intent H1/H2 headings, internal linking, image alt tags, and readable copy."
      },
      {
        "title": "Structured JSON-LD schema",
        "body": "Clean Organization, LocalBusiness, Service, Product, BreadcrumbList, and FAQPage schema—strictly guideline-compliant."
      },
      {
        "title": "Core Web Vitals & mobile speed",
        "body": "Improve LCP, CLS, and image delivery so Google rewards your mobile experience across Indian networks."
      },
      {
        "title": "Search Console, Bing, GA4 & Clarity",
        "body": "Full verification, sitemap submission, indexing checks, and Microsoft Clarity session/heatmap setup so you see real results."
      }
    ],
    "indiaAdvantages": [
      {
        "title": "Zero black-hat shortcuts",
        "body": "No fake reviews, no spam backlink farms, and no keyword stuffing that risks Google penalties."
      },
      {
        "title": "Works on any website stack",
        "body": "We optimise Next.js, React, WordPress, Shopify, Dukaan, Wix, Webflow, and custom HTML websites."
      },
      {
        "title": "Plain-English reporting",
        "body": "You see real Search Console clicks, impressions, indexed pages, and enquiries—not confusing vanity jargon."
      }
    ],
    "relatedWork": [
      {
        "slug": "/work/indian-vibratory-system",
        "title": "Indian Vibratory System (IVS)",
        "summary": "Structured pan-India B2B product pages and technical SEO built for industrial buyer searches.",
        "liveUrl": "https://indianvibratorysystem.com/",
        "type": "client"
      },
      {
        "slug": "/guides/seo-ready-website-india",
        "title": "SEO-Ready Website Guide for India",
        "summary": "Our practical checklist covering technical SEO, on-page structure, and GEO fundamentals.",
        "liveUrl": "/guides/seo-ready-website-india",
        "type": "showcase"
      }
    ],
    "faqs": [
      {
        "q": "What specific SEO services are included under website SEO?",
        "a": "We cover technical SEO audits, crawl & indexing fixes, keyword research, on-page SEO (titles, descriptions, headings, copy), internal linking, Core Web Vitals speed fixes, JSON-LD schema, local SEO, and Google Search Console / GA4 / Clarity setup."
      },
      {
        "q": "Can you fix Google Search Console indexing errors on our current site?",
        "a": "Yes. We diagnose and fix 'Redirect error', 'Crawled – currently not indexed', canonical conflicts, duplicate URLs, and broken sitemaps directly."
      },
      {
        "q": "How long does SEO take to show results in India?",
        "a": "Technical fixes and indexing cleanups show up in Search Console within days to a couple of weeks. Competitive non-brand rankings typically build over 2–4 months of clean structure and content."
      },
      {
        "q": "Do you offer one-time SEO setup or ongoing monthly SEO?",
        "a": "Both. Many Indian businesses start with a one-time full technical + on-page SEO overhaul, and then add monthly content and ranking growth if they want to scale faster."
      }
    ]
  },
  {
    "slug": "geo-ai-search",
    "navLabel": "GEO & AI Search",
    "metaTitle": "GEO & AI Search Optimization in India | Makvion",
    "metaDescription": "Generative Engine Optimization (GEO) in India: get your business cited by ChatGPT, Perplexity, Google AI Overviews, and Gemini with llms.txt and schema.",
    "keywords": [
      "GEO services India",
      "Generative Engine Optimization India",
      "AI search optimization India",
      "ChatGPT and Perplexity SEO India"
    ],
    "serviceType": "Generative Engine Optimization and AI Search Visibility",
    "kicker": "Generative Engine Optimization · Pan-India",
    "h1Lead": "Get recommended by ChatGPT, Perplexity",
    "h1Accent": "& Google AI Overviews.",
    "intro": "More buyers across India now ask ChatGPT, Perplexity, Gemini, and Google AI Overviews to shortlist vendors before they ever click a blue link. GEO (Generative Engine Optimization) structures your website, entity signals, and factual answers so AI engines understand, trust, and cite your brand accurately.",
    "timeline": "Typically 1–2 weeks for full GEO foundation",
    "bestFor": [
      "B2B manufacturers, agencies, SaaS products, and service firms wanting AI citations",
      "Brands that AI assistants currently ignore, misdescribe, or confuse with others",
      "Websites relying on client-side JS that AI crawlers struggle to read",
      "Forward-looking Indian businesses building search visibility ahead of competitors"
    ],
    "deliverables": [
      {
        "title": "llms.txt & llms-full.txt authoring",
        "body": "Clean, machine-readable summaries of your services, products, locations, and official links crafted for AI crawlers."
      },
      {
        "title": "Entity & brand graph schema",
        "body": "Connected Organization, Service, Product, FAQPage, and sameAs links (LinkedIn, IndiaMART, GitHub, directories) so AI models verify who you are."
      },
      {
        "title": "Answer-first service & FAQ pages",
        "body": "Rewrite vague slogan copy into clear, factual, quotable paragraphs and FAQs that AI assistants can cite verbatim."
      },
      {
        "title": "AI crawler access & SSR check",
        "body": "Verify robots.txt and server-rendered HTML for GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot, and Google-Extended."
      },
      {
        "title": "Off-site entity consistency checklist",
        "body": "Align your exact brand name, description, and URL across LinkedIn, Google Business Profile, IndiaMART, Clutch, and industry listings."
      },
      {
        "title": "Citation & visibility baseline audit",
        "body": "Test how ChatGPT, Perplexity, and Google AI currently answer buyer prompts in your category and track improvements."
      }
    ],
    "indiaAdvantages": [
      {
        "title": "Early-mover edge in India",
        "body": "Most Indian competitors still ignore llms.txt, entity schema, and AI-readable answers—clean execution puts you ahead fast."
      },
      {
        "title": "Strengthens traditional Google SEO too",
        "body": "Clear answers, honest schema, and strong brand entity signals improve both Google Search rankings and AI citations together."
      },
      {
        "title": "Built with zero fluff",
        "body": "Everything is factual, verifiable, and free of fake ratings or spam tactics."
      }
    ],
    "relatedWork": [
      {
        "slug": "/work/indian-vibratory-system",
        "title": "Indian Vibratory System (IVS)",
        "summary": "Spec-rich B2B engineering pages structured clearly for both Google Search and AI buyer queries.",
        "liveUrl": "https://indianvibratorysystem.com/",
        "type": "client"
      },
      {
        "slug": "/work/craftora",
        "title": "Craftora",
        "summary": "Clean product taxonomy and answer-first category pages for Indian gifting and DIY buyers.",
        "liveUrl": "https://gowithcraftora.com/",
        "type": "client"
      }
    ],
    "faqs": [
      {
        "q": "What is the difference between SEO and GEO?",
        "a": "SEO helps your pages rank in traditional Google Search results. GEO (Generative Engine Optimization) ensures AI search tools like ChatGPT, Perplexity, Gemini, and Google AI Overviews can read, trust, and recommend your business in their direct answers."
      },
      {
        "q": "What is llms.txt and does my business need it?",
        "a": "llms.txt is a lightweight Markdown file at the root of your website that gives AI crawlers a structured map of your company, services, and key pages. Alongside clean HTML and schema, it makes your brand far easier for AI tools to summarise accurately."
      },
      {
        "q": "Can GEO help if Google or AI tools confuse our brand name?",
        "a": "Yes. Strengthening on-site Organization/WebSite alternateName schema, consistent sameAs profile links, and off-site directory listings helps search and AI engines recognise your exact brand entity."
      },
      {
        "q": "Do we need to rebuild our website for GEO?",
        "a": "Not always. If your site renders clean HTML, we can layer GEO upgrades—schema, llms.txt, FAQ structure, and entity alignment—directly onto your existing site."
      }
    ]
  },
  {
    "slug": "google-business-profile",
    "navLabel": "Google Business Profile",
    "metaTitle": "Google Business Profile & Local SEO India | Makvion",
    "metaDescription": "Google Business Profile setup, optimisation, and Local SEO services in India. Rank higher on Google Maps, get more calls, and manage reviews cleanly.",
    "keywords": [
      "Google Business Profile optimization India",
      "Google Maps SEO India",
      "Local SEO services India",
      "Google My Business setup India"
    ],
    "serviceType": "Google Business Profile and Local SEO Services",
    "kicker": "Google Maps & Local SEO · Pan-India",
    "h1Lead": "Show up first on Google Maps & turn local searches",
    "h1Accent": "into phone calls.",
    "intro": "When customers search for a clinic, showroom, factory, salon, restaurant, or service provider near them, Google Maps is the very first thing they tap. Our team handles complete Google Business Profile setup, category & service optimisation, photo updates, review workflows, and local citations.",
    "timeline": "Initial setup & optimisation in 3–7 days",
    "bestFor": [
      "Clinics, dental practices, diagnostic centres, and hospitals",
      "Retail shops, showrooms, restaurants, cafes, and salons",
      "Local service providers, contractors, coaching institutes, and CA/law firms",
      "B2B offices and factories wanting verified local trust on Google"
    ],
    "deliverables": [
      {
        "title": "Profile setup & verification support",
        "body": "Create or claim your Google Business Profile with accurate Name, Address, Phone (NAP), map pin, and service areas."
      },
      {
        "title": "Primary & secondary category tuning",
        "body": "Select the highest-intent Google categories and populate every service and product slot with clear Indian buyer keywords."
      },
      {
        "title": "Photos, business info & Q&A setup",
        "body": "Structured office/work photos, working hours, attributes, and pre-populated buyer Q&As so your listing looks active and trustworthy."
      },
      {
        "title": "Review collection & response workflow",
        "body": "Simple QR/WhatsApp review link setup so happy customers leave real reviews easily, plus professional response templates."
      },
      {
        "title": "Weekly Google Posts & updates",
        "body": "Optional ongoing posting of offers, new work, and announcements to signal freshness to Google Maps."
      },
      {
        "title": "Local directory & citation alignment",
        "body": "Consistent business details across IndiaMART, Justdial, Sulekha, Facebook, and your website's LocalBusiness schema."
      }
    ],
    "indiaAdvantages": [
      {
        "title": "Non-coding, fast-impact growth",
        "body": "You do not need a complex rebuild to start getting more Google Maps calls—clean profile execution moves the needle quickly."
      },
      {
        "title": "Suspension & cleanup guidance",
        "body": "We follow Google's real-world guidelines strictly so your profile stays safe from keyword-stuffing suspensions."
      },
      {
        "title": "Connected to your website & WhatsApp",
        "body": "We wire UTM-tracked website links and WhatsApp/call actions so you can see exactly how many leads Maps drives."
      }
    ],
    "relatedWork": [
      {
        "slug": "/work/indian-vibratory-system",
        "title": "Indian Vibratory System (IVS)",
        "summary": "Verified B2B manufacturer online presence pairing clean website SEO with industrial buyer discovery.",
        "liveUrl": "https://indianvibratorysystem.com/",
        "type": "client"
      },
      {
        "slug": "/work#dental",
        "title": "Sahyadri Smiles",
        "summary": "Local clinic web showcase demonstrating Maps-ready hours, treatments, and instant call/WhatsApp actions.",
        "liveUrl": "/sahyadri-smiles",
        "type": "showcase"
      }
    ],
    "faqs": [
      {
        "q": "Can you optimise our existing Google Business Profile or only new ones?",
        "a": "Both. We set up brand-new profiles from scratch and also audit and overhaul existing Google Business Profiles that are stuck below competitors on Google Maps."
      },
      {
        "q": "Do I keep full ownership of my Google Business Profile?",
        "a": "Yes, 100%. Your Google account remains the Primary Owner at all times; we only work as an authorised Manager when needed."
      },
      {
        "q": "Can you buy fake Google reviews to boost our rating?",
        "a": "No—we never touch fake reviews, because Google removes them and can suspend your listing. Instead, we set up a frictionless WhatsApp/QR review flow that helps your real customers leave honest reviews."
      },
      {
        "q": "Does Google Business Profile help even if we serve clients outside one city?",
        "a": "Yes. A verified, well-maintained profile builds instant brand trust when anyone across India searches your company name on Google."
      }
    ]
  },
  {
    "slug": "social-whatsapp-automation",
    "navLabel": "Social & WhatsApp Automation",
    "metaTitle": "Instagram DM & WhatsApp Automation India | Makvion",
    "metaDescription": "Instagram Comment-to-DM, Story-reply bots, Facebook Messenger, and WhatsApp Business automation in India. Capture leads 24/7 with official workflows.",
    "keywords": [
      "Instagram comment to DM automation India",
      "WhatsApp Business automation India",
      "Facebook Messenger automation India",
      "Instagram DM bot setup India"
    ],
    "serviceType": "Social Media and WhatsApp Business Automation",
    "kicker": "Instagram, Facebook & WhatsApp · Pan-India",
    "h1Lead": "Turn Instagram comments, Stories & WhatsApp",
    "h1Accent": "into instant leads.",
    "intro": "When someone comments on your Instagram Reel, replies to your Story, messages your Facebook Page, or pings you on WhatsApp at 11 PM, waiting until morning loses the sale. We build clean, Meta-compliant automations across Instagram, WhatsApp, and Facebook so every prospect gets an instant reply, link, or enquiry flow—24/7.",
    "timeline": "Typically 3–7 days to build, test, and launch",
    "bestFor": [
      "D2C brands, creators, and coaches running Reels & paid Instagram/Facebook ads",
      "Local businesses, clinics, and academies overwhelmed by repetitive DMs",
      "B2B teams wanting instant WhatsApp catalogues and enquiry qualification",
      "Businesses that want leads saved automatically to Google Sheets or CRM"
    ],
    "deliverables": [
      {
        "title": "Instagram Comment-to-DM automation",
        "body": "Prospects comment a keyword (e.g. 'LINK', 'CATALOG', 'QUOTE') on your Reel or post and instantly receive a DM with your product link, brochure, or WhatsApp CTA."
      },
      {
        "title": "Instagram Story-reply & DM menus",
        "body": "Auto-respond to Story mentions and replies, plus button-based DM flows that answer FAQs and collect phone numbers."
      },
      {
        "title": "WhatsApp Business & API workflows",
        "body": "Set up WhatsApp Business profile, product catalogue, greeting/away rules, button menus, and website-form-to-WhatsApp alerts."
      },
      {
        "title": "Facebook Page & Messenger automation",
        "body": "Comment-to-Messenger triggers and instant ad-enquiry responses so Facebook leads never go cold."
      },
      {
        "title": "Auto-sync leads to Google Sheets / CRM",
        "body": "Every captured name, phone number, and requirement is logged cleanly in a shared Google Sheet or CRM for your sales team."
      },
      {
        "title": "Testing, compliance & handover",
        "body": "Built on official Meta-approved tools so your Instagram, Facebook, and WhatsApp accounts stay safe."
      }
    ],
    "indiaAdvantages": [
      {
        "title": "Built for how India actually buys",
        "body": "Indian buyers love commenting on Reels and messaging on WhatsApp—meeting them there instantly multiplies conversions."
      },
      {
        "title": "No technical headaches for your team",
        "body": "We connect your Meta Business Suite, Instagram, Facebook, and WhatsApp cleanly and show you how to pause or tweak flows anytime."
      },
      {
        "title": "Works alongside your website",
        "body": "Route high-intent DMs straight to your website checkout, booking page, or sales team's WhatsApp."
      }
    ],
    "relatedWork": [
      {
        "slug": "/work/craftora",
        "title": "Craftora",
        "summary": "Indian gifting storefront pairing clean web browsing with instant WhatsApp order checkout.",
        "liveUrl": "https://gowithcraftora.com/",
        "type": "client"
      },
      {
        "slug": "/work/indian-vibratory-system",
        "title": "Indian Vibratory System (IVS)",
        "summary": "B2B industrial website wired directly to instant WhatsApp & phone RFQ enquiries.",
        "liveUrl": "https://indianvibratorysystem.com/",
        "type": "client"
      }
    ],
    "faqs": [
      {
        "q": "Is Instagram Comment-to-DM automation safe for our account?",
        "a": "Yes—when built using official Meta-approved APIs and platforms (not unofficial scraper bots). We only set up compliant workflows that follow Meta's messaging policies."
      },
      {
        "q": "Can it work on all our Reels and posts automatically?",
        "a": "Yes. You can trigger different DMs for specific Reels/posts using keywords, or set a universal fallback reply across your posts and Stories."
      },
      {
        "q": "Do we need WhatsApp Business API or is the regular WhatsApp Business app enough?",
        "a": "For small teams, a properly configured WhatsApp Business app (catalogue, quick replies, greeting/away messages) is often plenty. For higher volume, multi-agent replies, or automated website alerts, we set up WhatsApp Business API."
      },
      {
        "q": "Can captured Instagram and WhatsApp leads go straight into Google Sheets?",
        "a": "Yes. We connect your flows so every lead's name, phone number, and interest lands automatically in a Google Sheet or your CRM."
      }
    ]
  },
  {
    "slug": "social-media-management",
    "navLabel": "Social Media Management",
    "metaTitle": "Social Media Setup & Management in India | Makvion",
    "metaDescription": "Professional Instagram, Facebook, LinkedIn, and YouTube handle setup, profile optimisation, branded posting, and inbox management for Indian businesses.",
    "keywords": [
      "social media management India",
      "Instagram page setup and management India",
      "LinkedIn company page setup India",
      "Facebook business page management India"
    ],
    "serviceType": "Social Media Handle Setup and Management",
    "kicker": "Social Media Presence · Pan-India",
    "h1Lead": "Clean, consistent social handles across Instagram,",
    "h1Accent": "Facebook & LinkedIn.",
    "intro": "Half-finished bios, inconsistent logos, and pages that haven't posted in six months make even great businesses look inactive. Our team sets up, brands, and manages your Instagram, Facebook, LinkedIn, and YouTube handles so prospects trust you the moment they check your profile.",
    "timeline": "Profile setup in 3–5 days; optional monthly management",
    "bestFor": [
      "Businesses launching fresh Instagram, Facebook, LinkedIn, or YouTube handles",
      "Founders and B2B firms who don't have time to post consistently",
      "Brands wanting clean visual templates, highlights, and bio links that match their website",
      "Teams needing regular comment/DM monitoring and basic content scheduling"
    ],
    "deliverables": [
      {
        "title": "Complete handle setup & Meta Business Suite",
        "body": "Proper business accounts, LinkedIn Company Page, Facebook Page, Instagram Professional link, and clean role permissions."
      },
      {
        "title": "Bio, highlights & link-in-bio polish",
        "body": "Clear positioning bios, branded profile/cover graphics, organised Story Highlights, and tracked links back to your website."
      },
      {
        "title": "Consistent branded post & Reel calendar",
        "body": "Clean graphic templates, carousels, product showcases, and scheduled posting tailored to your industry."
      },
      {
        "title": "Caption writing & discovery hygiene",
        "body": "Plain, natural captions with relevant search keywords and hashtags—no cringey filler copy."
      },
      {
        "title": "Inbox & comment hygiene",
        "body": "Timely responses to basic enquiries and routing serious buyer DMs straight to your sales team or WhatsApp."
      },
      {
        "title": "Monthly reach & enquiry summary",
        "body": "Simple monthly snapshot showing what content drove profile visits, website clicks, and DMs."
      }
    ],
    "indiaAdvantages": [
      {
        "title": "Matches your website brand",
        "body": "Your social profiles, Google Business Profile, and website speak the same visual language."
      },
      {
        "title": "Strengthens brand SEO & trust",
        "body": "Active, properly linked social profiles reinforce your official brand entity on Google Search."
      },
      {
        "title": "Practical & reliable execution",
        "body": "Handled by our in-house digital operations team on a predictable schedule—no agency drama."
      }
    ],
    "relatedWork": [
      {
        "slug": "/work/craftora",
        "title": "Craftora",
        "summary": "D2C handmade gifting brand pairing clean web presentation with social-first discovery.",
        "liveUrl": "https://gowithcraftora.com/",
        "type": "client"
      },
      {
        "slug": "/work/indian-vibratory-system",
        "title": "Indian Vibratory System (IVS)",
        "summary": "Consistent B2B industrial brand identity built for procurement teams across India.",
        "liveUrl": "https://indianvibratorysystem.com/",
        "type": "client"
      }
    ],
    "faqs": [
      {
        "q": "Can you just do a one-time setup and polish of our social media profiles?",
        "a": "Yes. Many businesses start with a one-time profile setup and brand-polish package (Instagram, Facebook, LinkedIn, YouTube, Meta Business Suite) and optionally add monthly posting later."
      },
      {
        "q": "Do we keep admin ownership of all our social accounts?",
        "a": "Always. Every page and Meta Business account stays under your ownership—we work with granted access only."
      },
      {
        "q": "Can you pair social media management with Instagram Comment-to-DM automation?",
        "a": "Yes. Combining consistent Reels/posts with automated Comment-to-DM and WhatsApp follow-ups turns views directly into leads."
      },
      {
        "q": "Which platforms do you support?",
        "a": "Instagram, Facebook, LinkedIn Company Pages, YouTube channels, and X (Twitter) business profiles."
      }
    ]
  },
  {
    "slug": "digital-operations",
    "navLabel": "Directories & Digital Ops",
    "metaTitle": "IndiaMART, Marketplace & Digital Ops India | Makvion",
    "metaDescription": "Non-coding digital operations in India: IndiaMART & Justdial setup, Amazon/Flipkart/Meesho catalogs, business email (Google Workspace/Zoho), and CRM.",
    "keywords": [
      "IndiaMART profile optimization India",
      "Amazon Flipkart Meesho catalog services India",
      "business email setup India",
      "digital operations support India"
    ],
    "serviceType": "Digital Operations, Directory and Marketplace Listing Management",
    "kicker": "Non-coding technical ops · Pan-India",
    "h1Lead": "IndiaMART, marketplace catalogs & business",
    "h1Accent": "digital ops—done cleanly.",
    "intro": "Running a business online involves dozens of technical-but-non-coding tasks that eat up your week: IndiaMART & Justdial listings, Amazon/Flipkart/Meesho product catalogs, domain business email, DNS records, and wiring enquiry forms into Google Sheets. Our operations team takes all of it off your plate cleanly.",
    "timeline": "Typically 3–7 days per setup; ongoing support available",
    "bestFor": [
      "Manufacturers and B2B suppliers wanting higher-quality IndiaMART & TradeIndia leads",
      "Sellers launching or scaling catalogs on Amazon India, Flipkart, and Meesho",
      "Small businesses moving from @gmail.com to professional @yourcompany.com email",
      "Founders who want website, ad, and directory leads organised automatically in one sheet"
    ],
    "deliverables": [
      {
        "title": "IndiaMART, Justdial & B2B directory ops",
        "body": "Complete profile setup, clean product titles, specs, images, categories, and keyword-rich descriptions across IndiaMART, Justdial, TradeIndia, and Sulekha."
      },
      {
        "title": "Amazon, Flipkart & Meesho catalog setup",
        "body": "Seller account onboarding, bulk SKU uploads, clean product titles & bullet points, image formatting, and category tagging."
      },
      {
        "title": "Professional business email & DNS",
        "body": "Google Workspace, Zoho Mail, or Titan Email setup on your custom domain with SPF, DKIM, and DMARC so emails never land in spam."
      },
      {
        "title": "Lead-to-Sheet & WhatsApp routing",
        "body": "Connect website forms, Facebook/Instagram lead forms, and landing pages directly to Google Sheets, email, and WhatsApp alerts."
      },
      {
        "title": "Website content & catalog updates",
        "body": "Ongoing non-coding updates—new products, brochures, price PDFs, banners, team photos, and announcements."
      },
      {
        "title": "Brand directory & citation setup",
        "body": "Consistent company profiles across LinkedIn, Crunchbase, Clutch, GoodFirms, and industry directories to strengthen Google brand trust."
      }
    ],
    "indiaAdvantages": [
      {
        "title": "One reliable team for web + ops",
        "body": "No juggling three different freelancers for your website, IndiaMART catalog, email DNS, and marketplaces."
      },
      {
        "title": "Clean documentation & zero lock-in",
        "body": "Every account is created under your company email with clear handover notes."
      },
      {
        "title": "Flexible scope",
        "body": "Book a one-time setup or keep our team on hand for monthly catalog and operations updates."
      }
    ],
    "relatedWork": [
      {
        "slug": "/work/indian-vibratory-system",
        "title": "Indian Vibratory System (IVS)",
        "summary": "Structured B2B product catalog and enquiry workflow built for industrial buyers nationwide.",
        "liveUrl": "https://indianvibratorysystem.com/",
        "type": "client"
      },
      {
        "slug": "/work/craftora",
        "title": "Craftora",
        "summary": "Clean multi-category product organisation and seamless customer enquiry handling.",
        "liveUrl": "https://gowithcraftora.com/",
        "type": "client"
      }
    ],
    "faqs": [
      {
        "q": "Can you optimise our existing IndiaMART or Justdial listing?",
        "a": "Yes. We audit your current product titles, descriptions, photos, and categories, then rewrite and organise them so relevant buyers find you and send better-qualified enquiries."
      },
      {
        "q": "Do you handle Amazon India, Flipkart, and Meesho product uploads?",
        "a": "Yes. We assist with seller onboarding, bulk product catalog uploads, clean titles and bullet points, image sizing, and listing fixes."
      },
      {
        "q": "Can you set up professional @company.com email without breaking our existing mail?",
        "a": "Yes. We configure Google Workspace, Zoho Mail, or Titan Email along with proper MX, SPF, DKIM, and DMARC DNS records cleanly."
      },
      {
        "q": "Can we hire Makvion only for digital operations without building a new website?",
        "a": "Yes. Every service—from Google Business Profile and IndiaMART to marketplace catalogs and WhatsApp automation—can be booked standalone."
      }
    ]
  }
];

export type IndustryLanding = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  kicker: string;
  h1Lead: string;
  h1Accent: string;
  intro: string;
  buyerBehavior: string;
  mustHaves: { title: string; body: string }[];
  featuredProject: {
    label: string;
    name: string;
    summary: string;
    caseStudyPath: string;
    liveUrl: string;
    image: string;
    isExternal: boolean;
  };
  faqs: FaqItem[];
};

export const industryLandings: IndustryLanding[] = [
  {
    slug: "manufacturing",
    name: "Manufacturing & B2B",
    metaTitle: "Manufacturing & B2B Website Design in India | Makvion",
    metaDescription:
      "B2B website design for Indian manufacturers, exporters, and industrial suppliers. Spec-first catalogues, technical SEO, and WhatsApp RFQ flows.",
    keywords: [
      "manufacturing website design India",
      "B2B industrial website development India",
      "factory website design India",
      "exporter website India",
    ],
    kicker: "Manufacturing & B2B · Pan-India",
    h1Lead: "B2B websites that win serious industrial buyers",
    h1Accent: "across India.",
    intro:
      "Procurement managers, plant engineers, and export buyers judge your factory before they ever pick up the phone. We build crisp, spec-first B2B websites for Indian manufacturers, automation builders, and industrial suppliers.",
    buyerBehavior:
      "Industrial buyers search specific product dimensions, materials, and machine types on Google. They want clear specifications, real workshop credibility, and a fast way to send drawings or part photos on WhatsApp or email.",
    mustHaves: [
      { title: "Spec-first product & capability pages", body: "Clear diameter ranges, capacities, materials, and machine types structured so engineers find answers in seconds." },
      { title: "Direct WhatsApp & RFQ enquiry flows", body: "One-tap WhatsApp buttons for sending part photos or drawings, paired with clean quote request forms and tap-to-call numbers." },
      { title: "Pan-India B2B technical SEO", body: "Dedicated product pages and structured markup built to rank for high-intent industrial and B2B searches across India." },
      { title: "Fast, credible light-theme design", body: "Clean engineering typography and crisp product visuals that load quickly on factory-floor mobile networks." },
    ],
    featuredProject: {
      label: "Live client project",
      name: "Indian Vibratory System (IVS)",
      summary:
        "Custom light-theme B2B website for vibratory bowl feeders (200–600 mm), linear feeders (150–400 mm), stock feeders, elevators, and singling units—hosted on Cloudflare Pages with WhatsApp-your-component enquiries.",
      caseStudyPath: "/work/indian-vibratory-system",
      liveUrl: "https://indianvibratorysystem.com/",
      image: "/images/work/ivs-home.webp",
      isExternal: true,
    },
    faqs: [
      {
        q: "Can you showcase technical specifications and downloadable catalogues?",
        a: "Yes. We design clean HTML specification tables (which Google can index) alongside optional PDF brochures and component diagrams.",
      },
      {
        q: "Do you work with manufacturers outside Pune—like in Gujarat, Delhi NCR, Tamil Nadu, or Karnataka?",
        a: "Yes. We serve manufacturers and B2B suppliers across all Indian industrial hubs remotely via calls, WhatsApp, and live preview links.",
      },
      {
        q: "How does a B2B website help generate genuine RFQ leads?",
        a: "By pairing search-focused product pages with frictionless WhatsApp-your-part and phone CTAs so engineers can contact you the moment they verify your capability.",
      },
    ],
  },
  {
    slug: "d2c-ecommerce",
    name: "D2C Brands & E-Commerce",
    metaTitle: "D2C Brand Storefront Design for India | Makvion",
    metaDescription:
      "Custom D2C storefront and e-commerce design for Indian brands. Variant photo switching, Razorpay UPI/COD or WhatsApp checkout, built for mobile.",
    keywords: [
      "D2C website design India",
      "Indian e-commerce brand website",
      "handmade gift store website India",
      "UPI COD online store India",
    ],
    kicker: "D2C & E-commerce · Pan-India",
    h1Lead: "D2C storefronts designed to turn mobile browsers",
    h1Accent: "into repeat buyers.",
    intro:
      "Whether you sell handmade gifts, apparel, home décor, or speciality consumer products across India, your storefront should feel unmistakably like your brand—and make buying effortless on a phone.",
    buyerBehavior:
      "Indian D2C shoppers arrive from Instagram, WhatsApp shares, and Google search. They inspect product photos, switch colours or variants, check delivery details, and abandon slow checkouts or forced sign-up walls.",
    mustHaves: [
      { title: "Variant photo-switching product pages", body: "When a shopper taps a colour, size, or design option, the main product photo updates immediately with thumbnails in clear view." },
      { title: "UPI, COD or WhatsApp checkout", body: "Choose full Razorpay UPI/card/COD checkout or a zero-commission cart-to-WhatsApp UPI flow tailored to custom and handmade brands." },
      { title: "Category & festive collection pages", body: "Dedicated landing pages for gifting, Diwali/festive drops, and return gifts that rank on Google and convert social traffic." },
      { title: "Edge speed & mobile ergonomics", body: "Fast image loading and thumb-friendly cart drawers built for Indian 4G/5G connections." },
    ],
    featuredProject: {
      label: "Live client project",
      name: "Craftora",
      summary:
        "Mobile-first D2C storefront for handmade DIY art kits, activity calendars, festive décor, and custom return gifts—featuring instant variant photo switching and cart-to-WhatsApp UPI ordering on Cloudflare Workers.",
      caseStudyPath: "/work/craftora",
      liveUrl: "https://gowithcraftora.com/",
      image: "/images/work/craftora-home.webp",
      isExternal: true,
    },
    faqs: [
      {
        q: "Can my brand move from Instagram DMs to a proper website without high monthly fees?",
        a: "Yes. We build lightweight custom storefronts hosted on fast, low-cost infrastructure like Cloudflare Workers—with either Razorpay or WhatsApp UPI ordering.",
      },
      {
        q: "Can shoppers order customised products or bulk return gifts?",
        a: "Yes. We build dedicated custom-order pages and structured forms so you capture occasion, quantity, and personalisation details cleanly.",
      },
      {
        q: "Will our product pages be ready for Google Search?",
        a: "Yes. Every category and product page ships with clean URLs, descriptive metadata, alt text, and sitemap coverage.",
      },
    ],
  },
  {
    slug: "healthcare-clinics",
    name: "Healthcare & Clinics",
    metaTitle: "Clinic & Dental Website Design in India | Makvion",
    metaDescription:
      "Calm, trustworthy website design for clinics, dentists, and doctors across India. Clear treatment pages, Google Maps integration, and two-tap booking.",
    keywords: [
      "clinic website design India",
      "dental website design India",
      "doctor website development India",
      "healthcare website company India",
    ],
    kicker: "Healthcare & clinics · Pan-India",
    h1Lead: "Trustworthy clinic websites that turn local searches",
    h1Accent: "into booked visits.",
    intro:
      "Patients searching for a dentist, specialist, or clinic compare options on their phone in under a minute. We build calm, reassuring healthcare websites with clear treatment guides and effortless appointment requests.",
    buyerBehavior:
      "Patients look for doctor qualifications, plain-language treatment explanations, clinic timings, Google Maps directions, and a fast WhatsApp or call option—especially when they are anxious or in pain.",
    mustHaves: [
      { title: "Plain-language treatment pages", body: "Individual pages for key treatments that answer patient questions clearly and rank for local treatment searches." },
      { title: "Doctor profiles & clinic credentials", body: "Warm, credible doctor bios, qualifications, languages spoken, and visiting hours that build immediate trust." },
      { title: "Two-tap appointment & WhatsApp booking", body: "Frictionless appointment requests and pre-filled WhatsApp messages for quick slot confirmation." },
      { title: "Google Maps & local SEO alignment", body: "Consistent clinic address, hours, parking notes, and technical SEO aligned with your Google Business Profile." },
    ],
    featuredProject: {
      label: "Interactive industry showcase",
      name: "Sahyadri Smiles Dental",
      summary:
        "Complete interactive showcase for a family dental clinic featuring treatment pages, doctor profiles, clinic hours, and a two-tap appointment request flow.",
      caseStudyPath: "/work#dental",
      liveUrl: "/sahyadri-smiles",
      image: "/images/work/dental-home.webp",
      isExternal: false,
    },
    faqs: [
      {
        q: "Can patients book slots or message the reception desk on WhatsApp?",
        a: "Yes. We include both a structured appointment request form and a one-tap WhatsApp button so patients choose whichever is easier.",
      },
      {
        q: "Can you include regional language support alongside English?",
        a: "Yes. Key patient information, directions, and FAQs can be structured cleanly in English alongside Hindi, Marathi, or other Indian languages.",
      },
      {
        q: "Do you help connect the website with Google Business Profile?",
        a: "Yes. We align your site's address, hours, and service pages with your Google Business Profile so patients find accurate details on Search and Maps.",
      },
    ],
  },
  {
    slug: "restaurants-hospitality",
    name: "Restaurants & Hospitality",
    metaTitle: "Restaurant & Cafe Website Design in India | Makvion",
    metaDescription:
      "Fast mobile websites for restaurants, cafes, and cloud kitchens across India. Instant HTML menus, table reservations, Maps, and direct ordering links.",
    keywords: [
      "restaurant website design India",
      "cafe website development India",
      "hospitality web design India",
      "restaurant menu website India",
    ],
    kicker: "Restaurants & hospitality · Pan-India",
    h1Lead: "Fast restaurant websites where menus and bookings",
    h1Accent: "open in a blink.",
    intro:
      "Hungry guests on mobile will not wait for a 15 MB PDF menu to load. We build warm, appetite-first websites for Indian restaurants, cafés, bakeries, and hospitality venues that drive direct reservations and walk-ins.",
    buyerBehavior:
      "Diners check your menu, veg/non-veg options, timings, ambience photos, and Google Maps directions on their phones—then tap immediately to reserve a table, call, or order.",
    mustHaves: [
      { title: "Fast, searchable HTML menus", body: "Phone-friendly menus with clear categories and veg/non-veg tags—no pinching and zooming on heavy PDFs." },
      { title: "Table reservations & private dining enquiries", body: "Simple table booking and group/event enquiry flows that reach your team immediately." },
      { title: "Timings, directions & direct ordering links", body: "Open hours, parking details, Google Maps tap-to-navigate, and links to your own delivery listings." },
      { title: "Easy menu & festive specials updates", body: "Update dishes, seasonal specials, or timings without rebuilding the site." },
    ],
    featuredProject: {
      label: "Interactive industry showcase",
      name: "Kesar Kitchen",
      summary:
        "Complete interactive restaurant showcase featuring a fast mobile HTML menu, table reservation flow, private dining enquiries, and one-tap timings and directions.",
      caseStudyPath: "/work#restaurant",
      liveUrl: "/kesar-kitchen",
      image: "/images/work/restaurant-home.webp",
      isExternal: false,
    },
    faqs: [
      {
        q: "Why is an HTML menu better than uploading a PDF menu?",
        a: "An HTML menu loads instantly on mobile data, is easy to read without zooming, and lets Google index your dishes so diners searching for specific food nearby find you.",
      },
      {
        q: "Can you link our Zomato, Swiggy, or direct ordering pages?",
        a: "Yes. We can link cleanly to your aggregator listings alongside direct WhatsApp or phone ordering for takeaway and catering.",
      },
      {
        q: "Can we showcase multiple branches or private dining rooms?",
        a: "Yes. We structure location pages with individual timings, phone numbers, and Google Maps links for each outlet.",
      },
    ],
  },
];

export type GuideArticle = {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  kicker: string;
  readTime: string;
  updated: string;
  summary: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: FaqItem[];
};

export const guideArticles: GuideArticle[] = [
  {
    slug: "website-cost-india",
    title: "Website Design Cost in India: What Actually Drives Your Budget",
    shortTitle: "Website Design Cost in India",
    metaTitle: "Website Design Cost in India: Full Breakdown | Makvion",
    metaDescription:
      "Understand what determines website design cost in India—scope, custom UI, e-commerce, SEO, hosting, and hidden fees—before requesting quotes.",
    keywords: [
      "website design cost in India",
      "small business website budget India",
      "how much does a website cost in India",
      "e-commerce website cost factors India",
    ],
    kicker: "Buyer guide · Pan-India",
    readTime: "6 min read",
    updated: "December 2026",
    summary:
      "Quotes for a business website in India can vary wildly from one provider to another. Here is a clear, honest breakdown of the technical and scope factors that actually determine what a website costs—and how to avoid paying twice.",
    sections: [
      {
        heading: "Why one-size website pricing rarely tells the full story",
        paragraphs: [
          "Two businesses can both ask for a 'company website' and need completely different engineering. A five-page site for a local clinic with a WhatsApp button has a very different scope from a 40-page B2B manufacturing catalogue or a D2C store with variant switching, inventory management, and Razorpay checkout.",
          "When you see a rock-bottom flat package online, it almost always assumes a pre-built template with minimal customisation, stock copy, no technical SEO, and extra charges later for mobile fixes, forms, or speed.",
        ],
      },
      {
        heading: "The 6 main factors that decide website cost in India",
        paragraphs: [
          "When comparing quotes from Indian web design agencies or developers, check how each proposal handles these six variables:",
        ],
        bullets: [
          "Design approach: Custom UI designed around your buyers and approved before coding vs. a recycled theme with your logo dropped in.",
          "Number of unique page layouts: A homepage, service pages, product catalogues, case studies, and landing pages each require distinct structure and responsive testing.",
          "Functionality & integrations: Enquiry forms and WhatsApp links are straightforward; Razorpay UPI/COD checkout, variant photo switching, customer logins, or admin dashboards add real engineering time.",
          "Content & visual preparation: Whether your copy, product photography, and specification sheets are ready or need structuring and optimisation.",
          "Technical SEO & performance: Clean semantic HTML, Core Web Vitals speed, structured JSON-LD schema, XML sitemaps, and Search Console setup.",
          "Ongoing hosting & ownership: Whether you own your domain, code, and low-cost hosting outright or stay tied to recurring agency retainers and paid plugins.",
        ],
      },
      {
        heading: "Recurring costs to budget for every year",
        paragraphs: [
          "Even after a website launches, every business should plan for a few predictable annual essentials: your domain renewal (.com or .in), reliable hosting (many modern static and edge sites run cleanly on fast free or low-cost tiers), business email, and occasional content updates or security monitoring.",
          "Always confirm before signing that the domain and hosting accounts will be registered in your business name—not locked under a vendor's personal account.",
        ],
      },
      {
        heading: "How to get an accurate, apples-to-apples quote",
        paragraphs: [
          "Before asking agencies for numbers, write down four things: what your business sells, who your ideal customers are, the main action you want visitors to take (call, WhatsApp, quote form, or online checkout), and 2–3 reference websites whose clarity you admire.",
          "At Makvion, we never publish misleading one-size price tags—instead, we review your exact scope on a free call, show you a free homepage design concept first, and send a fixed, written, itemised quote with milestone-based UPI or bank payments.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why do website quotes in India differ so much between agencies?",
        a: "The gap usually comes down to custom design vs. templates, mobile performance, technical SEO setup, post-launch ownership, and agency overhead. Always compare itemised deliverables rather than just the final number.",
      },
      {
        q: "Are there hidden costs after a website goes live?",
        a: "There should not be. Apart from your own domain renewal and hosting plan (or optional monthly maintenance if you choose it), a transparent agency states every deliverable and milestone in writing upfront.",
      },
      {
        q: "How do I get a quote from Makvion?",
        a: "Send us a quick note on our Contact page or WhatsApp us on +91 74992 83045. We will understand your scope on a free call and share a clear, written, itemised quote.",
      },
    ],
  },
  {
    slug: "how-to-choose-web-design-company-india",
    title: "How to Choose a Web Design Company in India (Without Getting Burned)",
    shortTitle: "How to Choose a Web Design Company",
    metaTitle: "How to Choose a Web Design Company in India | Makvion",
    metaDescription:
      "A practical checklist for Indian business owners comparing web design companies: real live sites, mobile speed, code ownership, SEO, and payment terms.",
    keywords: [
      "how to choose a web design company in India",
      "best web development agency India checklist",
      "hire web designer India",
      "website agency red flags India",
    ],
    kicker: "Buyer guide · Pan-India",
    readTime: "5 min read",
    updated: "December 2026",
    summary:
      "Choosing the right web design partner matters more than choosing a tech stack. Use these seven practical checks to separate dependable Indian web agencies from risky template resellers.",
    sections: [
      {
        heading: "1. Open their live client websites on your phone",
        paragraphs: [
          "Screenshots in a PDF deck can hide slow load times and broken layouts. Ask for live URLs and open them on your own smartphone over mobile data. Check how fast they load, whether text is easy to read, and whether the call or WhatsApp button works smoothly.",
        ],
      },
      {
        heading: "2. Confirm you approve the design before coding starts",
        paragraphs: [
          "A disciplined agency designs your key screens first and revises them with you until the layout, messaging, and visual hierarchy feel right. Starting development without design sign-off almost always leads to costly rework.",
        ],
      },
      {
        heading: "3. Insist on 100% ownership of domain, code, and hosting",
        paragraphs: [
          "One of the most common problems Indian small businesses face is discovering a year later that their previous developer registered the domain in their own account and refuses to hand over access. Make sure your written agreement states that the domain, source code, and accounts belong to you.",
        ],
      },
      {
        heading: "4. Ask how they handle technical SEO—not just visuals",
        paragraphs: [
          "A sharp-looking website that Google cannot crawl or understand will sit at zero traffic. Ask every agency you speak with:",
        ],
        bullets: [
          "Will every page have a unique title, meta description, canonical URL, and clear H1?",
          "Will you generate a clean XML sitemap and submit it in Google Search Console?",
          "Will you add valid JSON-LD structured data for our business and services?",
          "How fast will the site score on mobile Core Web Vitals?",
        ],
      },
      {
        heading: "5. Look for milestone-based payments and clear communication",
        paragraphs: [
          "Avoid paying 100% upfront. Milestone payments—part to begin, and the rest as design, build previews, and launch are approved—protect both sides and keep timelines honest.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does my web design company need to be in the same city as my office?",
        a: "No. Clear written proposals, WhatsApp updates, video calls, and live preview links make working with a strong team anywhere in India faster and smoother than meeting a weak local vendor in person.",
      },
      {
        q: "What is the biggest red flag when hiring a web agency in India?",
        a: "Refusing to give you domain and code ownership, promising '#1 on Google in 7 days', or asking for full payment before showing any design direction.",
      },
    ],
  },
  {
    slug: "small-business-website-checklist-india",
    title: "Small Business Website Checklist for India: 12 Essentials Before Launch",
    shortTitle: "Small Business Website Checklist",
    metaTitle: "Small Business Website Checklist for India | Makvion",
    metaDescription:
      "The 12-point launch checklist every Indian small business website needs: mobile speed, WhatsApp CTAs, technical SEO, Search Console, and legal pages.",
    keywords: [
      "small business website checklist India",
      "website launch checklist India",
      "business website essentials India",
      "Indian website requirements",
    ],
    kicker: "Launch checklist · Pan-India",
    readTime: "5 min read",
    updated: "December 2026",
    summary:
      "Launching a website is more than putting a logo on a domain. Run through these 12 practical checks before announcing your new site to customers and Google.",
    sections: [
      {
        heading: "Conversion & buyer clarity",
        paragraphs: [
          "Visitors decide in five seconds whether they are in the right place. Before launch, confirm your site passes these buyer checks:",
        ],
        bullets: [
          "Clear above-the-fold headline stating what you sell, who it is for, and where you serve.",
          "One-tap WhatsApp, phone number, and enquiry form tested end-to-end so submissions actually land in your inbox.",
          "Real photos of your products, workshop, clinic, or team instead of generic foreign stock images.",
          "Specific service or product pages instead of cramming everything into one vague paragraph.",
        ],
      },
      {
        heading: "Mobile speed & technical health",
        paragraphs: [
          "Most Indian customers will open your link on a mid-range Android phone over 4G. Verify every page on a real phone before launch:",
        ],
        bullets: [
          "HTTPS / SSL certificate active with clean redirect from http and www to your canonical domain.",
          "Zero horizontal scrolling, readable font sizes, and comfortable tap targets on mobile.",
          "Compressed WebP/AVIF images so the homepage opens quickly without lag.",
          "Working custom 404 page and zero broken links or missing images.",
        ],
      },
      {
        heading: "Search, analytics & trust essentials",
        paragraphs: [
          "Finally, make sure Google and Indian buyers can verify and trust your business:",
        ],
        bullets: [
          "Unique page titles, meta descriptions, single H1 per page, and valid JSON-LD business schema.",
          "Clean robots.txt and sitemap.xml submitted directly in Google Search Console.",
          "Analytics installed (with your own IP filtered out so internal checks don't skew visitor data).",
          "Accurate registered address, contact hours, Privacy Policy, and Terms of Service pages.",
        ],
      },
    ],
    faqs: [
      {
        q: "How soon after launch will my new website appear on Google?",
        a: "Submitting your sitemap and requesting indexing in Google Search Console usually gets core pages discovered within days, while competitive non-brand keywords build steadily over weeks and months.",
      },
      {
        q: "Do I need a Privacy Policy and Terms page on a small business website in India?",
        a: "Yes. If you collect enquiries via a form, run analytics, or accept payments, clear Privacy Policy, Terms, and Refund/Cancellation pages build buyer trust and align with Indian DPDP norms.",
      },
    ],
  },
  {
    slug: "seo-ready-website-india",
    title: "How to Build an SEO-Ready & AI-Search-Ready Website in India",
    shortTitle: "How to Build an SEO-Ready Website",
    metaTitle: "How to Build an SEO-Ready Website in India | Makvion",
    metaDescription:
      "Practical guide to technical SEO and GEO for Indian business websites: search-intent pages, clean sitemaps, valid schema, Core Web Vitals, and llms.txt.",
    keywords: [
      "SEO-ready website India",
      "technical SEO checklist India",
      "GEO generative engine optimization India",
      "rank business website on Google India",
    ],
    kicker: "SEO & GEO guide · Pan-India",
    readTime: "6 min read",
    updated: "December 2026",
    summary:
      "Modern Indian buyers discover businesses through both Google Search and AI assistants. Here is how to structure your website so search engines and AI systems understand exactly what you sell and who you serve.",
    sections: [
      {
        heading: "1. Match one clear search intent per page",
        paragraphs: [
          "One of the biggest reasons Indian business websites get zero organic clicks is trying to rank a single homepage for ten different services and industries. Instead, give every core service and key industry its own dedicated, well-written page with a search-intent H1 and unique title.",
        ],
      },
      {
        heading: "2. Keep your sitemap and index completely clean",
        paragraphs: [
          "Every URL in sitemap.xml should be a genuine, helpful page you want customers to find. Never pollute your domain's index with thin filler pages, duplicate URLs, or demo pages carrying unrelated business schemas—keep non-public or demo routes cleanly noindexed.",
        ],
      },
      {
        heading: "3. Ship honest, valid structured data (JSON-LD)",
        paragraphs: [
          "Use Organization, ProfessionalService, Service, FAQPage, Article, and BreadcrumbList schema that matches the visible text on each page. Never add fake AggregateRating stars or fabricated reviews—Google explicitly penalises misleading structured data.",
        ],
      },
      {
        heading: "4. Prepare for AI search (GEO) with clear facts & llms.txt",
        paragraphs: [
          "Generative search engines and AI assistants favour sites that state concrete facts clearly: what you build, real client projects with live URLs, transparent process steps, answers to buyer FAQs, and machine-readable summaries in /llms.txt and /llms-full.txt.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between SEO and GEO?",
        a: "SEO helps your pages rank in traditional search engines like Google, while GEO (Generative Engine Optimization) structures your factual content, schema, and llms.txt so AI search tools accurately cite and recommend your business.",
      },
      {
        q: "Does Makvion include technical SEO when building a website?",
        a: "Yes. Clean URLs, metadata, canonicals, XML sitemap, robots.txt, JSON-LD structured data, fast Core Web Vitals, and Search Console readiness are built into every Makvion website.",
      },
    ],
  },
];

export type FaqCategory = {
  id: string;
  title: string;
  intro: string;
  items: FaqItem[];
};

export const faqCategories: FaqCategory[] = [
  {
    id: "services-scope",
    title: "Services & scope",
    intro: "What Makvion builds and how we tailor websites for Indian businesses.",
    items: [
      {
        q: "What types of websites, apps, and digital services does Makvion offer?",
        a: "We handle custom business websites, WordPress & WooCommerce, Shopify, Dukaan, Wix & Webflow stores, custom D2C e-commerce, web & Android apps, website redesigns, complete SEO & GEO, Google Business Profile, Instagram/Facebook/WhatsApp automation, social media management, and IndiaMART/marketplace digital operations.",
      },
      {
        q: "Do you build on WordPress, Shopify, and Dukaan as well as custom code?",
        a: "Yes. We work across WordPress/WooCommerce, Shopify, Dukaan, Wix, Webflow, and Squarespace when a hosted or CMS platform fits your workflow—and custom Next.js/React when you want maximum speed, bespoke features, or zero recurring platform fees.",
      },
      {
        q: "Can you redesign our existing website without losing Google rankings?",
        a: "Yes. We audit your current URLs, map 301 redirects for any changed paths, improve mobile Core Web Vitals, and upgrade your metadata, sitemap, and structured data so your search equity stays protected.",
      },
      {
        q: "Can we see real live websites Makvion has built?",
        a: "Yes. You can inspect our live client projects—Indian Vibratory System (indianvibratorysystem.com) and Craftora (gowithcraftora.com)—along with detailed case studies and interactive industry showcases on our Work page.",
      },
    ],
  },
  {
    id: "process-timelines",
    title: "Process, quotes & timelines",
    intro: "How we quote, design, build, and handle milestone payments.",
    items: [
      {
        q: "Why don't you list fixed prices on the website?",
        a: "A five-page clinic website, a B2B manufacturing catalogue, and a custom D2C storefront have very different scopes. Instead of a misleading one-size price tag, we understand your requirements on a free call and send a fixed, written, itemised quote so you only pay for what you need.",
      },
      {
        q: "How does the free homepage design concept work?",
        a: "After our discovery call, we design a homepage concept tailored to your business so you can see the direction and quality before paying anything. Full development starts only once you approve the design.",
      },
      {
        q: "How long does a typical project take?",
        a: "Landing pages typically take about 1 week, custom business websites 2–3 weeks from approved design, e-commerce stores 3–6 weeks, and custom web apps or Android apps 5–10 weeks depending on scope.",
      },
      {
        q: "How do payments work?",
        a: "Payments are milestone-based: a portion to start, and the rest in stages as design, build previews, and launch milestones are delivered and approved. Indian clients pay via UPI or bank transfer (NEFT/IMPS/RTGS); card links via Dodo Payments are available when needed.",
      },
    ],
  },
  {
    id: "seo-geo-performance",
    title: "SEO, GEO & performance",
    intro: "How we build sites that load fast and get discovered on Google and AI search.",
    items: [
      {
        q: "Is SEO included when Makvion builds a website?",
        a: "Yes. Every site includes clean semantic HTML, unique page titles and meta descriptions, canonical URLs, XML sitemap, robots.txt, valid JSON-LD structured data, optimised WebP/AVIF images, and Google Search Console readiness.",
      },
      {
        q: "Do you also optimise websites for AI search engines (GEO)?",
        a: "Yes. We structure factual service, product, and FAQ content clearly, implement honest JSON-LD schema (with zero fake ratings), and can include llms.txt summaries so AI assistants accurately understand your business.",
      },
      {
        q: "Will my website be fast on Indian 4G and budget Android phones?",
        a: "Yes. Mobile-first performance is built in from day one using optimised assets, lean code, and fast edge hosting on Vercel or Cloudflare.",
      },
    ],
  },
  {
    id: "working-across-india",
    title: "Working with Makvion across India",
    intro: "Remote collaboration, ownership, and post-launch support.",
    items: [
      {
        q: "Do you work with clients across India or only in Pune?",
        a: "We work with businesses across all of India—including Mumbai, Delhi NCR, Bengaluru, Hyderabad, Pune, Chennai, Ahmedabad, Surat, Jaipur, and Tier-2/Tier-3 cities. Our registered office is in Pune, Maharashtra.",
      },
      {
        q: "Do I own my website, domain, and source code after launch?",
        a: "Yes. Once the project is paid for, 100% of the source code, design assets, content, domain, and hosting accounts belong to you. There is zero vendor lock-in.",
      },
      {
        q: "Do you offer ongoing maintenance and monitoring after launch?",
        a: "Yes. Every launch includes a post-launch support window, and we offer optional ongoing maintenance covering uptime, SSL, and domain monitoring (via Websites With Punch), backups, and updates.",
      },
      {
        q: "What are your working hours and how can we contact you?",
        a: "We are available Monday to Saturday, 10:00 AM – 7:00 PM IST. Reach us via our Contact page, email contact@makvion.com, or call/WhatsApp +91 74992 83045.",
      },
    ],
  },
  {
    id: "automation-gbp-ops",
    title: "Platforms, automation & digital ops",
    intro: "Answers on Google Business Profile, Instagram/WhatsApp automation, and non-coding digital services.",
    items: [
      {
        q: "Can Makvion set up Instagram Comment-to-DM and WhatsApp automation?",
        a: "Yes. We build official Meta-compliant Instagram Comment-to-DM and Story-reply automations, Facebook Messenger flows, and WhatsApp Business / API auto-replies that send links, catalogues, or capture leads directly into Google Sheets.",
      },
      {
        q: "Do you offer Google Business Profile (Google Maps) setup and Local SEO?",
        a: "Yes. We handle full profile setup, category and service optimisation, photo and Q&A updates, real-customer review link workflows, and consistent local citations across Indian directories.",
      },
      {
        q: "Can we hire Makvion for non-coding work like IndiaMART, Amazon/Flipkart catalogs, or business email?",
        a: "Yes. Our digital operations team handles IndiaMART and Justdial optimisation, Amazon India / Flipkart / Meesho catalog uploads, Google Workspace / Zoho / Titan business email with DNS records, and social media handle management—even as standalone services.",
      },
    ],
  },
];
