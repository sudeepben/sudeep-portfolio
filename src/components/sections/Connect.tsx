import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";
import { MagneticLink } from "@/components/MagneticLink";
import { SectionReveal } from "@/components/SectionReveal";
import { SocialIcon } from "@/components/SocialIcon";
import { profile } from "@/data/profile";

export function Connect() {
  return (
    <section className="curtain-section bg-ink px-5 py-24 text-white md:px-8 md:py-36">
      <SectionReveal className="mx-auto max-w-[92rem] border-t border-white/15 pt-16">
        <div className="grid gap-12 md:grid-cols-[1.08fr_0.92fr] md:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-white/45">Connect with me</p>
            <h2 className="mt-5 font-display text-[clamp(4rem,11vw,11rem)] font-medium leading-[0.86] tracking-[-0.06em] text-white">
              Let&apos;s work<br />together
            </h2>
          </div>
          <div className="space-y-6">
            <p className="text-lg leading-8 text-white/62">
              Have a product idea, portfolio refresh, or motion-heavy web experience in mind? Send the brief and I&apos;ll reply.
            </p>
            <MagneticLink href={`mailto:${profile.email}`} className="inline-flex size-44 items-center justify-center rounded-full bg-[#ff7a2f] text-center font-bold text-white shadow-[0_24px_80px_rgba(255,122,47,0.22)] hover:scale-105">
              <Mail size={19} />
              Get in touch
            </MagneticLink>
            <div className="flex flex-wrap gap-3">
              <Link href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm text-white/75 transition hover:bg-white hover:text-ink">
                {profile.email}
                <ArrowUpRight size={14} />
              </Link>
              {profile.socials.map((social) => (
                <Link key={social.label} href={social.href} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm text-white/75 transition hover:bg-white hover:text-ink">
                  <SocialIcon label={social.label} size={16} />
                  {social.label}
                  <ArrowUpRight size={14} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
