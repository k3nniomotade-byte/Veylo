"use client";
import { useState } from "react";

const RAW = [
  ["Email", "Can we swap the hero line before Friday?", "Kelp · copy"],
  ["Slack", "Who has the Ostra proofs? Printer is asking", "Ostra · approval"],
  ["WhatsApp", "Photos look cramped on my phone", "Kelp · design"],
  ["Call notes", "Legal needs ingredients by Thursday", "Kelp · deadline"],
  ["Email", "Any update on the bike campaign?", "Marlow · update"],
  ["Figma", "3 unresolved comments on page 4", "Tidewell · review"],
];
const SCATTER = [[4, 6, -6], [50, 3, 4], [26, 33, -3], [56, 44, 6], [3, 62, 3], [38, 70, -5]];

export default function ProblemChips() {
  const [done, setDone] = useState(false);
  return (
    <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-3.5" data-reveal="">
      <div className="relative h-[480px] overflow-clip rounded-[22px] border border-line bg-mist sm:h-[460px]" aria-live="polite">
        {RAW.map(([src, text, tag], i) => {
          const [x, y, r] = SCATTER[i];
          const style: React.CSSProperties = done
            ? { left: "4%", right: "4%", top: `${4 + i * 15.6}%`, transform: "none" }
            : { left: `${x}%`, top: `${y}%`, width: "min(46%, 260px)", transform: `rotate(${r}deg)` };
          return (
            <div key={i} style={style}
              className={`absolute flex border border-line bg-white transition-all duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none ${done ? "items-center gap-3.5 rounded-xl px-4 py-2.5" : "flex-col gap-1.5 rounded-[14px] px-4 py-3.5 shadow-[0_12px_30px_-18px_rgba(20,39,29,.4)]"}`}>
              <span className="text-[11px] font-semibold uppercase tracking-[.06em] text-[#5b6a60]">{src}</span>
              <span className="text-sm leading-snug">{text}</span>
              {done && <span className="pill ml-auto hidden flex-none bg-[#eef4e2] sm:inline-flex">{tag}</span>}
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm text-muted">{done ? "Each message now has a project and a type." : "A normal Tuesday, before Veylo."}</span>
        <button type="button" className="btn !min-h-[46px]" onClick={() => setDone(!done)}>{done ? "Scatter it again" : "Let Veylo organise it"}</button>
      </div>
    </div>
  );
}
