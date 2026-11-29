"use client";
import { useState } from "react";

function Slider({ label, value, unit, min, max, step, onChange, prefix = "" }: { label: string; value: number; unit: string; min: number; max: number; step: number; onChange: (v: number) => void; prefix?: string }) {
  return (
    <label className="flex flex-col gap-2 text-[15px]">
      <span className="flex justify-between gap-4"><span>{label}</span><b className="font-semibold">{prefix}{value}{unit}</b></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} className="w-full accent-meadow" />
    </label>
  );
}

export default function Calculator() {
  const [hours, setHours] = useState(14);
  const [share, setShare] = useState(40);
  const [rate, setRate] = useState(60);
  const weekly = Math.round((hours * share) / 10) / 10;
  const monthly = Math.round(weekly * 4.33);
  const value = Math.round(monthly * rate).toLocaleString("en-US");
  return (
    <div data-reveal="" className="flex flex-wrap gap-x-14 gap-y-8 rounded-[22px] border border-line bg-white p-[clamp(24px,3vw,40px)]">
      <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-[22px]">
        <div className="flex flex-col gap-1.5"><h3 className="serif m-0 text-[32px] font-normal">How much time could come back?</h3><span className="text-sm text-muted">Move the sliders. Figures are illustrative estimates, not a promise.</span></div>
        <Slider label="Hours you spend coordinating each week" value={hours} unit=" h" min={2} max={30} step={1} onChange={setHours} />
        <Slider label="Share Veylo could take on" value={share} unit="%" min={10} max={60} step={5} onChange={setShare} />
        <Slider label="Value of an hour of your time" value={rate} unit="" prefix="$" min={20} max={250} step={10} onChange={setRate} />
      </div>
      <output aria-live="polite" className="flex min-w-0 flex-[1_1_300px] flex-col justify-between gap-5 rounded-2xl bg-forest p-7 text-cloud">
        <span className="text-xs font-semibold uppercase tracking-[.08em] text-growth">Illustrative estimate</span>
        <span className="flex flex-col gap-1"><span className="serif text-[64px] leading-none">{weekly} h</span><span className="text-[#c9d4c6]">back each week</span></span>
        <span className="flex flex-wrap gap-7 border-t border-cloud/20 pt-4">
          <span className="flex flex-col"><b className="serif text-3xl font-normal">{monthly} h</b><span className="text-[13px] text-[#c9d4c6]">a month</span></span>
          <span className="flex flex-col"><b className="serif text-3xl font-normal">${value}</b><span className="text-[13px] text-[#c9d4c6]">of your time, monthly</span></span>
        </span>
      </output>
    </div>
  );
}
