"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { href: "/product", label: "Product" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/integrations", label: "Integrations" },
  { href: "/pricing", label: "Pricing" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overHero = pathname === "/";

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const solid = scrolled || !overHero || open;
  return (
    <header
      className={`${overHero ? "fixed" : "sticky"} inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${solid ? "border-forest/10 bg-cloud/90 backdrop-blur-md" : "border-transparent bg-transparent"}`}
    >
      <div className="wrap flex items-center justify-between gap-4 py-3.5">
        <Link href="/" aria-label="Veylo home" className="flex min-h-11 items-center">
          <Image src="/brand/veylo-logo-black.png" alt="Veylo" width={1200} height={421} priority className="h-[26px] w-auto" />
        </Link>
        <nav aria-label="Main" className="hidden gap-8 text-[15px] font-medium md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined}
              className={`no-underline transition-colors hover:text-meadow ${pathname === n.href ? "border-b border-forest pb-0.5" : ""}`}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/sign-in" className="hidden min-h-11 items-center px-3.5 text-[15px] font-medium no-underline md:inline-flex">Sign in</Link>
          <Link href="/pricing#apply" className="btn !min-h-11 !px-[18px]">Get early access</Link>
          <button type="button" className="grid size-11 place-items-center rounded-full border border-forest/15 md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="fade-up wrap flex h-[calc(100svh-72px)] flex-col gap-1 bg-cloud pb-8 pt-4 md:hidden">
          {[{ href: "/", label: "Home" }, ...NAV, { href: "/sign-in", label: "Sign in" }].map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="serif border-b border-line py-4 text-[40px] leading-none no-underline">{n.label}</Link>
          ))}
          <Link href="/dashboard" onClick={() => setOpen(false)} className="btn-ghost mt-6">Try the demo dashboard</Link>
        </nav>
      )}
    </header>
  );
}
