import Image from "next/image";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="overflow-clip bg-forest text-[#c9d4c6]">
      <div className="wrap flex flex-col gap-12 pb-9 pt-[72px]">
        <div className="flex flex-wrap justify-between gap-8">
          <div className="flex max-w-[340px] flex-col gap-3.5">
            <Image src="/brand/veylo-logo-white.png" alt="Veylo" width={1200} height={421} className="h-[30px] w-auto self-start" />
            <p className="m-0 text-[15px] leading-relaxed">The AI operations manager for independent creative agencies. More making. Less managing.</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-14 text-[15px]">
            <div className="flex flex-col gap-2.5">
              <span className="font-medium text-cloud">Product</span>
              <Link href="/product" className="no-underline hover:text-cloud">Overview</Link>
              <Link href="/how-it-works" className="no-underline hover:text-cloud">How it works</Link>
              <Link href="/dashboard" className="no-underline hover:text-cloud">Demo dashboard</Link>
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="font-medium text-cloud">Company</span>
              <Link href="/integrations" className="no-underline hover:text-cloud">Integrations</Link>
              <Link href="/pricing" className="no-underline hover:text-cloud">Early access</Link>
              <Link href="/sign-in" className="no-underline hover:text-cloud">Sign in</Link>
            </div>
          </nav>
        </div>
        <Image data-big="" src="/brand/veylo-logo-white.png" alt="" aria-hidden width={1200} height={421} className="-mb-2 mt-2 h-auto w-full" sizes="(max-width: 1320px) 100vw, 1240px" />
        <div className="flex flex-wrap justify-between gap-3 border-t border-cloud/15 pt-6 text-[13px]">
          <span>© {new Date().getFullYear()} Veylo</span>
          <span>Demonstration site. Integrations shown are planned, not live.</span>
        </div>
      </div>
    </footer>
  );
}
