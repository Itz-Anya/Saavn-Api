import { useEffect, useState } from "react";

export function CopyButton({ text, label, className = "" }: { text: () => string; label: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <button type="button" aria-live="polite" onClick={() => navigator.clipboard.writeText(text()).then(() => setCopied(true), () => setCopied(false))} className={`copy ${copied ? "copied" : ""} ${className}`}>
      {copied ? (
        <>
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m4 12 5 5L20 6" /></svg>
          Copied
        </>
      ) : label}
    </button>
  );
}
