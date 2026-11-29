"use client";
import { useEffect, useRef, useState } from "react";

type Stage = "idle" | "loading" | "done" | "approved" | "rejected";
const TASKS = [
  { t: 'Change Kelp hero line to "clean skin, slower mornings"', o: "Ruth", p: "High", d: "Today" },
  { t: "Give mobile product photos more room on the homepage", o: "Tomi", p: "High", d: "Wed" },
  { t: "Send ingredients page to Kelp legal", o: "Kemi", p: "Due Thu", d: "Thu 12:00" },
  { t: "Confirm Friday 10:00 launch time with Nadia", o: "You", p: "Reply", d: "Today" },
];

export default function SolutionDemo() {
  const [s, setS] = useState<Stage>("idle");
  const t = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(t.current), []);
  const run = () => { setS("loading"); t.current = window.setTimeout(() => setS("done"), 1400); };
  const reset = () => { window.clearTimeout(t.current); setS("idle"); };

  return (
    <div data-reveal="" className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_30px_70px_-40px_rgba(20,39,29,.35)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6eae1] px-5 py-3.5 text-[13px] text-muted">
        <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-meadow" aria-hidden />Live demonstration · sample data, no real AI call</span>
        <button type="button" onClick={reset} className="min-h-9 rounded-full border border-[#d5dccd] px-3 text-[13px] font-medium">Reset</button>
      </div>
      <div className="flex flex-wrap">
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4 border-[#e6eae1] bg-[#fbfcf9] p-7 md:border-r">
          <span className="text-xs font-semibold uppercase tracking-[.06em] text-[#5b6a60]">1 · Client feedback</span>
          <div className="flex flex-col gap-2.5 rounded-[14px] border border-[#e6eae1] bg-white p-[18px]">
            <div className="flex justify-between gap-2.5 text-[13px] text-[#5b6a60]"><span><b className="font-semibold text-forest">Nadia · Kelp Skincare</b> via email</span><span>09:14</span></div>
            <p className="m-0 text-[15px] leading-relaxed">Love v3! Two things before we launch Friday: can the hero line say &ldquo;clean skin, slower mornings&rdquo; instead, and the product photos on mobile feel cramped. Also legal needs the ingredients page by Thursday. Can someone confirm the launch time?</p>
          </div>
          <button type="button" className="btn self-start" disabled={s !== "idle"} onClick={run}>
            {s === "idle" ? "Run Veylo on this message" : s === "loading" ? "Working…" : "Proposals ready"}
          </button>
        </div>
        <div className="flex min-h-[420px] min-w-0 flex-[1.4_1_520px] flex-col gap-4 p-7" aria-live="polite">
          {s === "idle" && (
            <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-[14px] border border-dashed border-[#d5dccd] p-10 text-center text-muted">
              <span className="serif text-[30px] text-forest">Nothing organised yet</span>
              <span className="text-[15px]">Run Veylo on the message to see the tasks it proposes.</span>
            </div>
          )}
          {s === "loading" && (
            <div role="status" className="flex flex-1 flex-col gap-3">
              <span className="flex items-center gap-2.5 text-[15px]"><span className="spinner" />Reading the message and matching it to Kelp Skincare…</span>
              {[0, 1, 2].map((i) => <div key={i} className="h-16 animate-pulse rounded-xl bg-[#f1f4ec]" />)}
            </div>
          )}
          {s === "done" && (
            <div className="fade-up flex flex-col gap-3.5">
              <span className="text-xs font-semibold uppercase tracking-[.06em] text-[#5b6a60]">2 · Proposed actions for Kelp Skincare</span>
              {TASKS.map((k) => (
                <div key={k.t} className="flex flex-wrap items-center justify-between gap-x-3.5 gap-y-2 rounded-xl border border-[#e6eae1] px-4 py-3.5">
                  <span className="flex-[1_1_260px] text-[15px] leading-snug">{k.t}</span>
                  <span className="flex items-center gap-2 text-xs">
                    <span className="pill bg-[#eef4e2]">{k.o}</span>
                    <span className={`pill ${k.p === "High" ? "bg-[#fbe9df] text-[#9a3412]" : "bg-[#f1f4ec]"}`}>{k.p}</span>
                    <span className="text-[#5b6a60]">{k.d}</span>
                  </span>
                </div>
              ))}
              <div className="flex flex-col gap-1.5 rounded-xl bg-[#f1f5ea] p-4">
                <span className="text-xs font-semibold uppercase tracking-[.06em] text-[#5b6a60]">3 · Draft reply to Nadia</span>
                <span className="text-[15px] leading-relaxed">Thanks Nadia. Ruth is updating the hero line today and Tomi is giving the mobile product photos more room. The ingredients page will be with legal by Thursday noon, and launch is set for Friday 10:00.</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button type="button" className="btn !min-h-12" onClick={() => setS("approved")}>Approve all</button>
                <button type="button" className="btn-ghost !min-h-12" onClick={() => setS("rejected")}>Reject</button>
              </div>
            </div>
          )}
          {s === "approved" && (
            <div role="status" className="fade-up flex flex-1 flex-col justify-center gap-2.5 rounded-[14px] bg-[#eef4e2] p-8">
              <span className="serif text-[34px]">Done. Four tasks assigned.</span>
              <span className="text-[15px] leading-relaxed text-[#2c3b31]">Ruth, Tomi and Kemi each have their task with a due date, and the reply to Nadia is queued for you to send. In the real product these would land in your project tools.</span>
            </div>
          )}
          {s === "rejected" && (
            <div role="status" className="fade-up flex flex-1 flex-col justify-center gap-2.5 rounded-[14px] bg-[#f6f1e7] p-8">
              <span className="serif text-[34px]">Rejected. Nothing changed.</span>
              <span className="text-[15px] leading-relaxed text-[#2c3b31]">Veylo only acts after you approve. You can edit any proposal, or handle it yourself.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
