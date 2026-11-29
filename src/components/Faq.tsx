"use client";
import { useState } from "react";

export default function Faq({ items, initial = 0 }: { items: [string, string][]; initial?: number }) {
  const [open, setOpen] = useState(initial);
  return (
    <div data-reveal="" className="border-t border-line">
      {items.map(([q, a], i) => (
        <div key={q} className="border-b border-line">
          <h3 className="m-0">
            <button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}
              className="flex min-h-[72px] w-full items-center justify-between gap-4 py-5 text-left text-[19px] font-medium">
              {q}<span aria-hidden className={`text-2xl text-meadow transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}>+</span>
            </button>
          </h3>
          {open === i && <p id={`faq-${i}`} className="fade-up m-0 pb-6 pr-12 text-base leading-relaxed text-ink-2">{a}</p>}
        </div>
      ))}
    </div>
  );
}
