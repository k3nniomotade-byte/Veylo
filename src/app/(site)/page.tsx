import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/home/Hero";
import ProblemChips from "@/components/home/ProblemChips";
import ScrollFilm from "@/components/home/ScrollFilm";
import SolutionDemo from "@/components/home/SolutionDemo";
import Capabilities from "@/components/home/Capabilities";
import Calculator from "@/components/home/Calculator";
import Faq from "@/components/Faq";
import EarlyAccessForm from "@/components/EarlyAccessForm";
import { Words, Lit } from "@/components/Words";
import { Marquee, FinalCta } from "@/components/Blocks";
import { SITE_URL } from "@/lib/site";

const FAQ: [string, string][] = [
  ["How long does setup take?", "Early-access agencies get a setup call. You connect the tools you choose, pick which projects Veylo can see, and it starts organising from there."],
  ["Does Veylo act on its own?", "No. Veylo proposes tasks, reminders and client updates. You approve, edit or reject each one before anything reaches your team or clients."],
  ["What happens to our client data?", "Veylo only reads the projects and channels you connect. Full data handling terms will be published before public launch, and early-access agencies will see them first."],
  ["Which integrations work today?", "None are live yet. Slack, Gmail, Google Drive, Notion, Figma and Google Calendar are planned, and early-access agencies help set the order."],
  ["Do we have to change how we run projects?", "No. Veylo works around your current workflow and tools, and organises what is already there."],
  ["Who can join early access?", "Independent creative agencies of roughly 5 to 20 people with several client projects running at once."],
];
const INTEGRATIONS = [
  ["Slack", "Pick up client threads and internal questions."], ["Gmail", "Read client feedback and draft replies."],
  ["Google Drive", "Track files that are waiting for sign-off."], ["Notion", "Sync tasks into your project boards."],
  ["Figma", "Turn open comments into tasks."], ["Google Calendar", "Know deadlines, shoots and review calls."],
];

