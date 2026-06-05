import { Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { SectionReveal } from "@/components/SectionReveal";
import { Timeline } from "@/components/sections/Timeline";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description: `Bio, experience, skills, and milestones for ${profile.name}.`
};

export default function AboutPage() {
  return (
    <>
      <section className="min-h-screen bg-ink px-6 pb-20 pt-36 text-white md:px-8 md:pt-44">
        <div className="mx-auto grid max-w-[92rem] gap-14 md:grid-cols-[1.05fr_0.95fr] md:items-end">
          <SectionReveal>
            <p className="text-base text-white/45">About</p>
            <h1 className="mt-6 font-display text-[clamp(5rem,14vw,14rem)] font-medium leading-[0.82] tracking-[-0.075em] text-white">
              Designing with intent.
            </h1>
          </SectionReveal>
          <SectionReveal className="space-y-8">
            <p className="max-w-2xl text-[clamp(1.45rem,2.4vw,2.6rem)] leading-[1.18] tracking-[-0.045em] text-white/78">{profile.bio}</p>
            <Link href={profile.resumeUrl} className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-4 text-base font-medium text-white transition hover:bg-white hover:text-ink">
              <Download size={18} />
              Resume placeholder
            </Link>
          </SectionReveal>
        </div>
      </section>

      <section className="bg-ink px-6 py-20 text-white md:px-8 md:py-28">
        <div className="mx-auto grid max-w-[92rem] gap-12 border-t border-white/15 pt-14 md:grid-cols-[0.8fr_1.2fr]">
          <SectionReveal>
            <p className="text-base text-white/45">Experience</p>
            <h2 className="mt-4 font-display text-[clamp(3rem,7vw,7rem)] font-medium leading-none tracking-[-0.06em] text-white">Recent roles</h2>
          </SectionReveal>
          <div className="space-y-4">
            {profile.experience.map((item) => (
              <SectionReveal key={`${item.company}-${item.period}`} className="border-b border-white/15 py-8">
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="text-[clamp(2rem,3vw,3.5rem)] font-medium tracking-[-0.05em] text-white">{item.role}</h3>
                    <p className="mt-1 text-white/55">{item.company}</p>
                  </div>
                  <p className="text-sm uppercase tracking-[0.2em] text-white/45">{item.period}</p>
                </div>
                <p className="mt-5 leading-7 text-white/62">{item.summary}</p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-6 py-20 text-white md:px-8 md:py-28">
        <div className="mx-auto grid max-w-[92rem] gap-12 border-t border-white/15 pt-14 md:grid-cols-[0.8fr_1.2fr]">
          <SectionReveal>
            <p className="text-base text-white/45">Skills</p>
            <h2 className="mt-4 font-display text-[clamp(3rem,7vw,7rem)] font-medium leading-none tracking-[-0.06em] text-white">Tech stack</h2>
          </SectionReveal>
          <SectionReveal className="flex flex-wrap gap-3">
            {[...profile.skills, ...profile.tools].map((item) => (
              <span key={item} className="rounded-full border border-white/15 px-6 py-4 text-lg text-white/70 transition hover:bg-white hover:text-ink">{item}</span>
            ))}
          </SectionReveal>
        </div>
      </section>

      <Timeline />
    </>
  );
}
