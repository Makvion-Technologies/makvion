import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { GuidedChatWidget } from "@/components/GuidedChatWidget";
import { RevealObserver } from "@/components/RevealObserver";
import { MobileQuotePill } from "@/components/home/MobileQuotePill";
import { MakvionChrome } from "@/components/MakvionChrome";
import { site } from "@/lib/site";
import { siteJsonLd } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Website Design & Web Development Company in India | Makvion",
    template: "%s | Makvion",
  },
  description: site.description,
  applicationName: site.shortName,
  authors: [{ name: "Makvion Technologies" }],
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    siteName: site.shortName,
    url: site.url,
    title: "Website Design & Web Development Company in India | Makvion",
    description: site.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Design & Web Development Company in India | Makvion",
    description: site.description,
  },
};

export const viewport: Viewport = { themeColor: "#ffffff" };


export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" suppressHydrationWarning className={`${jakarta.variable}`}>
      <body className="min-h-screen font-sans">
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow">
          Skip to content
        </a>
        <MakvionChrome><Header /></MakvionChrome>
        <main id="main">{children}</main>
        <MakvionChrome>
          <Footer />
          <WhatsAppFloat />
          <GuidedChatWidget />
          <MobileQuotePill />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd).replace(/</g, "\\u003c") }} />
        </MakvionChrome>
        <RevealObserver />
        <Analytics />
        <Script id="ms-clarity" strategy="lazyOnload">
          {`if(location.hostname==="makvion.com"||location.hostname==="www.makvion.com"){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zt6aqpj4hr");}`}
        </Script>
      </body>
    </html>
  );
}
