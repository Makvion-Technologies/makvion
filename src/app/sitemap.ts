import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/business-websites", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/wordpress-websites", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/shopify-ecommerce", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/ecommerce-websites", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/web-applications", priority: 0.85, changeFrequency: "monthly" },
  { path: "/services/website-redesign", priority: 0.85, changeFrequency: "monthly" },
  { path: "/services/seo-services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/geo-ai-search", priority: 0.85, changeFrequency: "monthly" },
  { path: "/services/google-business-profile", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/social-whatsapp-automation", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/social-media-management", priority: 0.85, changeFrequency: "monthly" },
  { path: "/services/digital-operations", priority: 0.85, changeFrequency: "monthly" },
  { path: "/work", priority: 0.9, changeFrequency: "monthly" },
  { path: "/work/indian-vibratory-system", priority: 0.85, changeFrequency: "monthly" },
  { path: "/work/craftora", priority: 0.85, changeFrequency: "monthly" },
  { path: "/industries", priority: 0.85, changeFrequency: "monthly" },
  { path: "/industries/manufacturing", priority: 0.85, changeFrequency: "monthly" },
  { path: "/industries/d2c-ecommerce", priority: 0.85, changeFrequency: "monthly" },
  { path: "/industries/healthcare-clinics", priority: 0.8, changeFrequency: "monthly" },
  { path: "/industries/restaurants-hospitality", priority: 0.8, changeFrequency: "monthly" },
  { path: "/guides", priority: 0.85, changeFrequency: "monthly" },
  { path: "/guides/website-cost-india", priority: 0.85, changeFrequency: "monthly" },
  { path: "/guides/how-to-choose-web-design-company-india", priority: 0.8, changeFrequency: "monthly" },
  { path: "/guides/small-business-website-checklist-india", priority: 0.8, changeFrequency: "monthly" },
  { path: "/guides/seo-ready-website-india", priority: 0.8, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.9, changeFrequency: "monthly" },
  { path: "/process", priority: 0.75, changeFrequency: "monthly" },
  { path: "/about", priority: 0.75, changeFrequency: "monthly" },
  { path: "/products", priority: 0.65, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  { path: "/refund-policy", priority: 0.3, changeFrequency: "yearly" },
];

const lastModified = new Date("2026-12-28");

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
    alternates: { languages: { "en-IN": `${site.url}${r.path}`, "x-default": `${site.url}${r.path}` } },
  }));
}
