"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SEL = ".reveal:not(.is-in), .stagger:not(.is-in), .draw-line:not(.is-in)";

export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const show = (el: Element) => el.classList.add("is-in");
    const targets = Array.from(document.querySelectorAll<HTMLElement>(SEL));
    if (!targets.length) return;
    if (!("IntersectionObserver" in window)) {
      targets.forEach(show);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px 10% 0px", threshold: 0 },
    );
    const raf = window.requestAnimationFrame(() => {
      for (const el of targets) io.observe(el);
    });
    const t = window.setTimeout(() => targets.forEach(show), 2500);
    return () => {
      window.cancelAnimationFrame(raf);
      io.disconnect();
      window.clearTimeout(t);
    };
  }, [pathname]);
  return null;
}
