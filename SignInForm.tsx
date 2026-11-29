"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default function SignInForm() {
  const [email, setEmail] = useState("");
  const [tried, setTried] = useState(false);
  const [st, setSt] = useState<"form" | "busy" | "notice">("form");
  const t = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(t.current), []);
  const ok = EMAIL.test(email.trim());
  const bad = tried && !ok;

  if (st === "notice") {
    return (
      <div role="status" className="fade-up flex flex-col gap-3 rounded-2xl bg-mist p-5">
        <b className="serif text-[28px] font-normal leading-tight">Accounts open with early access.</b>
        <span className="text-[15px] leading-relaxed text-[#2c3b31]">Sign-in isn&rsquo;t available yet, so we haven&rsquo;t checked or stored {email.trim()}. You can request a place, or look around the demo workspace now.</span>
        <div className="flex flex-wrap gap-2"><Link href="/pricing#apply" className="btn">Request early access</Link><Link href="/dashboard" className="btn-ghost">Open the demo</Link></div>
        <button type="button" className="min-h-10 self-start text-sm font-medium underline" onClick={() => { setSt("form"); setEmail(""); setTried(false); }}>Use a different email</button>
      </div>
    );
  }
  return (
    <form noValidate className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); if (!ok) { setTried(true); return; } setSt("busy"); t.current = window.setTimeout(() => setSt("notice"), 700); }}>
      <label className="flex flex-col gap-1.5 text-sm font-medium">Work email
        <input className="field !min-h-[52px]" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={bad} aria-describedby={bad ? "signin-err" : undefined} />
      </label>
      {bad && <span id="signin-err" role="alert" className="text-[13px] text-[#9a3412]">Enter the email you use at your agency.</span>}
      <button type="submit" className="btn" disabled={st === "busy"}>{st === "busy" ? "Checking…" : "Continue with email"}</button>
    </form>
  );
}
