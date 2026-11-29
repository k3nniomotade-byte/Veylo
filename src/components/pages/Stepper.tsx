"use client";
import { useState } from "react";

const S = [
  { t: "Connect your workspace.", h: "Connect only what you choose.", p: "Point Veylo at the places client work already lives. You decide which tools, projects and channels it can read, and you can change that at any time.", points: ["Pick tools one by one", "Choose projects, not whole accounts", "Remove access whenever you like"], head: "Sources for Halden & Pine" },
  { t: "Let Veylo organise the work.", h: "Noise in, structure out.", p: "Messages, comments and notes are matched to the right project and turned into requests, questions and deadlines. Duplicates are merged. What is blocked rises to the top.", points: ["Every item linked to a project", "Requests become proposed tasks", "Blocked work flagged early"], head: "Sorted this morning" },
  { t: "Review and approve the next actions.", h: "You make the call.", p: "Proposals wait in one short queue. Approve, edit or reject each one. Only approved actions reach your team, your tools or your clients.", points: ["One queue, not ten inboxes", "Edit before you approve", "Nothing sent without you"], head: "Waiting for your approval" },
];
const NOTES: Record<string, string> = { Slack: "Client and team channels", Gmail: "Client email threads", "Google Drive": "Files waiting for sign-off", Notion: "Project boards and tasks", Figma: "Comments on design files" };
const FEED = [["Email · Nadia", "Can the hero line change before Friday?", "Kelp · request"], ["Slack · Jon", "Printer needs proof sign-off by Wednesday", "Ostra · deadline"], ["Figma · 3 comments", "Chart order on pages 4 and 5", "Tidewell · request"], ["Email · Sam", "Any news on the hero routes?", "Marlow · question"], ["Slack · Ruth", "Waiting on Kelp legal for ingredients", "Kelp · blocked"]];
const Q = [["q1", "Assign Kelp hero line change to Ruth", "From Nadia's email · due today"], ["q2", "Remind Ostra about proof sign-off", "Waiting 2 days · printer slot Wednesday"], ["q3", "Send Marlow weekly update", "Drafted from this week's activity"]];

export default function Stepper() {
  const [step, setStep] = useState(0);
  const [src, setSrc] = useState<Record<string, boolean>>({ Slack: true, Gmail: true, "Google Drive": false, Notion: true, Figma: false });
  const [res, setRes] = useState<Record<string, "yes" | "no">>({});
  const cur = S[step];
  const n = Object.values(src).filter(Boolean).length;
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); setStep((step + 1) % 3); }
    if (e.key === "ArrowLeft") { e.preventDefault(); setStep((step + 2) % 3); }
  };
  return (
    <div className="flex flex-col gap-8">
      <div role="tablist" aria-label="Stages" onKeyDown={onKey} data-stagger="" className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-2.5">
        {S.map((x, i) => (
          <button key={x.t} type="button" role="tab" id={`st-${i}`} aria-selected={step === i} aria-controls="st-panel" tabIndex={step === i ? 0 : -1} onClick={() => setStep(i)}
            className={`flex flex-col gap-2.5 rounded-[18px] border p-[22px] text-left transition-colors ${step === i ? "border-forest bg-forest text-cloud" : "border-line bg-white hover:border-[#c9d2c0]"}`}>
            <span className="serif text-[40px] leading-none">{i + 1}</span>
            <span className="text-lg font-medium leading-snug">{x.t}</span>
            <span className={`h-[3px] rounded ${step === i ? "bg-growth" : "bg-[#eef1ea]"}`} />
          </button>
        ))}
      </div>
      <div role="tabpanel" id="st-panel" aria-labelledby={`st-${step}`} data-reveal="" className="flex flex-wrap items-start gap-x-14 gap-y-8">
        <div key={step} className="fade-up flex min-w-0 flex-[1_1_360px] flex-col gap-3.5">
          <h2 className="serif m-0 text-[clamp(34px,3.4vw,50px)] font-normal leading-[1.02]">{cur.h}</h2>
          <p className="m-0 text-[17px] leading-relaxed text-ink-2">{cur.p}</p>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px]">{cur.points.map((x) => <li key={x} className="flex gap-2.5"><span className="text-meadow" aria-hidden>✓</span>{x}</li>)}</ul>
        </div>
        <div className="card flex min-h-[380px] min-w-0 flex-[1.3_1_480px] flex-col gap-2.5 p-[22px] shadow-[0_30px_60px_-40px_rgba(20,39,29,.35)]">
          <span className="text-xs font-semibold uppercase tracking-[.06em] text-[#5b6a60]">{cur.head}</span>
          {step === 0 && (
            <div className="flex flex-col gap-2">
              {Object.keys(NOTES).map((k) => (
                <label key={k} className="fade-up flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#e6eae1] px-4 py-3">
                  <span className="flex flex-col gap-0.5"><b className="text-[15px] font-semibold">{k}</b><span className="text-[13px] text-muted">{NOTES[k]}</span></span>
                  <span className="flex items-center gap-2.5"><span className="pill bg-[#f1f4ec] text-[11px] font-semibold uppercase text-muted">Planned</span><input type="checkbox" checked={src[k]} onChange={() => setSrc({ ...src, [k]: !src[k] })} className="size-5 accent-forest" /></span>
                </label>
              ))}
              <span className="text-[13px] text-muted">{n} of 5 selected · none connect in this demo</span>
            </div>
          )}
          {step === 1 && FEED.map(([s, t, to]) => (
            <div key={t} className="fade-up flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-xl border border-[#e6eae1] px-4 py-3">
              <span className="flex flex-[1_1_240px] flex-col gap-0.5"><span className="text-xs text-muted">{s}</span><span className="text-sm">{t}</span></span>
              <span className="pill bg-[#eef4e2]">{to}</span>
            </div>
          ))}
          {step === 2 && (
            <div className="flex flex-col gap-2">
              {Q.map(([id, t, m]) => (
                <div key={id} className="fade-up flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-xl border border-[#e6eae1] px-4 py-3">
                  <span className="flex flex-[1_1_240px] flex-col gap-0.5"><b className="text-sm font-semibold">{t}</b><span className="text-[13px] text-muted">{m}</span></span>
                  {res[id] ? (
                    <span className={`pill font-semibold ${res[id] === "yes" ? "bg-[#eef4e2] text-[#33501a]" : "bg-[#f1f4ec] text-muted"}`}>{res[id] === "yes" ? "Approved" : "Rejected"}</span>
                  ) : (
                    <span className="flex gap-1.5">
                      <button type="button" className="btn !min-h-[38px] !px-3.5 !text-[13px]" onClick={() => setRes({ ...res, [id]: "yes" })}>Approve</button>
                      <button type="button" className="btn-ghost !min-h-[38px] !px-3.5 !text-[13px]" onClick={() => setRes({ ...res, [id]: "no" })}>Reject</button>
                    </span>
                  )}
                </div>
              ))}
              <span className="text-[13px] text-muted">Demonstration only. Sample proposals.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
