import Image from "next/image";
import Link from "next/link";
import { Words } from "./Words";

export function Marquee() {
  const outline = { color: "transparent", WebkitTextStroke: "1px #14271D" } as const;
  return (
    <section aria-hidden="true" className="overflow-clip border-y border-line bg-cloud py-14">
      <div data-marquee="" className="serif whitespace-nowrap text-[clamp(64px,9vw,140px)] leading-[1.05]">
        More making <em className="text-meadow">·</em> <span style={outline}>Less managing</span> <em className="text-meadow">·</em> Room to create{" "}
        <em className="text-meadow">·</em> <span style={outline}>Intelligence in flow</span> <em className="text-meadow">·</em> More making{" "}
        <em className="text-meadow">·</em> <span style={outline}>Less managing</span>
      </div>
      <div data-marquee="rev" className="serif mt-2 whitespace-nowrap text-[clamp(40px,5vw,76px)] leading-[1.1] text-muted">
        <em>Room to create</em> · client feedback · approvals · follow-ups · <em>Room to create</em> · project updates · deadlines · <em>Room to create</em> · client feedback · approvals
      </div>
    </section>
  );
}

export function FinalCta({ title = "Make more room *for what matters.*", line = "Let Veylo handle the coordination so your team can focus on creating exceptional work." }: { title?: string; line?: string }) {
  return (
    <section className="relative flex min-h-[680px] items-center justify-center overflow-clip text-center">
      <Image data-parallax="" src="/images/veylo-07-new-beginning.webp" alt="" fill sizes="100vw" className="object-cover object-[50%_70%]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(247,248,244,.8),rgba(247,248,244,.25)_60%,rgba(247,248,244,0))]" />
      <div className="relative -mt-32 flex max-w-[860px] flex-col items-center gap-5 px-4">
        <Words text={title} className="serif m-0 text-[clamp(46px,6.2vw,96px)] leading-[.95]" />
        <p data-reveal="" className="m-0 max-w-[540px] text-lg leading-relaxed text-[#2c3b31]">{line}</p>
        <div data-reveal="" className="flex flex-wrap justify-center gap-2.5">
          <Link href="/pricing#apply" className="btn">Get early access <span aria-hidden>→</span></Link>
          <Link href="/dashboard" className="btn-ghost">Try the demo dashboard</Link>
        </div>
      </div>
    </section>
  );
}

export function Dot({ c }: { c: string }) {
  return <span aria-hidden className="mt-1.5 size-[9px] flex-none rounded-full" style={{ background: c }} />;
}
export const C = { red: "#C2410C", amber: "#B7791F", green: "#78954A" };

export function MockRow({ a, b, c, col }: { a: string; b: string; c: string; col: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-3.5 gap-y-2 rounded-xl border border-[#e6eae1] px-4 py-3">
      <span className="flex flex-[1_1_220px] gap-3"><Dot c={col} /><span className="flex flex-col gap-0.5"><b className="text-[15px] font-semibold">{a}</b><span className="text-sm text-muted">{b}</span></span></span>
      <span className="pill border border-[#d5dccd]">{c}</span>
    </div>
  );
}
