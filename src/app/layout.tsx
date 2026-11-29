import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Veylo · More making. Less managing.", template: "%s · Veylo" },
  description: "Veylo is the AI operations manager for independent creative agencies. It keeps client projects moving, your team aligned and clients informed, so founders can get back to creating.",
  applicationName: "Veylo",
  openGraph: { type: "website", siteName: "Veylo", locale: "en", url: "/" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#F7F8F4", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
