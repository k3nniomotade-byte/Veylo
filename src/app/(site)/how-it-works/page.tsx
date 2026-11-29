import type { Metadata } from "next";
import Image from "next/image";
import { Words } from "@/components/Words";
import { Marquee, FinalCta } from "@/components/Blocks";
import Stepper from "@/components/pages/Stepper";

export const metadata: Metadata = {
  title: "How it works",
  description: "Connect the tools you choose, let Veylo organise the work into priorities and tasks, then review and approve the next actions. Nothing is sent without you.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowPage() {
  return (
    <>
      <section className="relative flex min-h-[640px] items-end overflow-clip">
        <Image data-hero-zoom="" src="/images/veylo-03-winding-path.webp" alt="A green valley winding into morning fog" fill priority sizes="100vw" className="object-cover object-[50%_40%]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,39,29,.05),rgba(20,39,29,.65))]" />
        <div className="wrap relative flex w-full flex-col gap-[18px] pb-[72px] text-cloud">
          <span className="eyebrow eyebrow-light" data-fade="load">How it works</span>
          <Words as="h1" mode="load" text="From scattered information to *creative flow.*" className="serif m-0 max-w-[980px] text-[clamp(50px,7vw,104px)] leading-[.94]" />
          <p data-fade="load" className="m-0 max-w-[600px] text-[19px] leading-relaxed text-[#e3eadf]">Three stages. You connect, Veylo organises, you approve. Here is what each one looks like.</p>
        </div>
      </section>
      <section className="wrap py-[110px]"><Stepper /></section>
      <Marquee />
      <section className="bg-mist py-[110px]">
        <div className="wrap flex flex-wrap gap-x-[72px] gap-y-12">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
            <span className="eyebrow" data-reveal="">Early access</span>
            <Words text="Your first *two weeks.*" className="h-section !text-[clamp(38px,4.4vw,64px)]" />
            <p data-reveal="" className="m-0 text-base leading-relaxed text-muted">The planned onboarding for early-access agencies. Details may change as we learn from the first studios.</p>
          </div>
          <ol data-stagger="" className="m-0 flex min-w-0 flex-[1.3_1_480px] list-none flex-col p-0">
            {[["Day 1", "Setup call.", "We connect the tools you choose and pick the projects Veylo can see."], ["Days 2–5", "Quiet mode.", "Veylo organises in the background and you check its proposals against what you would have done."], ["Week 2", "Daily briefing.", "One short list each morning. Approve, edit or reject."], ["After", "A check-in.", "We review what saved you time and what didn't, and adjust."]].map(([d, b, p], i) => (
              <li key={d} className={`flex gap-6 border-t border-[#c9d2c0] py-[22px] ${i === 3 ? "border-b" : ""}`}>
                <span className="w-[90px] flex-none font-semibold text-muted">{d}</span>
                <span className="leading-relaxed"><b className="font-semibold">{b}</b> {p}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <FinalCta title="Ready when *you are.*" line="Join early access and set Veylo up around the way your studio already works." />
    </>
  );
}
