"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * One place for the site's scroll choreography. Elements opt in with data attributes,
 * so content stays readable without JavaScript and with reduced motion.
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s);

      gsap.to("[data-progress]", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

      q("[data-words='load']").forEach((el) => {
        gsap.fromTo(el.querySelectorAll(".w > span"), { yPercent: 112, y: 0, rotate: 5 }, { yPercent: 0, y: 0, rotate: 0, duration: 1.15, ease: "power4.out", stagger: 0.06, delay: 0.1 });
      });
      q("[data-fade='load']").forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.35 + i * 0.08 });
      });
      q("[data-words='scroll']").forEach((el) => {
        gsap.fromTo(el.querySelectorAll(".w > span"), { yPercent: 112, y: 0, rotate: 5 }, {
          yPercent: 0, y: 0, rotate: 0, duration: 1.05, ease: "power4.out", stagger: 0.035,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      q("[data-reveal]").forEach((el) => {
        gsap.from(el, { y: 52, opacity: 0, filter: "blur(6px)", duration: 1.1, ease: "power3.out", clearProps: "filter", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });
      q("[data-stagger]").forEach((el) => {
        gsap.from(el.children, {
          y: 64, opacity: 0, rotateX: 14, transformPerspective: 900, duration: 1, ease: "power3.out", stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });
      q("[data-slide]").forEach((el) => {
        const dir = el.dataset.slide === "left" ? -1 : 1;
        gsap.from(el, { x: 90 * dir, rotate: 2 * dir, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 86%", once: true } });
      });
      q("[data-clip]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(16% 9% 16% 9% round 32px)" }, {
          clipPath: "inset(0% 0% 0% 0% round 22px)", ease: "none",
          scrollTrigger: { trigger: el, start: "top 95%", end: "top 40%", scrub: 0.6 },
        });
      });
      q("[data-parallax]").forEach((el) => {
        gsap.fromTo(el, { yPercent: -5, scale: 1.16 }, {
          yPercent: 5, scale: 1.16, ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      q("[data-hero-zoom]").forEach((el) => {
        gsap.to(el, { scale: 1.14, y: 90, ease: "none", scrollTrigger: { trigger: el.parentElement ?? el, start: "top top", end: "+=900", scrub: true } });
      });
      const hero = document.querySelector("[data-hero]");
      if (hero) {
        const st = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-layer='sky']", { y: 60, scale: 1.06, ease: "none", scrollTrigger: st });
        gsap.to("[data-layer='dash']", { y: -40, ease: "none", scrollTrigger: st });
        gsap.to("[data-layer='fg']", { y: -130, ease: "none", scrollTrigger: st });
      }
      q("[data-marquee]").forEach((el) => {
        const rev = el.dataset.marquee === "rev";
        gsap.fromTo(el, { xPercent: rev ? -38 : 2 }, { xPercent: rev ? 2 : -38, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
      q("[data-lit]").forEach((el) => {
        gsap.fromTo(el.querySelectorAll(".lw"), { opacity: 0.16 }, {
          opacity: 1, ease: "none", stagger: 0.05,
          scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 50%", scrub: true },
        });
      });
      q("[data-big]").forEach((el) => {
        gsap.fromTo(el, { yPercent: 40, scale: 0.9, opacity: 0.15 }, {
          yPercent: 0, scale: 1, opacity: 1, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: true },
        });
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = window.setTimeout(refresh, 600);
    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(t);
      mm.revert();
    };
  }, [pathname]);

  return <div data-progress aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-meadow motion-reduce:hidden" />;
}
