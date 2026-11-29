import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SignInForm from "@/components/pages/SignInForm";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your Veylo agency workspace. Accounts open with early access.",
  alternates: { canonical: "/sign-in" },
  robots: { index: false },
};

export default function SignInPage() {
  return (
    <div className="flex min-h-svh flex-wrap">
      <main className="flex min-w-0 flex-[1_1_480px] flex-col gap-10 px-[clamp(20px,5vw,72px)] py-7">
        <Link href="/" aria-label="Veylo home" className="flex min-h-11 items-center self-start">
          <Image src="/brand/veylo-logo-black.png" alt="Veylo" width={1200} height={421} priority className="h-[26px] w-auto" />
        </Link>
        <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center gap-[22px]">
          <h1 className="serif fade-up m-0 text-[clamp(44px,4.6vw,64px)] leading-[.98]">Welcome <em>back.</em></h1>
          <p className="m-0 text-base leading-relaxed text-ink-2">Sign in to your agency workspace.</p>
          <SignInForm />
          <span className="text-sm text-muted">New to Veylo? <Link href="/pricing#apply" className="underline">Request early access</Link></span>
        </div>
        <span className="text-[13px] text-[#5b6a60]">© {new Date().getFullYear()} Veylo · Demonstration site</span>
      </main>
      <div className="relative hidden min-h-svh min-w-0 flex-[1_1_520px] overflow-clip md:block">
        <Image src="/images/veylo-05-room-to-grow.webp" alt="Wild grass moving in soft morning light" fill priority sizes="50vw" className="object-cover motion-safe:animate-[zoomIn_1.8s_cubic-bezier(.2,.8,.2,1)_both]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,39,29,0)_40%,rgba(20,39,29,.6))]" />
        <p className="serif absolute inset-x-[clamp(24px,5vw,64px)] bottom-[clamp(24px,6vw,72px)] m-0 text-[clamp(36px,3.6vw,56px)] leading-none text-cloud">More making. <em>Less managing.</em></p>
      </div>
    </div>
  );
}
