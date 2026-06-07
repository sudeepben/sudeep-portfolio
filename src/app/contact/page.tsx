import { ArrowUpRight, Mail, Send } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { MagneticLink } from "@/components/MagneticLink";
import { SectionReveal } from "@/components/SectionReveal";
import { SocialIcon } from "@/components/SocialIcon";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${profile.name} for frontend, portfolio, and product interface work.`
};

export default function ContactPage() {
  const mailto = `mailto:${profile.email}?subject=Project%20inquiry&body=Hi%20${encodeURIComponent(profile.name)},%0D%0A%0D%0AI%27d%20like%20to%20talk%20about...`;

  return (
    <>
      <section className="relative min-h-screen overflow-hidden bg-ink px-6 pb-20 pt-36 text-white md:px-8 md:pt-44">
        <div className="mx-auto grid max-w-[92rem] gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <SectionReveal>
            <p className="text-base text-white/45">Connect with me</p>
            <h1 className="mt-6 font-display text-[clamp(5rem,14vw,14rem)] font-medium leading-[0.82] tracking-[-0.075em] text-white">
              Connect with me.
            </h1>
          </SectionReveal>

          <SectionReveal className="border-t border-white/15 pt-8">
            <p className="text-[clamp(1.45rem,2.3vw,2.4rem)] leading-[1.18] tracking-[-0.04em] text-white/72">
              Send a concise note with your goal, timeline, and any references. I&apos;ll reply with next steps.
            </p>
            <MagneticLink href={mailto} className="mt-7 inline-flex items-center gap-3 rounded-full bg-acid px-6 py-4 font-bold text-ink">
              <Mail size={18} />
              {profile.email}
            </MagneticLink>

            <form action={mailto} className="mt-9 grid gap-4">
              <label className="grid gap-2 text-sm text-white/55">
                Your note
                <textarea name="body" rows={5} className="min-h-36 rounded-[8px] border border-white/12 bg-ink px-4 py-3 text-white outline-none transition focus:border-acid" placeholder="Tell me what you are building..." />
              </label>
              <button type="submit" className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-ink">
                <Send size={16} />
                Open email draft
              </button>
            </form>
          </SectionReveal>
        </div>
      </section>

      <section className="bg-ink px-6 pb-24 text-white md:px-8 md:pb-32">
        <div className="mx-auto grid max-w-[92rem] gap-4 md:grid-cols-5">
          {profile.socials.map((social) => (
            <Link key={social.label} href={social.href} className="group rounded-[8px] border border-white/12 bg-white/[0.035] p-6 transition hover:border-acid">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-3 text-xl font-bold text-white">
                  <SocialIcon label={social.label} />
                  {social.label}
                </span>
                <ArrowUpRight className="transition group-hover:-translate-y-1 group-hover:translate-x-1" />
              </div>
              <p className="mt-8 break-words text-sm text-white/45">{social.href.replace("https://", "")}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
