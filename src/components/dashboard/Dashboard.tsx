"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarCheck, ClipboardList, FileText, FolderKanban, Inbox, Settings, Sun, Users, X, Check } from "lucide-react";

/* Demonstration workspace: fictional studio, sample data, simulated AI. Nothing leaves the browser. */

type View = "today" | "inbox" | "projects" | "approvals" | "team" | "reports" | "settings";
type Stage = "idle" | "loading" | "error" | "review" | "done" | "rejected";
type Health = "risk" | "block" | "ok";

const MSG = [
  { id: "m1", key: "kelp", from: "Nadia Osei", client: "Kelp Skincare", via: "Email", time: "09:14", preview: "Love v3! Two things before we launch Friday…",
    body: 'Love v3! Two things before we launch Friday: can the hero line say "clean skin, slower mornings" instead, and the product photos on mobile feel cramped. Also legal needs the ingredients page by Thursday. Can someone confirm the launch time?',
    tasks: [['Change hero line to "clean skin, slower mornings"', "Ruth", "High", "Today"], ["Give mobile product photos more room", "Tomi", "High", "Wed"], ["Send ingredients page to Kelp legal", "Kemi", "Deadline", "Thu 12:00"], ["Confirm Friday 10:00 launch with Nadia", "Ife", "Reply", "Today"]],
    reply: "Thanks Nadia. Ruth is updating the hero line today and Tomi is giving the mobile photos more room. The ingredients page reaches legal by Thursday noon, and launch is set for Friday at 10:00." },
  { id: "m2", key: "ostra", from: "Jon Reyes", client: "Ostra Coffee", via: "Slack", time: "10:02", preview: "Printer needs the final proof sign-off by Wednesday…",
    body: "Printer needs the final proof sign-off by Wednesday or we lose the slot. Also, could the logo be about 10% bigger on the 1kg bag? Everything else looks great.",
    tasks: [["Scale logo up 10% on the 1kg bag", "Ada", "High", "Today"], ["Get founder sign-off on final proofs", "Ife", "Approval", "Tue"], ["Send signed proofs to the printer", "Ada", "Deadline", "Wed 09:00"]],
    reply: "Thanks Jon. Ada is resizing the logo on the 1kg bag today, and you will have the final proofs to sign off by end of day so the printer slot holds." },
  { id: "m3", key: "tidewell", from: "Mara Lind", client: "Tidewell", via: "Voice note", time: "11:40", preview: "Voice note · 1 min 12 s",
    body: "Voice note from Mara (1 min 12 s). The transcript appears here once Veylo has processed the audio.",
    tasks: [["Swap the chart order on pages 4 and 5", "Tomi", "Normal", "Fri"], ["Book a review call with Mara next week", "Ruth", "Normal", "Mon"]],
    reply: "" },
];
const PROJECTS = [
  { key: "kelp", client: "Kelp Skincare", name: "Launch website", stage: "Final changes", lead: "Tomi", base: 6, due: "Fri", pct: 86, h: "risk" as Health },
  { key: "ostra", client: "Ostra Coffee", name: "Packaging range", stage: "Proof approval", lead: "Ada", base: 4, due: "Wed", pct: 62, h: "block" as Health },
  { key: "marlow", client: "Marlow Bikes", name: "Spring campaign", stage: "Pre-production", lead: "Leo", base: 9, due: "18 Dec", pct: 40, h: "ok" as Health },
  { key: "tidewell", client: "Tidewell", name: "Annual report", stage: "Layout", lead: "Ruth", base: 7, due: "9 Jan", pct: 28, h: "ok" as Health },
  { key: "fennic", client: "Fennic", name: "App onboarding", stage: "Copy and screens", lead: "Ruth", base: 5, due: "15 Jan", pct: 35, h: "ok" as Health },
];
const HC: Record<Health, [string, string, string, string]> = {
  risk: ["#FBE9DF", "#9A3412", "#C2410C", "At risk"], block: ["#FDF0D5", "#854D0E", "#B7791F", "Blocked"], ok: ["#EEF4E2", "#33501A", "#78954A", "On track"],
};
const ACTIONS = [
  { id: "a1", title: "Review new client messages", meta: "Kelp, Ostra and Tidewell · in your feedback inbox", cta: "Open inbox", h: "risk" as Health },
  { id: "a2", title: "Sign off Ostra packaging proofs", meta: "Waiting on you 2 days · printer slot held until Wednesday", cta: "Approve proofs", h: "block" as Health },
  { id: "a3", title: "Send Marlow Bikes weekly update", meta: "Drafted by Veylo from this week's activity", cta: "Approve and send", h: "ok" as Health },
  { id: "a4", title: "Reply to Fennic about the copy deadline", meta: "Question from yesterday, no answer yet", cta: "Use draft reply", h: "ok" as Health },
];
const REPORTS = [
  { head: "Kelp Skincare · week 47", done: "Homepage v3 approved with two changes. Ingredients page in build.", need: "Confirm the Friday 10:00 launch time.", next: "Launch, then a week of fixes and analytics checks." },
  { head: "Ostra Coffee · week 47", done: "Packaging range finalised across three bag sizes.", need: "Founder sign-off on final proofs by Wednesday.", next: "Printer handover and a press check visit." },
  { head: "Marlow Bikes · week 47", done: "Location scout and casting confirmed.", need: "Choose one of two hero routes by Thursday.", next: "Shoot day and first edit." },
  { head: "Tidewell · week 47", done: "Layout grid and chart style agreed.", need: "Chart order on pages 4 and 5.", next: "Full first draft for review." },
  { head: "Fennic · week 47", done: "Onboarding copy approved.", need: "None this week.", next: "Screen designs for the first three steps." },
];
const TEAM = [
  ["RS", "Ruth Sato", "Strategy and copy", ["Kelp hero line", "Tidewell layout notes"], "kelp", 6],
  ["TO", "Tomi Okafor", "Designer", ["Kelp mobile photos", "Tidewell charts"], "kelp", 7],
  ["AD", "Ada Moreau", "Design lead", ["Ostra 1kg bag logo", "Ostra printer handover"], "ostra", 5],
  ["KE", "Kemi Bello", "Developer", ["Kelp ingredients page"], "kelp", 4],
  ["LP", "Leo Park", "Motion", ["Marlow shoot shot list"], "marlow", 3],
] as const;
const VIEWS: { id: View; label: string; Icon: typeof Sun }[] = [
  { id: "today", label: "Today", Icon: Sun }, { id: "inbox", label: "Feedback inbox", Icon: Inbox }, { id: "projects", label: "Projects", Icon: FolderKanban },
  { id: "approvals", label: "Approvals", Icon: CalendarCheck }, { id: "team", label: "Team", Icon: Users }, { id: "reports", label: "Reports", Icon: FileText }, { id: "settings", label: "Settings", Icon: Settings },
];
const TITLES: Record<View, string> = { today: "What needs you today", inbox: "Feedback inbox", projects: "Active projects", approvals: "Approval tracking", team: "Team responsibilities", reports: "Project reports", settings: "Workflow settings" };

