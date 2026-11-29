"use client";
import { useState } from "react";

const Q = [
  { k: "size", q: "How many people are in your studio?", opts: [["small", "Under 5"], ["fit", "5 to 20"], ["big", "Over 20"]] },
  { k: "proj", q: "How many client projects run at once?", opts: [["one", "One or two"], ["fit", "Three or more"]] },
  { k: "role", q: "Who coordinates the work today?", opts: [["fit", "Mostly the founder"], ["pm", "A full-time project manager"]] },
];

export default function FitCheck() {
  const [a, setA] = useState<Record<string, string>>({});
  const all = Object.keys(a).length === 3;
  const fit = all && Object.values(a).every((v) => v === "fit");
  return (
    <div className="flex flex-col gap-[22px]">
      {Q.map((q) => (
        <div key={q.k} role="radiogroup" aria-label={q.q} className="flex flex-col gap-2.5">
          <b className="text-base font-medium">{q.q}</b>
          <div className="flex flex-wrap gap-2">
            {q.opts.map(([v, l]) => (
              <button key={v + l} type="button" role="radio" aria-checked={a[q.k] === v} className="chip" onClick={() => setA({ ...a, [q.k]: v })}>{l}</button>
            ))}
          </div>
        </div>
      ))}
      <div role="status" className={`flex flex-col gap-1 rounded-[14px] px-[18px] py-4 ${!all ? "bg-cloud" : fit ? "bg-[#eef4e2]" : "bg-[#fdf0d5]"}`}>
        <b className="serif text-[26px] font-normal">{!all ? "Answer all three" : fit ? "Veylo is built for you." : "Maybe not yet."}</b>
        <span className="text-[15px] leading-normal">{!all ? "Your result appears here." : fit ? "A founder-led studio juggling several projects is exactly who early access is for." : "Veylo is designed for founder-led studios of 5 to 20 people with several projects at once. You are still welcome to apply."}</span>
      </div>
    </div>
  );
}
