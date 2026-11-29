import type { Metadata } from "next";
import { Words } from "@/components/Words";
import { FinalCta } from "@/components/Blocks";
import Vote from "@/components/pages/Vote";

export const metadata: Metadata = {
  title: "Integrations",
  description: "Planned Veylo integrations for creative agencies: Slack, Gmail, Google Drive, Notion, Figma and Google Calendar. None is live yet.",
  alternates: { canonical: "/integrations" },
};

const TOOLS = [
  ["Slack", "Client channels and internal threads you select.", "Spot client requests and questions that need an owner."],
  ["Gmail", "Email threads with the clients you choose.", "Turn feedback into tasks and draft replies for you to send."],
  ["Google Drive", "Files and folders tied to each project.", "Track which files are waiting for sign-off."],
  ["Notion", "Project boards and task databases.", "Put approved tasks straight into your boards."],
  ["Figma", "Comments on the files you link.", "Gather open comments into one list per project."],
  ["Google Calendar", "Deadlines, shoots and review calls.", "Warn you when work and dates collide."],
];

export default function IntegrationsPage() {
  return (
    <>
      <section className="wrap flex flex-wrap items-end gap-x-[72px] gap-y-8 pb-14 pt-24">
        <div className="flex min-w-0 flex-[1.4_1_520px] flex-col gap-5">
          <span className="eyebrow" data-fade="load">Integrations</span>
          <Words as="h1" mode="load" text="Built around the tools *you already use.*" className="serif m-0 text-[clamp(48px,6.6vw,98px)] leading-[.95]" />
        </div>
        <div data-fade="load" className="flex min-w-0 flex-[1_1_340px] flex-col gap-3">
          <p className="m-0 text-[17px] leading-relaxed text-ink-2">Veylo is meant to sit on top of your studio&rsquo;s existing tools, not replace them.</p>
          <p className="m-0 rounded-xl bg-[#fdf0d5] px-4 py-3 text-sm leading-normal text-[#5c3a0b]"><b className="font-semibold">Status:</b> every integration on this page is planned. None is live yet.</p>
        </div>
      </section>
      <section className="wrap pb-[110px]">
        <ul data-stagger="" className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(380px,100%),1fr))] gap-3 p-0">
          {TOOLS.map(([n, r, d]) => (
            <li key={n} className="card flex flex-col gap-3.5 p-6">
              <span className="flex items-center justify-between gap-2.5"><b className="serif text-[32px] font-normal">{n}</b><span className="pill bg-[#f1f4ec] text-[11px] font-semibold uppercase tracking-wide text-muted">Planned</span></span>
              <span className="flex flex-col gap-1 border-t border-[#eef1ea] pt-3"><span className="text-xs font-semibold uppercase tracking-[.06em] text-[#5b6a60]">Would read</span><span className="text-[15px] leading-normal">{r}</span></span>
              <span className="flex flex-col gap-1"><span className="text-xs font-semibold uppercase tracking-[.06em] text-[#5b6a60]">Would help you</span><span className="text-[15px] leading-normal">{d}</span></span>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-mist py-[110px]">
        <div className="wrap flex flex-wrap items-start gap-x-[72px] gap-y-10">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
            <span className="eyebrow" data-reveal="">Help us choose</span>
            <Words text="What should *come first?*" className="h-section !text-[clamp(38px,4.4vw,64px)]" />
            <p data-reveal="" className="m-0 text-base leading-relaxed text-muted">Pick up to three. Early-access agencies set the order we build in.</p>
          </div>
          <div data-reveal="" className="card min-w-0 flex-[1.2_1_460px] p-[clamp(20px,3vw,32px)]"><Vote /></div>
        </div>
      </section>
      <section className="wrap flex flex-col gap-9 py-[110px]">
        <div className="flex max-w-[760px] flex-col gap-4">
          <span className="eyebrow" data-reveal="">Your data, your call</span>
          <Words text="How we are *designing access.*" className="h-section !text-[clamp(38px,4.4vw,64px)]" />
          <p data-reveal="" className="m-0 text-base leading-relaxed text-muted">These are design principles, not certifications. Full data handling terms will be published before public launch.</p>
        </div>
        <div data-stagger="" className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3">
          {[["Only what you connect", "Veylo reads the tools and projects you choose, and nothing else."], ["Ask before acting", "Anything that writes to a tool or reaches a client needs your approval."], ["Easy to disconnect", "Remove a tool or a project at any time from settings."]].map(([h, p]) => (
            <div key={h} className="card flex flex-col gap-2.5 p-6"><b className="serif text-[28px] font-normal">{h}</b><span className="leading-relaxed text-ink-2">{p}</span></div>
          ))}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