function pillStyle(h: Health) { return { background: HC[h][0], color: HC[h][1] }; }

export default function Dashboard() {
  const [view, setView] = useState<View>("today");
  const [toast, setToast] = useState("");
  const [selId, setSelId] = useState("m1");
  const [stage, setStage] = useState<Record<string, Stage>>({});
  const [picks, setPicks] = useState<Record<string, boolean[]>>({});
  const [tries, setTries] = useState<Record<string, number>>({});
  const [doneActions, setDoneActions] = useState<Record<string, "done" | "later">>({});
  const [extra, setExtra] = useState<Record<string, number>>({});
  const [nudged, setNudged] = useState<Record<string, boolean>>({});
  const [report, setReport] = useState(0);
  const [rState, setRState] = useState<"idle" | "loading" | "done">("idle");
  const [sets, setSets] = useState({ brief: true, draft: true, quiet: false, approve: true });
  const t = useRef<number | undefined>(undefined), tt = useRef<number | undefined>(undefined);
  useEffect(() => () => { window.clearTimeout(t.current); window.clearTimeout(tt.current); }, []);

  const say = (m: string) => { setToast(m); window.clearTimeout(tt.current); tt.current = window.setTimeout(() => setToast(""), 4200); };
  const st = (id: string): Stage => stage[id] ?? "idle";
  const pending = MSG.filter((m) => st(m.id) !== "done" && st(m.id) !== "rejected");
  const sel = MSG.find((m) => m.id === selId);
  const selStage = sel ? st(sel.id) : "idle";
  const selPicks = sel ? picks[sel.id] ?? sel.tasks.map(() => true) : [];
  const onCount = selPicks.filter(Boolean).length;

  const projects = useMemo(() => PROJECTS.map((p) => {
    const h: Health = p.key === "ostra" && doneActions.a2 === "done" ? "ok" : p.h;
    return { ...p, h, open: p.base + (extra[p.key] ?? 0) };
  }), [doneActions, extra]);
  const actions = ACTIONS.filter((a) => !doneActions[a.id] && !(a.id === "a1" && pending.length === 0));
  const approvedToday = Object.values(doneActions).filter((v) => v === "done").length + MSG.filter((m) => st(m.id) === "done").length;
  const risk = projects.filter((p) => p.h !== "ok").length;

  const doAction = (id: string, label: string) => {
    if (id === "a1") { setView("inbox"); return; }
    setDoneActions({ ...doneActions, [id]: "done" }); say(`${label}: done (demo).`);
  };
  const extract = () => {
    if (!sel) return;
    const id = sel.id, n = (tries[id] ?? 0) + 1;
    setTries({ ...tries, [id]: n }); setStage((s) => ({ ...s, [id]: "loading" }));
    window.clearTimeout(t.current);
    t.current = window.setTimeout(() => setStage((s) => ({ ...s, [id]: id === "m3" && n === 1 ? "error" : "review" })), 1300);
  };
  const approve = () => {
    if (!sel) return;
    setExtra({ ...extra, [sel.key]: (extra[sel.key] ?? 0) + onCount });
    setStage({ ...stage, [sel.id]: "done" });
    say(`${onCount} task${onCount === 1 ? "" : "s"} added to ${sel.client}.`);
  };
  const reset = () => { setStage({}); setPicks({}); setTries({}); setExtra({}); setSelId("m1"); say("Demo reset."); };

  return (
    <div className="flex min-h-svh flex-wrap bg-cloud text-forest">
      <aside className="flex max-w-full flex-[1_1_230px] flex-col gap-[18px] border-r border-[#e3e8dd] bg-white px-3.5 py-5 lg:sticky lg:top-0 lg:h-svh lg:max-w-[260px]">
        <Link href="/" aria-label="Back to the Veylo website" className="flex min-h-11 items-center px-2">
          <Image src="/brand/veylo-logo-black.png" alt="Veylo" width={1200} height={421} className="h-[22px] w-auto" priority />
        </Link>
        <div className="flex flex-col gap-0.5 rounded-xl bg-[#f1f4ec] px-3 py-2.5"><b className="text-sm font-semibold">Halden &amp; Pine</b><span className="text-xs text-muted">Branding studio · 12 people</span></div>
        <nav aria-label="Workspace" className="-mx-1 flex flex-row gap-1 overflow-x-auto px-1 pb-1 lg:mx-0 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:p-0">
          {VIEWS.map(({ id, label, Icon }, i) => {
            const on = view === id, b = id === "inbox" ? pending.length : 0;
            return (
              <button key={id} type="button" aria-current={on ? "page" : undefined} onClick={() => setView(id)} style={{ animationDelay: `${i * 50}ms` }}
                className={`fade-up flex min-h-[42px] flex-none items-center justify-between gap-3 whitespace-nowrap rounded-[10px] px-3 text-left text-sm transition-colors ${on ? "bg-forest font-medium text-cloud" : "hover:bg-mist"}`}>
                <span className="flex items-center gap-2.5"><Icon size={16} aria-hidden />{label}</span>
                {b > 0 && <span className="rounded-full bg-growth px-2 text-xs font-semibold text-forest" aria-label={`${b} new`}>{b}</span>}
              </button>
            );
          })}
        </nav>
        <p className="m-0 hidden rounded-xl border border-dashed lg:mt-auto lg:block border-[#c9d2c0] p-3 text-xs leading-normal text-muted">Demonstration workspace. Sample data, simulated AI and no connected tools.</p>
      </aside>

      <main id="main" className="flex min-w-0 flex-[999_1_560px] flex-col gap-6 p-[clamp(18px,3vw,36px)]">
        <p className="m-0 rounded-xl border border-dashed border-[#c9d2c0] px-3 py-2 text-xs text-muted lg:hidden">Demonstration workspace. Sample data, simulated AI and no connected tools.</p>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-1"><span className="text-[13px] text-muted">Tuesday 24 November · Halden &amp; Pine</span><h1 className="serif m-0 text-[clamp(34px,3.4vw,46px)] leading-none">{TITLES[view]}</h1></div>
          <div className="flex items-center gap-2.5"><span className="text-[13px] text-muted">Ife Adeyemi · Founder</span><span aria-hidden className="grid size-9 place-items-center rounded-full bg-growth text-sm font-semibold">IA</span></div>
        </div>

        {toast && (
          <div role="status" className="fade-up flex items-center justify-between gap-3 rounded-xl bg-forest px-4 py-3 text-sm text-cloud">
            <span className="flex items-center gap-2.5"><Check size={16} className="text-growth" aria-hidden />{toast}</span>
            <button type="button" aria-label="Dismiss" className="grid size-9 place-items-center" onClick={() => setToast("")}><X size={18} aria-hidden /></button>
          </div>
        )}

        {view === "today" && (
          <div key="today" className="fade-up flex flex-col gap-5">
            <section aria-label="Daily briefing" className="card flex flex-wrap items-center gap-x-10 gap-y-5 p-6">
              <div className="flex flex-[1_1_420px] flex-col gap-2"><span className="eyebrow !text-xs">Daily operations briefing</span>
                <p className="serif m-0 text-[26px] leading-tight">{actions.length ? `${actions.length} thing${actions.length === 1 ? "" : "s"} need you today. ${risk ? `${risk} project${risk === 1 ? " is" : "s are"} at risk; the rest are moving.` : "Every project is moving."}` : "Nothing needs you right now. Every project is moving."}</p>
              </div>
              <div className="grid flex-[1_1_300px] grid-cols-2 gap-2.5">
                {[[actions.length, "Need you today"], [pending.length, "New client messages"], [2, "Deadlines this week"], [approvedToday, "Approved today"]].map(([v, l], i) => (
                  <div key={l} className="fade-up rounded-xl bg-cloud p-3.5" style={{ animationDelay: `${i * 70}ms` }}><b className="serif block text-[34px] font-normal leading-none">{v}</b><span className="text-[13px] text-muted">{l}</span></div>
                ))}
              </div>
            </section>
            <div className="flex flex-wrap items-start gap-5">
              <section aria-label="Action centre" className="card flex min-w-0 flex-[1.4_1_460px] flex-col gap-3 p-[22px]">
                <div className="flex items-baseline justify-between gap-2.5"><h2 className="m-0 text-[17px] font-semibold">What needs you today</h2><span className="text-[13px] text-muted">Ranked by deadline risk</span></div>
                {actions.length === 0 && <div className="flex flex-col gap-1 rounded-xl bg-[#f1f5ea] p-7 text-center"><span className="serif text-[26px]">All clear.</span><span className="text-sm text-ink-2">Nothing else needs you right now.</span></div>}
                {actions.map((a, i) => (
                  <div key={a.id} className="fade-up flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 rounded-xl border border-[#e6eae1] px-4 py-3.5" style={{ animationDelay: `${i * 60}ms` }}>
                    <span className="flex flex-[1_1_280px] items-start gap-3"><span aria-hidden className="mt-1.5 size-[9px] flex-none rounded-full" style={{ background: HC[a.h][2] }} />
                      <span className="flex flex-col gap-0.5"><b className="text-[15px] font-semibold">{a.id === "a1" ? `Review ${pending.length} new client message${pending.length === 1 ? "" : "s"}` : a.title}</b><span className="text-[13px] text-muted">{a.meta}</span></span></span>
                    <span className="flex gap-2">
                      <button type="button" className="btn !min-h-[38px] !px-3.5 !text-[13px]" onClick={() => doAction(a.id, a.cta)}>{a.cta}</button>
                      <button type="button" className="btn-ghost !min-h-[38px] !px-3.5 !text-[13px]" onClick={() => { setDoneActions({ ...doneActions, [a.id]: "later" }); say("Moved to tomorrow's briefing."); }}>Later</button>
                    </span>
                  </div>
                ))}
              </section>
              <section aria-label="Project health" className="card flex min-w-0 flex-[1_1_320px] flex-col gap-3 p-[22px]">
                <h2 className="m-0 text-[17px] font-semibold">Project health</h2>
                {projects.map((p) => (
                  <div key={p.key} className="flex flex-col gap-1.5 border-b border-[#eef1ea] py-2.5 last:border-b-0">
                    <span className="flex justify-between gap-2.5 text-sm"><b className="font-semibold">{p.client}</b><span className="pill font-semibold" style={pillStyle(p.h)}>{HC[p.h][3]}</span></span>
                    <div className="h-1.5 rounded bg-[#eef1ea]"><div className="h-full rounded transition-[width] duration-700" style={{ width: `${p.pct}%`, background: HC[p.h][2] }} /></div>
                    <span className="text-xs text-muted">{p.name} · {p.open} open tasks · due {p.due}</span>
                  </div>
                ))}
              </section>
            </div>
          </div>
        )}

        {view === "inbox" && (
          <div key="inbox" className="fade-up flex flex-wrap items-start gap-5">
            <section aria-label="Client feedback" className="card flex min-w-0 flex-[1_1_320px] flex-col gap-1.5 p-3.5">
              <span className="eyebrow px-2.5 py-2 !text-xs">Client feedback</span>
              {pending.length === 0 && (
                <div className="flex flex-col gap-1.5 px-4 py-7 text-center"><span className="serif text-[26px]">Inbox clear.</span><span className="text-sm text-muted">Every message has been turned into action.</span>
                  <button type="button" className="btn-ghost mt-2 self-center !min-h-10" onClick={reset}>Reset demo</button></div>
              )}
              {MSG.filter((m) => (st(m.id) !== "done" && st(m.id) !== "rejected") || m.id === selId).map((m) => {
                const x = st(m.id), on = m.id === selId;
                const label = { idle: "New", loading: "Reading…", error: "Needs attention", review: "Ready to review", done: "Actions approved", rejected: "Rejected" }[x];
                return (
                  <button key={m.id} type="button" aria-pressed={on} onClick={() => setSelId(m.id)}
                    className={`flex flex-col gap-1 rounded-xl border p-3 text-left ${on ? "border-forest bg-cloud" : "border-transparent hover:bg-cloud"}`}>
                    <span className="flex justify-between gap-2 text-[13px]"><b className="font-semibold">{m.from}</b><span className="text-muted">{m.time}</span></span>
                    <span className="text-[13px] text-muted">{m.client} · {m.via}</span>
                    <span className="text-sm leading-snug">{m.preview}</span>
                    <span className={`pill self-start !px-2 !py-0.5 text-[11px] font-semibold ${x === "error" ? "bg-[#fbe9df] text-[#9a3412]" : x === "done" ? "bg-[#eef4e2] text-[#33501a]" : "bg-[#f1f4ec] text-muted"}`}>{label}</span>
                  </button>
                );
              })}
            </section>
            <section aria-label="Message and proposals" className="card flex min-h-[520px] min-w-0 flex-[2_1_520px] flex-col gap-4 p-6" aria-live="polite">
              {!sel ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-1.5 text-center text-muted"><span className="serif text-[28px] text-forest">Pick a message</span><span className="text-sm">Veylo will turn it into tasks for you to review.</span></div>
              ) : (
                <>
                  <div className="flex flex-wrap justify-between gap-2.5 text-[13px] text-muted"><span><b className="text-[15px] font-semibold text-forest">{sel.from}</b> · {sel.client} · {sel.via}</span><span>{sel.time}</span></div>
                  <p className="m-0 rounded-xl bg-cloud p-4 text-base leading-relaxed">{sel.body}</p>
                  {selStage === "idle" && <button type="button" className="btn self-start !min-h-12" onClick={extract}>Extract actions</button>}
                  {selStage === "loading" && (
                    <div role="status" className="flex flex-col gap-2.5"><span className="flex items-center gap-2.5 text-sm"><span className="spinner" />Reading the message, matching it to {sel.client}…</span>
                      <div className="h-[58px] animate-pulse rounded-xl bg-[#f1f4ec]" /><div className="h-[58px] animate-pulse rounded-xl bg-[#f1f4ec]" /></div>
                  )}
                  {selStage === "error" && (
                    <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#fbede6] p-4">
                      <span className="text-sm leading-normal text-[#7c2d12]"><b className="font-semibold">Couldn&rsquo;t read the voice note.</b> The audio file looks incomplete. Try again, or open it yourself.</span>
                      <button type="button" className="min-h-10 rounded-full border border-[#9a3412] bg-white px-4 text-sm text-[#9a3412]" onClick={extract}>Try again</button>
                    </div>
                  )}
                  {selStage === "review" && (
                    <div className="fade-up flex flex-col gap-2.5">
                      <span className="text-xs font-semibold uppercase tracking-[.06em] text-[#5b6a60]">Proposed actions · untick any you don&rsquo;t want</span>
                      {sel.tasks.map(([title, owner, prio, due], i) => (
                        <label key={title} className="flex cursor-pointer flex-wrap items-center gap-x-3.5 gap-y-2.5 rounded-xl border border-[#e6eae1] px-4 py-3.5">
                          <input type="checkbox" className="size-5 accent-forest" checked={selPicks[i]} onChange={() => { const a = [...selPicks]; a[i] = !a[i]; setPicks({ ...picks, [sel.id]: a }); }} />
                          <span className="flex-[1_1_240px] text-[15px] leading-snug">{title}</span>
                          <span className="flex gap-2 text-xs"><span className="pill bg-[#eef4e2]">{owner}</span><span className={`pill ${prio === "High" ? "bg-[#fbe9df] text-[#9a3412]" : "bg-[#f1f4ec]"}`}>{prio}</span><span className="py-1 text-muted">{due}</span></span>
                        </label>
                      ))}
                      {sel.reply && <div className="flex flex-col gap-1 rounded-xl bg-[#f1f5ea] px-4 py-3.5"><span className="text-xs font-semibold uppercase tracking-[.06em] text-[#5b6a60]">Draft reply</span><span className="text-sm leading-relaxed">{sel.reply}</span></div>}
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button type="button" className="btn !min-h-12" disabled={onCount === 0} onClick={approve}>Approve {onCount} selected</button>
                        <button type="button" className="btn-ghost !min-h-12" onClick={() => { setStage({ ...stage, [sel.id]: "rejected" }); say("Proposals rejected. Nothing was changed."); }}>Reject all</button>
                        <span className="text-[13px] text-muted">Nothing is sent until you approve.</span>
                      </div>
                    </div>
                  )}
                  {(selStage === "done" || selStage === "rejected") && (
                    <div role="status" className="fade-up flex flex-col gap-1.5 rounded-xl bg-[#eef4e2] p-5">
                      <span className="serif text-[26px]">{selStage === "done" ? `Approved. ${sel.client} is updated.` : "Rejected."}</span>
                      <span className="text-sm leading-relaxed text-[#2c3b31]">{selStage === "done" ? `The tasks are now in the project and on each person's list. ${sel.reply ? "The reply is queued for you to send." : ""}` : "Nothing was changed. You can handle this message yourself."}</span>
                    </div>
                  )}
                </>
              )}
            </section>
          </div>
        )}

        {view === "projects" && (
          <section key="projects" aria-label="Active projects" className="card fade-up overflow-x-auto py-2">
            <table className="w-full min-w-[760px] border-collapse text-sm">
              <thead><tr className="text-left text-xs uppercase tracking-[.04em] text-muted">{["Project", "Stage", "Lead", "Open tasks", "Due", "Health"].map((h, i) => <th key={h} scope="col" className={`py-3 font-semibold ${i === 0 ? "pl-5" : "px-3"}`}>{h}</th>)}</tr></thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.key} className="border-t border-[#eef1ea]">
                    <td className="py-4 pl-5"><b className="font-semibold">{p.client}</b><span className="block text-muted">{p.name}</span></td>
                    <td className="px-3 py-4">{p.stage}</td><td className="px-3 py-4">{p.lead}</td><td className="px-3 py-4">{p.open}</td><td className="px-3 py-4">{p.due}</td>
                    <td className="px-3 py-4 pr-5"><span className="pill font-semibold" style={pillStyle(p.h)}>{HC[p.h][3]}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {view === "approvals" && (
          <section key="approvals" aria-label="Approval tracking" className="flex flex-col gap-2.5">
            {[["p1", "Homepage v3", "Kelp Skincare", "Nadia", "3 days ago", "Approved with changes", true], ["p2", "Final packaging proofs", "Ostra Coffee", "Ife (internal)", "2 days ago", doneActions.a2 === "done" ? "Approved" : "Waiting 2 days", doneActions.a2 === "done"], ["p3", "Hero route options", "Marlow Bikes", "Sam", "4 days ago", "Waiting 4 days", false], ["p4", "Onboarding copy", "Fennic", "Priya", "yesterday", "Approved", true]].map(([id, item, client, who, sent, status, ok], i) => {
              const n = nudged[id as string];
              return (
                <div key={id as string} className="card fade-up flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5 !rounded-[14px] px-5 py-4" style={{ animationDelay: `${i * 70}ms` }}>
                  <span className="flex flex-[1_1_260px] flex-col gap-0.5"><b className="text-[15px] font-semibold">{item}</b><span className="text-[13px] text-muted">{client} · sent to {who} {sent}</span></span>
                  <span className={`pill font-semibold ${ok ? "bg-[#eef4e2] text-[#33501a]" : n ? "bg-[#f1f4ec] text-muted" : "bg-[#fdf0d5] text-[#854d0e]"}`}>{n ? "Reminder sent" : status}</span>
                  <button type="button" className="btn-ghost !min-h-10 !px-4 !text-[13px]" disabled={!!ok || n} onClick={() => { setNudged({ ...nudged, [id as string]: true }); say(`Polite reminder sent to ${who} (demo).`); }}>{ok ? "Done" : n ? "Reminded" : "Send reminder"}</button>
                </div>
              );
            })}
          </section>
        )}

        {view === "team" && (
          <section key="team" aria-label="Team responsibilities" className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-3">
            {TEAM.map(([ini, name, role, tasks, key, base], i) => {
              const c = base + (key === "kelp" && st("m1") === "done" ? 1 : 0) + (key === "ostra" && st("m2") === "done" ? 1 : 0);
              return (
                <div key={name} className="card fade-up flex flex-col gap-2.5 p-[18px]" style={{ animationDelay: `${i * 70}ms` }}>
                  <span className="flex items-center gap-3"><span aria-hidden className="grid size-[38px] place-items-center rounded-full bg-[#eef4e2] font-semibold">{ini}</span><span className="flex flex-col"><b className="font-semibold">{name}</b><span className="text-[13px] text-muted">{role}</span></span></span>
                  <div className="h-1.5 rounded bg-[#eef1ea]"><div className="h-full rounded" style={{ width: `${Math.min(100, c * 12)}%`, background: c >= 7 ? "#C2410C" : "#78954A" }} /></div>
                  <span className="text-[13px] text-muted">{c} open tasks · {c >= 7 ? "Heavy week" : c >= 5 ? "Busy" : "Has room"}</span>
                  {tasks.map((x) => <span key={x} className="border-t border-[#eef1ea] pt-2 text-sm leading-snug">{x}</span>)}
                </div>
              );
            })}
          </section>
        )}

        {view === "reports" && (
          <section key="reports" aria-label="Project reports" className="card fade-up flex flex-col gap-4 p-6">
            <div className="flex flex-wrap items-end gap-3">
              <label className="flex flex-col gap-1.5 text-sm font-medium">Project
                <select className="field !min-h-11 min-w-[240px]" value={report} onChange={(e) => { setReport(+e.target.value); setRState("idle"); }}>
                  {PROJECTS.map((p, i) => <option key={p.key} value={i}>{p.client} · {p.name}</option>)}
                </select>
              </label>
              <button type="button" className="btn !min-h-11 !text-sm" onClick={() => { setRState("loading"); window.clearTimeout(t.current); t.current = window.setTimeout(() => setRState("done"), 1100); }}>
                <ClipboardList size={16} aria-hidden /> Draft weekly report
              </button>
            </div>
            {rState === "idle" && <div className="rounded-xl border border-dashed border-[#c9d2c0] p-7 text-center text-sm text-muted">Choose a project and Veylo drafts a client-ready update from this week&rsquo;s activity.</div>}
            {rState === "loading" && <div role="status" className="flex items-center gap-2.5 text-sm"><span className="spinner" />Drafting from tasks, approvals and messages…</div>}
            {rState === "done" && (
              <article className="fade-up flex flex-col gap-3 rounded-xl bg-cloud p-[22px] leading-relaxed">
                <span className="serif text-[28px]">{REPORTS[report].head}</span>
                <span><b className="font-semibold">Done this week.</b> {REPORTS[report].done}</span>
                <span><b className="font-semibold">Decisions needed.</b> {REPORTS[report].need}</span>
                <span><b className="font-semibold">Next week.</b> {REPORTS[report].next}</span>
                <span className="text-[13px] text-muted">Draft only. Review before sending.</span>
              </article>
            )}
          </section>
        )}

        {view === "settings" && (
          <section key="settings" aria-label="Workflow settings" className="fade-up flex flex-wrap items-start gap-5">
            <div className="card flex min-w-0 flex-[1_1_380px] flex-col gap-1 p-[22px]">
              <h2 className="m-0 mb-2 text-[17px] font-semibold">Workflow</h2>
              {([["brief", "Morning briefing at 08:30", "A short list of what needs you, every working day."], ["draft", "Draft weekly client updates", "Prepared every Thursday for your review."], ["quiet", "Quiet hours after 18:00", "Hold non-urgent reminders until the morning."], ["approve", "Always ask before sending", "Required. Veylo never contacts clients without you."]] as const).map(([k, l, h]) => (
                <label key={k} className="flex cursor-pointer items-center justify-between gap-4 border-t border-[#eef1ea] py-3.5">
                  <span className="flex flex-col gap-0.5"><b className="text-[15px] font-medium">{l}</b><span className="text-[13px] text-muted">{h}</span></span>
                  <input type="checkbox" className="size-5 accent-forest" checked={sets[k]} disabled={k === "approve"} onChange={() => setSets({ ...sets, [k]: !sets[k] })} />
                </label>
              ))}
            </div>
            <div className="card flex min-w-0 flex-[1_1_320px] flex-col gap-2.5 p-[22px]">
              <h2 className="m-0 text-[17px] font-semibold">Sources</h2><span className="text-[13px] text-muted">Planned integrations. None are connected in this demo.</span>
              {["Slack", "Gmail", "Google Drive", "Notion", "Figma"].map((s) => <div key={s} className="flex items-center justify-between border-t border-[#eef1ea] py-3 text-[15px]"><span>{s}</span><span className="pill bg-[#f1f4ec] text-muted">Planned</span></div>)}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
