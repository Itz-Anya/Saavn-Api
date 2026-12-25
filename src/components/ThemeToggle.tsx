import { useState, type MouseEvent } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next = !dark;
    const apply = () => {
      root.classList.toggle("dark", next);
      try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
      setDark(next);
    };
    const doc = document as Document & { startViewTransition?: (update: () => void) => unknown };
    if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    const r = e.currentTarget.getBoundingClientRect();
    root.style.setProperty("--tx", `${r.left + r.width / 2}px`);
    root.style.setProperty("--ty", `${r.top + r.height / 2}px`);
    doc.startViewTransition(apply);
  };

  return (
    <button type="button" onClick={toggle} role="switch" aria-checked={dark} aria-label="Dark mode" className={`theme-switch ${dark ? "on" : ""}`}>
      <span>{dark ? "🌙" : "☀️"}</span>
    </button>
  );
}
