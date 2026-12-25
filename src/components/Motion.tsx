import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";

const REVEAL = ".page :is(h1, h2, h3, header + div > p, section > p, .grid > :not(aside, main), section > div:not(.grid), main > div, details, footer, pre)";
const SPOTLIGHT = ".rounded-2xl.bg-card";

export function Motion({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver((entries) => {
      let order = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        e.target.animate(
          [{ opacity: 0, translate: "0 18px" }, { opacity: 1, translate: "0 0" }],
          { duration: 550, delay: Math.min(order++ * 60, 300), easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" },
        );
      }
    });
    const scan = () =>
      document.querySelectorAll(REVEAL).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>(SPOTLIGHT);
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);

  const petals = pathname === "/docs" || pathname === "/playground" ? 6 : 16;

  return (
    <>
      <div className="progress" aria-hidden />
      <div className="petals" aria-hidden>
        {Array.from({ length: petals }, (_, i) => (
          <i key={i} style={{ left: `${(i * 61) % 100}%`, scale: `${0.6 + (i % 4) * 0.18}`, animationDuration: `${11 + (i % 5) * 2.5}s`, animationDelay: `${-i * 2.3}s` }} />
        ))}
      </div>
      <div key={pathname} className="page">{children}</div>
    </>
  );
}
