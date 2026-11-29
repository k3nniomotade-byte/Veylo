import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <main className="relative grid min-h-svh place-items-center overflow-clip px-6 text-center">
      <Image src="/images/veylo-04-above-the-noise.webp" alt="" fill className="object-cover opacity-40" sizes="100vw" />
      <div className="relative flex flex-col items-center gap-5">
        <h1 className="serif m-0 text-[clamp(48px,7vw,96px)] leading-none">This path <em>fades out.</em></h1>
        <p className="m-0 text-lg text-ink-2">The page you were looking for isn&rsquo;t here.</p>
        <Link href="/" className="btn">Back to Veylo</Link>
      </div>
    </main>
  );
}
