import Link from "next/link";
import { MenuBoard } from "@/components/kesar-kitchen/MenuBoard";
import { PageHero } from "@/components/kesar-kitchen/PageHero";
import { href } from "@/lib/kesar-kitchen/content";
import { pageMeta } from "@/lib/kesar-kitchen/meta";

export const metadata = pageMeta(
  "Menu",
  "The full Kesar Kitchen menu: small plates, charcoal tandoor, slow-cooked curries, biryani, desserts and drinks. Veg and non-veg, with prices in rupees.",
  "/menu",
);

export default function MenuPage() {
  return (
    <>
      <PageHero image="spices" crumb="Menu" label="Lunch & dinner · Updated November 2026" title={<>The <em>menu</em></>} lead="Everything is cooked to order. Tell us about allergies and we'll adapt the dish. Jain options on request." />
      <MenuBoard />
      <div className="wrap mfoot">
        <p>All prices in ₹ and exclusive of GST. A service charge is never added to your bill. Please tell us about any allergies.</p>
        <div className="btn-row" style={{ justifyContent: "center", marginTop: "1.75rem" }}>
          <Link className="btn" href={href("/reserve")}>Reserve a table</Link>
          <Link className="btn ghost" href={href("/order")}>Order online</Link>
        </div>
      </div>
    </>
  );
}