export default function Home() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "SoftwareApplication", name: "Veylo", applicationCategory: "BusinessApplication", operatingSystem: "Web", url: SITE_URL, description: "AI operations manager for independent creative agencies." },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Hero />

      <section className="wrap flex flex-wrap items-center gap-x-[72px] gap-y-14 pb-[120px] pt-[140px]">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-[22px]">
          <span className="eyebrow" data-reveal="">The problem</span>
          <Words text={"You started an agency to create. *Not to chase updates.*"} className="h-section !text-[clamp(42px,5vw,72px)] !leading-[.98]" />
          <Lit className="lead max-w-[520px]" text="Feedback lands in email, Slack and calls. Approvals stall in someone's inbox. Nobody is sure who owns the next step, so it comes back to you. The work is fine. The coordination around it is eating your week." />
          <ul data-stagger="" className="m-0 flex list-none flex-col border-t border-line p-0">
            {["Client feedback scattered across five places", "Follow-ups you have to remember to send", "Approvals that quietly miss their date", "Unclear owners, so every question finds the founder"].map((t, i) => (
              <li key={t} className="flex gap-3.5 border-b border-line py-3.5"><span className="serif text-[22px] text-meadow">0{i + 1}</span>{t}</li>
            ))}
          </ul>
        </div>
        <ProblemChips />
      </section>

      <ScrollFilm />

      <section id="product" className="scroll-mt-20 bg-cloud pb-10 pt-[140px]">
        <div className="wrap flex flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
            <div className="flex flex-[1_1_520px] flex-col gap-[18px]">
              <span className="eyebrow" data-reveal="">The solution</span>
              <Words text="Meet your new *operations manager.*" className="h-section" />
            </div>
            <Lit className="lead flex-[1_1_380px]" text="Veylo reads the feedback, threads and updates around your projects, then turns them into clear priorities, assigned tasks and a draft client update. Nothing moves until you approve it." />
          </div>
          <SolutionDemo />
        </div>
      </section>

      <div className="pt-[100px]"><Marquee /></div>

      <section className="bg-cloud pb-[140px] pt-[120px]">
        <div className="wrap flex flex-col gap-10">
          <div className="flex max-w-[760px] flex-col gap-4">
            <span className="eyebrow" data-reveal="">What it does</span>
            <Words text="Four jobs, *one quiet assistant.*" className="h-section !text-[clamp(38px,4.4vw,64px)]" />
          </div>
          <Capabilities />
        </div>
      </section>

      <section id="how" className="bg-forest py-[140px] text-cloud">
        <div className="wrap flex flex-wrap items-stretch gap-x-20 gap-y-14">
          <div data-clip="" className="relative min-h-[520px] min-w-0 flex-[1_1_420px] overflow-clip rounded-[22px]">
            <Image data-parallax="" src="/images/veylo-03-winding-path.webp" alt="Green valley winding into morning fog" fill sizes="(max-width: 900px) 100vw, 45vw" className="object-cover" />
          </div>
          <div className="flex min-w-0 flex-[1_1_480px] flex-col justify-center gap-9">
            <div className="flex flex-col gap-4">
              <span className="eyebrow eyebrow-light" data-reveal="">How it works</span>
              <Words text="From scattered information to *creative flow.*" className="h-section !text-[clamp(40px,4.6vw,68px)]" />
            </div>
            <ol data-stagger="" className="m-0 flex list-none flex-col p-0">
              {[["Connect your workspace.", "Point Veylo at the places client work already lives. You choose which projects and channels it can read."], ["Let Veylo organise the work.", "It sorts feedback by project, spots what is blocked and drafts the next actions, owners and client updates."], ["Review and approve the next actions.", "One short list each morning. Approve, edit or reject. Nothing reaches your team or clients without you."]].map(([h, p], i) => (
                <li key={h} className={`flex gap-6 border-t border-cloud/20 py-6 ${i === 2 ? "border-b" : ""}`}>
                  <span className="serif text-[40px] leading-none text-growth">{i + 1}</span>
                  <span className="flex flex-col gap-1.5"><b className="text-xl font-medium">{h}</b><span className="leading-relaxed text-[#c9d4c6]">{p}</span></span>
                </li>
              ))}
            </ol>
            <Link href="/how-it-works" className="btn-ghost self-start !bg-transparent !text-cloud !border-cloud/30">See the full walkthrough</Link>
          </div>
        </div>
      </section>

      <section className="wrap flex flex-col gap-12 py-[140px]">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <div className="flex flex-[1_1_520px] flex-col gap-4">
            <span className="eyebrow" data-reveal="">A day with Veylo</span>
            <Words text="Tuesday at a twelve-person *branding studio.*" className="h-section !text-[clamp(38px,4.4vw,64px)]" />
          </div>
          <p data-reveal="" className="m-0 flex-[1_1_340px] text-base leading-relaxed text-muted">An illustrative scenario, not a customer story. It shows where the interruptions go.</p>
        </div>
        <div className="flex flex-wrap items-start gap-x-14 gap-y-10">
          <div data-clip="" className="relative aspect-[4/3] min-w-0 flex-[1.2_1_480px] overflow-clip rounded-[22px]">
            <Image data-parallax="" src="/images/veylo-06-human-creativity.webp" alt="A small agency team reviewing printed design work around a table" fill sizes="(max-width: 900px) 100vw, 55vw" className="object-cover" />
          </div>
          <ol data-stagger="" className="m-0 flex min-w-0 flex-[1_1_400px] list-none flex-col p-0">
            {[["08:45", "The briefing is waiting.", "Three things need the founder today. Everything else is moving."], ["11:20", "A client sends notes on a call.", "Veylo turns the transcript into four tasks with owners. Approved in a minute."], ["14:00", "A proof sign-off is two days late.", "A polite reminder is drafted. The founder sends it with one tap."], ["17:30", "Weekly updates go out.", "Each client gets progress, decisions and next steps, reviewed before sending."]].map(([t, b, p], i) => (
              <li key={t} className={`flex gap-5 border-t border-line py-5 ${i === 3 ? "border-b" : ""}`}>
                <span className="w-16 flex-none text-sm font-semibold text-[#5b6a60]">{t}</span>
                <span className="leading-relaxed"><b className="font-semibold">{b}</b> {p}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-mist py-[140px]">
        <div className="wrap flex flex-col gap-14">
          <div className="flex flex-wrap items-center gap-x-[72px] gap-y-12">
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
              <span className="eyebrow" data-reveal="">Benefits</span>
              <Words text="Give your creativity *room to breathe.*" className="h-section !leading-[.98]" />
              <div data-stagger="" className="mt-3 grid grid-cols-2 gap-x-7 gap-y-6">
                {[["Time", "Hours of chasing and status-checking come back to the work."], ["Clarity", "Every project has an owner, a next step and a date."], ["Capacity", "Take on more work without adding a project manager first."], ["Control", "You approve what goes out. Veylo never acts alone."]].map(([h, p]) => (
                  <div key={h} className="flex flex-col gap-1.5 border-t border-[#c9d2c0] pt-3.5"><b className="serif text-[26px] font-normal">{h}</b><span className="text-[15px] leading-normal text-ink-2">{p}</span></div>
                ))}
              </div>
            </div>
            <div data-clip="" className="relative aspect-[4/5] min-w-0 flex-[1_1_440px] overflow-clip rounded-[22px]">
              <Image data-parallax="" src="/images/veylo-05-room-to-grow.webp" alt="Wild grass moving in soft morning light" fill sizes="(max-width: 900px) 100vw, 45vw" className="object-cover" />
            </div>
          </div>
          <Calculator />
        </div>
      </section>

      <section id="integrations" className="wrap flex flex-wrap items-start gap-x-[72px] gap-y-10 pb-[120px] pt-[140px]">
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-[18px]">
          <span className="eyebrow" data-reveal="">Integrations</span>
          <Words text="Built around the tools *you already use.*" className="h-section !text-[clamp(38px,4.4vw,64px)]" />
          <p data-reveal="" className="m-0 text-base leading-relaxed text-muted">These are planned connections. None is live yet. Early-access agencies help decide which come first.</p>
          <Link data-reveal="" href="/integrations" className="btn-ghost self-start">See all planned integrations</Link>
        </div>
        <ul data-stagger="" className="m-0 grid min-w-0 flex-[1.3_1_520px] list-none grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-2.5 p-0">
          {INTEGRATIONS.map(([n, u]) => (
            <li key={n} className="card flex flex-col gap-3 !rounded-[14px] p-[18px]">
              <span className="flex items-center justify-between"><b className="text-[17px] font-semibold">{n}</b><span className="pill bg-[#f1f4ec] text-[11px] font-semibold uppercase tracking-wide text-muted">Planned</span></span>
              <span className="text-sm leading-snug text-muted">{u}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="pricing" className="border-y border-[#e6eae1] bg-white py-[140px]">
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-start gap-x-[72px] gap-y-12 px-[clamp(16px,3vw,40px)]">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-[18px]">
            <span className="eyebrow" data-reveal="">Pricing</span>
            <Words text="Early access, *by invitation.*" className="h-section !text-[clamp(38px,4.4vw,64px)]" />
            <p data-reveal="" className="m-0 text-base leading-relaxed text-muted">Pricing is not set yet. We are opening Veylo to a small group of independent agencies of 5 to 20 people first, and we will share plans with them before anyone else.</p>
            <ul data-stagger="" className="m-0 mt-2 flex list-none flex-col gap-2.5 p-0 text-[15px]">
              {["A setup call with the team", "A say in which integrations come first", "Plans and pricing before public launch"].map((t) => <li key={t} className="flex gap-2.5"><span className="text-meadow" aria-hidden>✓</span>{t}</li>)}
            </ul>
          </div>
          <div data-reveal="" className="min-w-0 flex-[1_1_420px] rounded-[22px] border border-line bg-cloud p-[clamp(24px,3vw,36px)]"><EarlyAccessForm /></div>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1000px] flex-col gap-9 px-[clamp(16px,3vw,40px)] py-[140px]">
        <Words text="Questions, *answered.*" className="h-section !text-[clamp(38px,4.4vw,64px)]" />
        <Faq items={FAQ} />
      </section>

      <FinalCta />
    </>
  );
}
