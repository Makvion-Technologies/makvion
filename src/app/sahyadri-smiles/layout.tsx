import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./styles.css";
import { SiteHeader } from "@/components/sahyadri-smiles/SiteHeader";
import { SiteFooter } from "@/components/sahyadri-smiles/SiteFooter";
import { MobileBar } from "@/components/sahyadri-smiles/MobileBar";
import { RevealInit } from "@/components/sahyadri-smiles/RevealInit";
import { href } from "@/lib/sahyadri-smiles/content";
import { SITE_NAME } from "@/lib/sahyadri-smiles/meta";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-ss-display", display: "swap", weight: ["500", "600", "700"] });
const sans = Figtree({ subsets: ["latin"], variable: "--font-ss-sans", display: "swap", weight: ["400", "500", "600", "700"] });

const description = "Gentle family dental clinic on Baner Road, Pune. Check-ups, fillings, root canals, braces, implants, whitening and kids' dentistry. Evening slots till 8:30 pm. Book online in two taps.";

export const metadata: Metadata = {
  title: { default: `${SITE_NAME} | Gentle family dentistry in Baner, Pune`, template: "%s | Sahyadri Smiles, Baner" },
  description,
  robots: { index: false, follow: false },
  applicationName: "Sahyadri Smiles",
  authors: [{ name: SITE_NAME }],
  alternates: { canonical: href() },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN", url: href(), title: `${SITE_NAME} | Baner, Pune`, description },
  twitter: { card: "summary_large_image", title: `${SITE_NAME} | Baner, Pune`, description },
};

export const viewport: Viewport = { themeColor: "#f6f8fc" };

export default function SahyadriSmilesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`ss ${display.variable} ${sans.variable}`}>
      <SiteHeader />
      <div id="ss-content">{children}</div>
      <SiteFooter />
      <MobileBar />
      <RevealInit />
    </div>
  );
}
