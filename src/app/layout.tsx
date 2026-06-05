import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { IntroLoader } from "@/components/IntroLoader";
import { MotionStage } from "@/components/MotionStage";
import { PageTransition } from "@/components/PageTransition";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SmoothScroll } from "@/components/SmoothScroll";
import { profile } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sudeep-portfolio.vercel.app"),
  title: {
    default: `${profile.name} | ${profile.role}`,
    template: `%s | ${profile.name}`
  },
  description: profile.shortBio,
  keywords: ["portfolio", "frontend developer", "Next.js", "TypeScript", "creative developer"],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} | ${profile.role}`,
    description: profile.shortBio,
    url: "https://sudeep-portfolio.vercel.app",
    siteName: `${profile.name} Portfolio`,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${profile.role}`,
    description: profile.shortBio
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-acid focus:px-4 focus:py-2 focus:font-semibold focus:text-ink">
          Skip to content
        </a>
        <SmoothScroll />
        <IntroLoader />
        <ScrollProgress />
        <MotionStage />
        <div className="grain" aria-hidden="true" />
        <Header />
        <main id="main">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
