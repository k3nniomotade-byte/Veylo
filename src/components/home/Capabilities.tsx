"use client";
import { useState } from "react";
import { MockRow, C } from "../Blocks";

const DATA = [
  { title: "Know what needs your attention.", line: "A short morning list, ranked by risk to deadlines.", head: "Today's briefing", rows: [["Kelp Skincare launch is Friday", "Two client changes still open", "Today", C.red], ["Ostra proofs waiting on you", "Printer slot is held until Wednesday", "2 days", C.amber], ["Marlow update drafted", "Ready for your review", "Review", C.green], ["Tidewell is on track", "No action needed", "Fine", C.green]] },
  { title: "Turn feedback into action.", line: "Messages become tasks with owners and dates.", head: "From one client email", rows: [["Swap the hero line", "Assigned to Ruth", "High", C.red], ["More room for mobile photos", "Assigned to Tomi", "High", C.red], ["Ingredients page to legal", "Assigned to Kemi", "Thu", C.amber], ["Confirm launch time", "Reply drafted for you", "Reply", C.green]] },
  { title: "Keep every project moving.", line: "See what is blocked before it becomes late.", head: "Project flow", rows: [["Ostra Coffee · Packaging", "Blocked on founder approval", "Blocked", C.red], ["Kelp Skincare · Launch site", "Final changes in progress", "In review", C.amber], ["Marlow Bikes · Spring campaign", "Shoot booked, edits next", "Moving", C.green], ["Fennic · App onboarding", "Copy approved yesterday", "Moving", C.green]] },
  { title: "Keep clients informed.", line: "Weekly updates drafted from real progress.", head: "Draft update · Marlow Bikes", rows: [["Done this week", "Location scout and casting confirmed", "Done", C.green], ["Decisions needed", "Pick one of two hero routes by Thursday", "Needed", C.amber], ["Next week", "Shoot day and first edit", "Next", C.green], ["Status", "Ready for you to review and send", "Draft", C.green]] },
];

export default function Capabilities() {
  const [cur, setCur] = useState(0);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); setCur((cur + 1) % 4); }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); setCur((cur + 3) % 4); }
  };
  const d = DATA[cur];
  return (
    <div data-reveal="" className="flex flex-wrap gap-6">
      <div role="tablist" aria-label="Capabilities" aria-orientation="vertical" className="flex flex-[1_1_320px] flex-col gap-2" onKeyDown={onKey}>
        {DATA.map((x, i) => (
          <button key={x.title} type="button" role="tab" id={`cap-${i}`} aria-selected={cur === i} aria-controls="cap-panel" tabIndex={cur === i ? 0 : -1}
            onClick={() => setCur(i)}
            className={`flex flex-col gap-1.5 rounded-2xl border px-[22px] py-5 text-left transition-colors ${cur === i ? "border-forest bg-forest text-cloud" : "border-line bg-white text-forest hover:border-[#c9d2c0]"}`}>
            <span className="serif text-2xl leading-tight">{x.title}</span>
            <span className="text-sm leading-normal opacity-85">{x.line}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id="cap-panel" aria-labelledby={`cap-${cur}`} className="flex min-h-[420px] min-w-0 flex-[2_1_560px] flex-col gap-3 rounded-[22px] border border-line bg-white p-7">
        <span className="text-xs font-semibold uppercase tracking-[.06em] text-[#5b6a60]">{d.head}</span>
        <div key={cur} className="fade-up flex flex-col gap-3">
          {d.rows.map(([a, b, c, col]) => <MockRow key={a} a={a} b={b} c={c} col={col} />)}
        </div>
      </div>
    </div>
  );
}
