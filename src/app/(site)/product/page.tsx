import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Words, Lit } from "@/components/Words";
import { Marquee, FinalCta, MockRow, C } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Product",
  description: "Veylo is one calm operations layer over every client project: a morning briefing, feedback turned into tasks, blocked work flagged early and client updates drafted for you.",
  alternates: { canonical: "/product" },
};

const CAPS = [
  { n: "01", t: "Know what needs your attention.", d: "Every morning Veylo reads across your projects and puts the few things that need the founder at the top, ranked by how close they are to slipping. Everything else stays out of your way.", head: "Today's briefing", rows: [["Kelp Skincare launch is Friday", "Two client changes still open", "Today", C.red], ["Ostra proofs waiting on you", "Printer slot held until Wednesday", "2 days", C.amber], ["Marlow update drafted", "Ready for your review", "Review", C.green]] },
  { n: "02", t: "Turn feedback into action.", d: "Client notes arrive in email, Slack, calls and comments. Veylo pulls out each request, matches it to the right project and proposes a task with an owner and a date.", head: "From one client email", rows: [["Swap the hero line", "Ruth · today", "High", C.red], ["More room for mobile photos", "Tomi · Wednesday", "High", C.red], ["Ingredients page to legal", "Kemi · Thursday noon", "Deadline", C.amber]] },
  { n: "03", t: "Keep every project moving.", d: "It watches for work that is waiting on someone: a proof nobody signed, a question nobody answered. You see what is blocked before it becomes late.", head: "Project flow", rows: [["Ostra Coffee · Packaging", "Blocked on founder approval", "Blocked", C.red], ["Kelp Skincare · Launch site", "Final changes in progress", "Review", C.amber], ["Marlow Bikes · Campaign", "Shoot booked, edits next", "Moving", C.green]] },
  { n: "04", t: "Keep clients informed.", d: "Weekly updates are drafted from real progress, decisions and next steps, ready for you to read, adjust and send.", head: "Draft update · Marlow Bikes", rows: [["Done this week", "Location scout and casting confirmed", "Done", C.green], ["Decision needed", "Pick one of two hero routes by Thursday", "Needed", C.amber], ["Next week", "Shoot day and first edit", "Next", C.green]] },
];

