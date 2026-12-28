import type { Metadata } from "next";
import { pageMeta, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { FinalCta } from "@/components/home/Sections";
import { PageHeroV6, ProductPanels } from "@/components/v6";

export const metadata: Metadata = pageMeta({
  path: "/products",
  title: "Software Products Built by Makvion Technologies",
  description:
    "Explore software products engineered in-house by Makvion Technologies LLP, including Websites With Punch (uptime & SSL monitoring) and Lost Seahorse.",
  keywords: ["Makvion Technologies products", "Websites With Punch", "Lost Seahorse", "Indian SaaS products"],
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Products", path: "/products" }])} />
      <PageHeroV6 eyebrow="Products" title={<>We build and run <span className="text-brand-600">our own software, too.</span></>}
        intro="Everything we learn operating our own products goes into the software we build for you." />
      <ProductPanels />
      <FinalCta tone="dark" title="Have a product idea? Let's build it properly." body="From scoping to launch, with the same care we give our own products." />
    </>
  );
}
