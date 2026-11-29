import type { Metadata } from "next";
import Image from "next/image";
import { Words } from "@/components/Words";
import Faq from "@/components/Faq";
import FitCheck from "@/components/pages/FitCheck";
import EarlyAccessForm from "@/components/EarlyAccessForm";

export const metadata: Metadata = {
  title: "Pricing and early access",
  description: "Veylo is opening to a small group of independent creative agencies first. Pricing is not set yet; early-access agencies see plans before anyone else.",
  alternates: { canonical: "/pricing" },
};

const FAQ: [string, string][] = [
  ["When will pricing be announced?", "Early-access agencies will see plans first, before public launch. There is no fixed date yet."],
  ["Do we need to change our tools?", "No. Veylo is designed to work on top of the tools you already use. Integrations are planned, not live yet."],
  ["How many agencies are you taking?", "A small group to start, so each studio gets a proper setup call."],
  ["Can we leave early access?", "Yes, at any time. Just tell us."],
];

export default function PricingPage() {
  return (
    <>
      <section className="relative overflow-clip">
        <Image data-hero-zoom="" src="/images/veylo-01-open-horizons.webp" alt="" fill priority sizes="100vw" className="object-cover object-[50%_75%]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(247,248,244,.88),rgba(247,248,244,.55)_65%,rgba(247,248,244,.1))]" />
        <div className="wrap relative flex flex-col items-center gap-5 pb-[150px] pt-[110px] text-center">
          <span className="eyebrow" data-fade="load">Pricing</span>
          <Words as="h1" mode="load" text="Early access, *by invitation.*" className="serif m-0 text-[clamp(52px,7.4vw,110px)] leading-[.92]" />
          <p data-fade="load" className="m-0 max-w-[620px] text-[19px] leading-relaxed text-[#2c3b31]">Pricing is not set yet. Veylo is opening to a small group of independent agencies first, and they will see plans before anyone else.</p>
        </div>
      </section>
      <section className="wrap flex flex-wrap items-start gap-x-16 gap-y-10 py-[100px]">
        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-4">
          <span className="eyebrow" data-reveal="">Is it a fit?</span>
          <Words text="Three quick *questions.*" className="h-section !text-[clamp(36px,4vw,58px)]" />
          <p data-reveal="" className="m-0 text-base leading-relaxed text-muted">Veylo is built for one kind of studio. See if yours is it.</p>
        </div>
        <div data-reveal="" className="card min-w-0 flex-[1.4_1_520px] p-[clamp(20px,3vw,32px)]"><FitCheck /></div>
      </section>
      <section className="bg-forest py-[110px] text-cloud">
        <div className="wrap flex flex-wrap items-start gap-x-[72px] gap-y-12">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-[22px]">
            <span className="eyebrow eyebrow-light" data-reveal="">What early access includes</span>
            <ul data-stagger="" className="m-0 flex list-none flex-col p-0">
              {[["A setup call", "We set Veylo up around your projects and tools with you."], ["A say in the roadmap", "Your feedback decides which integrations come first."], ["Plans before launch", "You see pricing before it is public."]].map(([h, p], i) => (
                <li key={h} className={`flex flex-col gap-1 border-t border-cloud/20 py-5 ${i === 2 ? "border-b" : ""}`}><b className="serif text-[28px] font-normal">{h}</b><span className="leading-relaxed text-[#c9d4c6]">{p}</span></li>
              ))}
            </ul>
          </div>
          <div id="apply" data-reveal="" className="min-w-0 flex-[1_1_440px] scroll-mt-24 rounded-[22px] bg-cloud p-[clamp(22px,3vw,36px)] text-forest"><EarlyAccessForm /></div>
        </div>
      </section>
      <section className="mx-auto flex max-w-[1000px] flex-col gap-8 px-[clamp(16px,3vw,40px)] py-[110px]">
        <Words text="Early access *questions.*" className="h-section !text-[clamp(36px,4vw,58px)]" />
        <Faq items={FAQ} />
      </section>
    </>
  );
}
