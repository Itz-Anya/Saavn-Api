import { useState } from "react";

export function Select({ label, value, options, onChange }: { label: string; value: string; options: string[][]; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative text-xs text-slate-300" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      {label}
      <button type="button" aria-expanded={open} onClick={(e) => { e.currentTarget.focus(); setOpen(!open); }} className="mt-1 flex w-full items-center justify-between rounded-xl border border-white/10 bg-slate-800 px-3 py-2.5 text-left text-sm text-white">
        {options.find(([v]) => v === value)?.[1]}
        <span className={`text-emerald-400 transition ${open ? "rotate-180" : ""}`}>▾</span>
      </button>
      {open && (
        <ul className="absolute inset-x-0 z-30 mt-2 max-h-60 overflow-auto rounded-2xl border border-white/10 bg-slate-800 p-1.5 shadow-2xl">
          {options.map(([v, text]) => (
            <li key={v}>
              <button type="button" onClick={() => { onChange(v); setOpen(false); }} className={`flex w-full justify-between rounded-xl px-3 py-2.5 text-left text-sm ${v === value ? "bg-emerald-400 font-bold text-slate-900" : "text-white hover:bg-white/10"}`}>
                {text}{v === value && <span>✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