export default function ProductPage() {
  return (
    <>
      <section className="wrap flex flex-col items-start gap-[22px] pb-12 pt-24">
        <span className="eyebrow" data-fade="load">Product</span>
        <Words as="h1" mode="load" text="One calm layer over *every client project.*" className="serif m-0 max-w-[1000px] text-[clamp(50px,7vw,104px)] leading-[.94]" />
        <p data-fade="load" className="m-0 max-w-[620px] text-[19px] leading-relaxed text-ink-2">Veylo is an AI operations manager built for founders of independent creative agencies. It does the coordinating, so you can get back to the work you started the agency to do.</p>
        <div data-fade="load" className="flex flex-wrap gap-2.5"><Link href="/pricing#apply" className="btn">Get early access <span aria-hidden>→</span></Link><Link href="/dashboard" className="btn-ghost">Try the demo dashboard</Link></div>
      </section>

      <section className="wrap pb-10">
        <div data-fade="load" className="relative h-[clamp(420px,46vw,640px)] overflow-clip rounded-[26px]">
          <Image data-hero-zoom="" src="/images/veylo-04-above-the-noise.webp" alt="Morning fog lifting off green hills" fill priority sizes="(max-width: 1320px) 100vw, 1240px" className="object-cover" />
          <div className="card absolute bottom-[clamp(16px,8%,80px)] left-[clamp(16px,6%,80px)] flex w-[min(420px,calc(100%-32px))] flex-col gap-2.5 p-5 shadow-[0_30px_60px_-20px_rgba(20,39,29,.45)]">
            <span className="text-xs font-semibold uppercase tracking-[.06em] text-[#5b6a60]">Good morning, Ife</span>
            <span className="serif text-[26px] leading-tight">Three things need you today. Everything else is moving.</span>
          </div>
          <div className="card absolute right-[clamp(16px,6%,80px)] top-[clamp(16px,10%,80px)] hidden w-[300px] flex-col gap-2 p-4 shadow-[0_30px_60px_-20px_rgba(20,39,29,.45)] md:flex">
            <span className="text-xs text-muted">Proposed by Veylo</span><b className="text-[15px] font-semibold">Remind Ostra about proof sign-off</b>
            <span className="pill self-start bg-forest text-cloud">Approve</span>
          </div>
        </div>
      </section>

      <section className="wrap flex flex-wrap gap-8 pb-10 pt-[100px]">
        <div data-slide="left" className="flex min-w-0 flex-[1_1_420px] flex-col gap-4 rounded-[22px] bg-forest p-[clamp(24px,3vw,40px)] text-cloud">
          <span className="eyebrow eyebrow-light">Veylo is</span>
          <ul className="m-0 flex list-none flex-col gap-3.5 p-0 text-[17px] leading-normal">{["An operations manager for agency founders", "Something that reads the noise around your projects", "A source of proposals you approve, edit or reject", "Built for studios of roughly 5 to 20 people"].map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div data-slide="right" className="card flex min-w-0 flex-[1_1_420px] flex-col gap-4 !rounded-[22px] p-[clamp(24px,3vw,40px)]">
          <span className="eyebrow">Veylo is not</span>
          <ul className="m-0 flex list-none flex-col gap-3.5 p-0 text-[17px] leading-normal text-ink-2">{["A chatbot you have to keep prompting", "An image or content generator", "A replacement for your project management tool", "Something that acts without asking you"].map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      <div className="pt-[100px]"><Marquee /></div>

      <section className="wrap pb-16 pt-[100px]">
        <div className="mb-6 flex max-w-[760px] flex-col gap-4">
          <span className="eyebrow" data-reveal="">Capabilities</span>
          <Words text="Four connected jobs, *done quietly.*" className="h-section !text-[clamp(40px,4.6vw,68px)]" />
        </div>
        {CAPS.map((c, i) => {
          const text = (
            <div data-reveal="" className="flex min-w-0 flex-[1_1_400px] flex-col gap-3.5">
              <span className="serif text-[44px] leading-none text-meadow">{c.n}</span>
              <Words as="h3" text={c.t} className="serif m-0 text-[clamp(32px,3.2vw,46px)] leading-[1.02]" />
              <p className="m-0 max-w-[480px] text-[17px] leading-relaxed text-ink-2">{c.d}</p>
            </div>
          );
          const mock = (
            <div data-slide={i % 2 === 0 ? "right" : "left"} className="card flex min-w-0 flex-[1_1_440px] flex-col gap-2.5 p-[22px] shadow-[0_30px_60px_-40px_rgba(20,39,29,.35)]">
              <span className="text-xs font-semibold uppercase tracking-[.06em] text-[#5b6a60]">{c.head}</span>
              {c.rows.map(([a, b, x, col]) => <MockRow key={a} a={a} b={b} c={x} col={col} />)}
            </div>
          );
          return <div key={c.n} className="flex flex-wrap items-center gap-x-[72px] gap-y-10 border-t border-line py-14">{i % 2 === 0 ? <>{text}{mock}</> : <>{mock}{text}</>}</div>;
        })}
      </section>

      <section className="bg-forest py-[120px] text-cloud">
        <div className="wrap flex flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
            <Words text="You stay *in charge.*" className="h-section flex-[1_1_520px] !text-[clamp(40px,4.6vw,68px)]" />
            <Lit className="m-0 flex-[1_1_360px] text-[17px] leading-relaxed text-[#c9d4c6]" text="Veylo is designed around one rule: it proposes, you decide." />
          </div>
          <div data-stagger="" className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3">
            {[["Nothing goes out unseen", "Client replies and updates are drafts until you approve them."], ["Every proposal is editable", "Change the owner, the date or the wording before you approve."], ["You choose what it sees", "Connect only the projects and channels you want it to read."]].map(([h, p]) => (
              <div key={h} className="flex flex-col gap-2.5 rounded-[18px] border border-cloud/20 p-6"><b className="serif text-[28px] font-normal">{h}</b><span className="leading-relaxed text-[#c9d4c6]">{p}</span></div>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
