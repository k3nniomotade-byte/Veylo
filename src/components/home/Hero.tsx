import Image from "next/image";
import Link from "next/link";
import { Words } from "../Words";

function Bar({ w, c }: { w: number; c: string }) {
  return <div className="mt-2 h-1.5 rounded bg-[#eef1ea]"><div className="h-full rounded" style={{ width: `${w}%`, background: c }} /></div>;
}

export default function Hero() {
  return (
    <section data-hero="" className="relative min-h-[980px] overflow-clip bg-sky md:min-h-[1060px]">
      <div data-layer="sky" className="absolute inset-0">
        <Image src="/images/veylo-01-open-horizons.webp" alt="" fill priority sizes="100vw" className="object-cover object-[50%_70%]" />
        <video className="motion-video absolute inset-0 size-full object-cover object-[50%_70%]" src="/video/veylo-08-living-landscape.mp4" poster="/video/veylo-08-living-landscape-poster.webp" autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(247,248,244,.6)_0%,rgba(247,248,244,.15)_38%,rgba(247,248,244,0)_60%)]" />
      </div>
      <div className="wrap relative flex flex-col items-center pt-[132px] text-center md:pt-[150px]">
        <span data-fade="load" className="inline-flex items-center gap-2.5 rounded-full border border-forest/10 bg-cloud/80 px-3.5 py-1.5 text-[13px] font-medium">
          <span className="size-[7px] rounded-full bg-meadow" aria-hidden /> AI operations for creative agencies
        </span>
        <Words as="h1" mode="load" text={"More making.\n*Less managing.*"} className="serif mt-[22px] text-[clamp(56px,8.4vw,120px)] leading-[.92]" />
        <p data-fade="load" className="mt-6 max-w-[600px] text-[clamp(17px,1.4vw,19px)] leading-relaxed text-[#2c3b31]">
          Meet the AI operations manager that keeps your creative projects moving, your team aligned and your clients informed, without managing every little detail yourself.
        </p>
        <div data-fade="load" className="mt-7 flex flex-wrap justify-center gap-2.5">
          <Link href="/pricing#apply" className="btn">Get early access <span aria-hidden>→</span></Link>
          <Link href="#product" className="btn-ghost !border-forest/15 !bg-cloud/85">See how it works</Link>
        </div>

        <div data-layer="dash" className="relative mt-14 w-full max-w-[1120px] md:mt-16">
          <div data-fade="load" role="img" aria-label="The Veylo dashboard: today's briefing, actions proposed for approval and project health" className="flex min-h-[520px] overflow-hidden rounded-[18px] border border-forest/10 bg-white text-left shadow-[0_40px_90px_-30px_rgba(20,39,29,.45)] md:min-h-[560px]">
            <div className="hidden w-[210px] flex-none flex-col gap-1 border-r border-[#e6eae1] px-3.5 py-[18px] text-[13px] text-muted md:flex">
              <Image src="/brand/veylo-logo-black.png" alt="" width={1200} height={421} className="mx-2 mb-[18px] mt-0.5 h-4 w-auto self-start" />
              <span className="rounded-lg bg-[#eef4e2] px-2.5 py-2 font-medium text-forest">Today</span>
              <span className="px-2.5 py-2">Projects</span>
              <span className="flex justify-between px-2.5 py-2">Feedback inbox <b className="rounded-full bg-growth px-[7px] font-semibold text-forest">3</b></span>
              <span className="px-2.5 py-2">Approvals</span><span className="px-2.5 py-2">Team</span><span className="px-2.5 py-2">Reports</span>
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-4 p-5 md:px-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3"><span className="serif text-[30px]">Good morning, Ife</span><span className="text-xs text-[#5b6a60]">Tuesday · 5 active projects</span></div>
              <div className="flex flex-wrap gap-3.5">
                <div className="flex flex-[1_1_300px] flex-col gap-2.5 rounded-xl border border-[#e6eae1] p-4">
                  <span className="text-xs font-semibold uppercase tracking-[.06em] text-[#5b6a60]">Needs your attention</span>
                  {[["#C2410C", "Kelp Skincare", " approved homepage v3, with two changes before launch Friday."], ["#B7791F", "Ostra Coffee", " packaging proofs are waiting on you for 2 days."], ["#78954A", "", "Weekly update for Marlow Bikes is drafted and ready to review."]].map(([c, b, t]) => (
                    <div key={t} className="flex items-start gap-2.5 text-sm"><span className="mt-1.5 size-2 flex-none rounded-full" style={{ background: c }} /><span>{b && <b className="font-semibold">{b}</b>}{t}</span></div>
                  ))}
                </div>
                <div className="flex flex-[1_1_260px] flex-col gap-2.5 rounded-xl border border-[#e6eae1] p-4">
                  <span className="text-xs font-semibold uppercase tracking-[.06em] text-[#5b6a60]">Proposed by Veylo</span>
                  {[["Assign Kelp hero copy fix to Ruth", true], ["Remind Ostra about proof sign-off", true], ["Send Marlow weekly update", false]].map(([t, a]) => (
                    <div key={t as string} className="flex items-center justify-between gap-2.5 text-sm"><span>{t}</span><span className={`pill ${a ? "bg-forest text-cloud" : "border border-[#d5dccd]"}`}>{a ? "Approve" : "Review"}</span></div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-2.5">
                {[["Kelp Skincare", 86, "#78954A", "Launch · Fri"], ["Ostra Coffee", 58, "#B7791F", "Waiting on you"], ["Marlow Bikes", 40, "#78954A", "On track"], ["Tidewell report", 24, "#78954A", "On track"]].map(([n, w, c, s]) => (
                  <div key={n as string} className="rounded-xl border border-[#e6eae1] p-3.5"><span className="text-[13px] text-[#5b6a60]">{n}</span><Bar w={w as number} c={c as string} /><span className="mt-2 block text-xs">{s}</span></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div data-layer="fg" className="pointer-events-none absolute -bottom-[30px] left-[-70%] w-[240%] md:-bottom-[150px] md:left-[-2%] md:w-[104%]" aria-hidden="true">
        <Image src="/images/veylo-02-meadow-foreground.webp" alt="" width={2400} height={1340} sizes="104vw" priority className="h-auto w-full" />
      </div>
    </section>
  );
}
