"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FRAMES = 72;
/* Frames are packed 12 per sheet (4 x 3 grid of 1280 x 720) to keep the file count low. */
const PER = 12, COLS = 4, FW = 1280, FH = 720, SHEETS = FRAMES / PER;
const sheetSrc = (n: number) => `/frames/sheet_${n + 1}.webp`;
const PHASES = [
  ["Before", "Forty threads. Six clients. One founder holding it together."],
  ["Then", "Veylo reads the noise and finds what matters."],
  ["Now", "Clear priorities. Room to create."],
];

/** The "Into the Open" sequence, drawn frame by frame as you scroll. Static image when motion is reduced. */
export default function ScrollFilm() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [p, setP] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    if (mq.matches || !section.current || !canvas.current) return;
    const cv = canvas.current, ctx = cv.getContext("2d");
    const imgs: HTMLImageElement[] = [];
    let loaded = false, last = -1, want = 0;

    const draw = (i: number) => {
      const img = imgs[Math.floor(i / PER)];
      if (!ctx || !img || !img.complete || !img.naturalWidth) return;
      const k = i % PER, sx = (k % COLS) * FW, sy = Math.floor(k / COLS) * FH;
      const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(window.devicePixelRatio || 1, 2);
      if (cv.width !== Math.round(w * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
      const s = Math.max(cv.width / FW, cv.height / FH);
      const iw = FW * s, ih = FH * s;
      ctx.drawImage(img, sx, sy, FW, FH, (cv.width - iw) / 2, (cv.height - ih) / 2, iw, ih);
      last = i;
    };
    const load = () => {
      if (loaded) return; loaded = true;
      for (let n = 0; n < SHEETS; n++) {
        const im = new window.Image(); im.decoding = "async"; im.src = sheetSrc(n);
        im.onload = () => { if (Math.floor(want / PER) === n) draw(want); };
        imgs.push(im);
      }
    };
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && load(), { rootMargin: "1200px 0px" });
    io.observe(section.current);

    const st = ScrollTrigger.create({
      trigger: section.current, start: "top top", end: "bottom bottom", scrub: 0.4,
      onUpdate: (self) => {
        const i = Math.min(FRAMES - 1, Math.round(self.progress * (FRAMES - 1)));
        want = i; if (i !== last) draw(i);
        setP(Math.round(self.progress * 100) / 100);
      },
    });
    const onResize = () => { last = -1; draw(want); };
    window.addEventListener("resize", onResize);
    return () => { io.disconnect(); st.kill(); window.removeEventListener("resize", onResize); };
  }, []);

  const ph = PHASES[p < 0.33 ? 0 : p < 0.7 ? 1 : 2];
  return (
    <section ref={section} aria-label="From noise to clarity" className={reduced ? "relative" : "relative h-[260vh]"}>
      <div className={`${reduced ? "relative h-[80svh]" : "sticky top-0 h-svh"} min-h-[560px] overflow-clip bg-forest`}>
        <Image src={reduced ? "/images/veylo-04-above-the-noise.webp" : "/video/veylo-09-into-the-open-poster.webp"} alt={reduced ? "Morning fog lifting off green hills" : ""} fill sizes="100vw" className="object-cover" />
        {!reduced && <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full" />}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,39,29,.55),rgba(20,39,29,.15)_45%,rgba(20,39,29,.55))]" />
        <div className="wrap relative flex h-full max-w-[1100px] flex-col items-center justify-center gap-[18px] text-center text-cloud">
          <span className="text-[13px] font-semibold uppercase tracking-[.08em] opacity-85">{reduced ? "Now" : ph[0]}</span>
          <p key={reduced ? "r" : ph[1]} className="fade-up serif m-0 max-w-[900px] text-[clamp(40px,5.6vw,84px)] leading-none" aria-live="polite">{reduced ? PHASES[2][1] : ph[1]}</p>
          {!reduced && <div className="mt-5 h-0.5 w-[180px] rounded bg-cloud/25"><div className="h-full rounded bg-growth" style={{ width: `${Math.round(p * 100)}%` }} /></div>}
        </div>
      </div>
    </section>
  );
}
