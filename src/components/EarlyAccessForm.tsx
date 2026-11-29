"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/** Demonstration form: validates and shows every state, but sends nothing. */
export default function EarlyAccessForm({ title = "Request early access" }: { title?: string }) {
  const [v, setV] = useState({ name: "", email: "", agency: "", size: "5 to 9 people" });
  const [tried, setTried] = useState(false);
  const [st, setSt] = useState<"form" | "sending" | "done">("form");
  const t = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(t.current), []);
  const emailOk = EMAIL.test(v.email.trim());
  const namesOk = !!(v.name.trim() && v.agency.trim());
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setV({ ...v, [k]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailOk || !namesOk) { setTried(true); return; }
    setSt("sending");
    t.current = window.setTimeout(() => setSt("done"), 1000);
  };

  if (st === "done") {
    return (
      <div role="status" className="fade-up flex flex-col gap-3 py-3">
        <span className="serif text-[38px] leading-tight">Thanks, {v.name.trim().split(" ")[0]}. You&rsquo;re on the list.</span>
        <span className="text-[15px] leading-relaxed text-ink-2">On the live product the Veylo team would follow up by email. Meanwhile, the demo dashboard shows what a day looks like.</span>
        <Link href="/dashboard" className="btn self-start">Open the demo dashboard</Link>
      </div>
    );
  }
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-3.5">
      <h3 className="serif m-0 text-[32px] font-normal">{title}</h3>
      <label className="flex flex-col gap-1.5 text-sm font-medium">Your name<input className="field" autoComplete="name" value={v.name} onChange={set("name")} aria-invalid={tried && !v.name.trim()} /></label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">Work email<input className="field" type="email" autoComplete="email" value={v.email} onChange={set("email")} aria-invalid={tried && !emailOk} aria-describedby="email-err" /></label>
      {tried && !emailOk && <span id="email-err" role="alert" className="text-[13px] text-[#9a3412]">Enter a work email like name@studio.com.</span>}
      <label className="flex flex-col gap-1.5 text-sm font-medium">Agency name<input className="field" autoComplete="organization" value={v.agency} onChange={set("agency")} aria-invalid={tried && !v.agency.trim()} /></label>
      {tried && !namesOk && <span role="alert" className="text-[13px] text-[#9a3412]">Add your name and agency so we know who you are.</span>}
      <label className="flex flex-col gap-1.5 text-sm font-medium">Team size
        <select className="field" value={v.size} onChange={set("size")}><option>5 to 9 people</option><option>10 to 14 people</option><option>15 to 20 people</option><option>Another size</option></select>
      </label>
      <button type="submit" className="btn mt-1.5" disabled={st === "sending"}>{st === "sending" ? "Sending…" : "Request early access"}</button>
      <span className="text-[13px] text-[#5b6a60]">Demonstration form: nothing is sent or stored.</span>
    </form>
  );
}
