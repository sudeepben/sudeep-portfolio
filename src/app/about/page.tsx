import { BarChart3, Bot, Brain, Database, Download } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionReveal } from "@/components/SectionReveal";
import { WhereShowUp } from "@/components/sections/WhereShowUp";
import { certifications, education } from "@/data/about";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description: `Bio, experience, education, and credentials for ${profile.name}.`
};

export default function AboutPage() {
  return (
    <>
      <section className="min-h-screen bg-ink px-6 pb-20 pt-36 text-white md:px-8 md:pt-44">
        <div className="mx-auto grid max-w-[92rem] gap-14 md:grid-cols-[1.05fr_0.95fr] md:items-end">
          <SectionReveal>
            <p className="text-base text-white/45">About</p>
            <h1 className="mt-6 font-display text-[clamp(3.3rem,7.5vw,7.5rem)] font-medium leading-[0.94] tracking-[-0.055em] text-white">
              {profile.tagline}
            </h1>
          </SectionReveal>
          <SectionReveal className="space-y-7">
            <p className="max-w-2xl text-[clamp(1.35rem,2.15vw,2.35rem)] leading-[1.2] tracking-[-0.04em] text-white/78">
              {profile.bio}
            </p>
            <p className="max-w-2xl text-xl leading-8 text-white/62">{profile.story}</p>
            <Link href={profile.resumeUrl} className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-4 text-base font-medium text-white transition hover:bg-white hover:text-ink">
              <Download size={18} />
              Resume placeholder
            </Link>
          </SectionReveal>
        </div>
      </section>

      <section className="bg-ink px-6 py-20 text-white md:px-8 md:py-28">
        <div className="mx-auto grid max-w-[92rem] gap-12 border-t border-white/15 pt-14 md:grid-cols-[0.75fr_1.25fr]">
          <SectionReveal>
            <p className="text-sm uppercase tracking-[0.28em] text-white/45">Experience</p>
            <h2 className="mt-4 font-display text-[clamp(2.6rem,5.6vw,5.6rem)] font-medium leading-none tracking-[-0.055em] text-white">
              Where I&apos;ve contributed.
            </h2>
            <p className="mt-5 text-white/50">Real teams, real data, real impact.</p>
          </SectionReveal>
          <div className="space-y-6">
            {profile.experience.map((item) => (
              <SectionReveal key={`${item.company}-${item.period}`} className="rounded-[8px] border border-white/15 bg-white/[0.035] p-6 md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="flex gap-4">
                    <CompanyLogo company={item.company} />
                    <div>
                      <h3 className="text-[clamp(1.8rem,3vw,3rem)] font-medium tracking-[-0.05em] text-white">{item.role}</h3>
                      <p className="mt-1 text-[#ff9a62]">{item.company}</p>
                    </div>
                  </div>
                  <p className="text-sm leading-6 text-white/45 md:text-right">
                    {item.period}<br />{item.location}
                  </p>
                </div>
                <ul className="mt-7 space-y-3">
                  {item.summary.map((point) => (
                    <li key={point} className="flex gap-3 leading-7 text-white/62">
                      <span className="mt-3 size-1.5 shrink-0 rounded-full bg-[#ff7a2f]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-6 py-20 text-white md:px-8 md:py-28">
        <div className="mx-auto max-w-[92rem] border-t border-white/15 pt-14">
          <SectionReveal className="mb-12">
            <p className="text-sm uppercase tracking-[0.28em] text-white/45">Education</p>
            <h2 className="mt-4 font-display text-[clamp(2.6rem,5.6vw,5.6rem)] font-medium leading-none tracking-[-0.055em] text-white">
              Where I studied.
            </h2>
            <p className="mt-5 text-xl text-white/58">From India to Colorado, two degrees, one direction.</p>
          </SectionReveal>
          <div className="grid gap-5">
            {education.map((item) => (
              <SectionReveal key={item.degree} className="rounded-[8px] border border-white/15 bg-white/[0.035] p-6 md:p-8">
                <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                  <div className="flex gap-5">
                    <LogoBox src={item.logo} />
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-[clamp(1.8rem,3vw,3rem)] font-medium tracking-[-0.05em]">{item.degree}</h3>
                        {item.status ? (
                          <span className="rounded-full border border-[#ff7a2f]/35 px-3 py-1 text-xs text-[#ff9a62]">{item.status}</span>
                        ) : null}
                      </div>
                      <p className="mt-2 text-xl text-[#ff9a62]">{item.school}</p>
                      {item.gpa ? <p className="mt-8 text-3xl font-medium text-white">GPA {item.gpa}</p> : null}
                    </div>
                  </div>
                  <p className="text-white/45 md:text-right">
                    {item.period}<br />{item.location}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-6 py-20 text-white md:px-8 md:py-28">
        <div className="mx-auto max-w-[92rem] border-t border-white/15 pt-14">
          <SectionReveal className="mb-12">
            <p className="text-sm uppercase tracking-[0.28em] text-white/45">Certifications</p>
            <h2 className="mt-4 font-display text-[clamp(2.6rem,5.6vw,5.6rem)] font-medium leading-none tracking-[-0.055em] text-white">
              Credentials earned.
            </h2>
            <p className="mt-5 text-xl text-white/58">Continuous learning through recognized programs and platforms.</p>
          </SectionReveal>
          <div className="grid gap-5 md:grid-cols-2">
            {certifications.map((item) => (
              <SectionReveal key={item.title} className="rounded-[8px] border border-white/15 bg-white/[0.035] p-6">
                <div className="flex items-start justify-between gap-5">
                  <div className="flex gap-4">
                    <LogoBox src={item.logo} />
                    <div>
                      <h3 className="text-2xl font-medium tracking-[-0.04em]">{item.title}</h3>
                      <p className="mt-2 text-[#ff9a62]">{item.issuer}</p>
                    </div>
                  </div>
                  <p className="shrink-0 text-sm text-white/45">{item.date}</p>
                </div>
                {item.certificate ? (
                  <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-[8px] border border-white/10 bg-white">
                    <Image src={item.certificate} alt={`${item.title} certificate`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  </div>
                ) : null}
                <div className="mt-7 flex flex-wrap gap-2">
                  {item.skills.map((skill) => (
                    <span key={skill} className="rounded-full border border-white/15 px-3 py-1 text-sm text-white/55">
                      {skill}
                    </span>
                  ))}
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-6 py-20 text-white md:px-8 md:py-28">
        <div className="mx-auto grid max-w-[92rem] gap-12 border-t border-white/15 pt-14 md:grid-cols-[0.75fr_1.25fr]">
          <SectionReveal>
            <p className="text-sm uppercase tracking-[0.28em] text-white/45">Skills</p>
            <h2 className="mt-4 font-display text-[clamp(2.6rem,5.6vw,5.6rem)] font-medium leading-none tracking-[-0.055em] text-white">Tech stack</h2>
            <p className="mt-5 text-white/50">Grouped by how I use each tool in real projects.</p>
          </SectionReveal>
          <SectionReveal className="grid gap-4 md:grid-cols-2">
            {profile.techStack.map((group) => (
              <article key={group.category} className="rounded-[8px] border border-white/15 bg-white/[0.035] p-5 transition hover:-translate-y-1 hover:border-[#ff7a2f]/45">
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-[#ff7a2f] text-white">
                    <TechStackIcon category={group.category} />
                  </span>
                  <h3 className="text-xl font-medium tracking-[-0.035em] text-white">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-full border border-white/15 px-3 py-2 text-sm text-white/64 transition hover:bg-white hover:text-ink">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </SectionReveal>
        </div>
      </section>

      <WhereShowUp />
    </>
  );
}

function LogoBox({ src }: { src?: string }) {
  if (!src) {
    return null;
  }

  return (
    <div className="relative mt-1 size-14 shrink-0 overflow-hidden rounded-[8px] bg-white">
      <Image src={src} alt="" fill sizes="56px" className="object-contain p-1" />
    </div>
  );
}

function CompanyLogo({ company }: { company: string }) {
  const logos: Record<string, string> = {
    "LexTrack AI": "/assets/logo-lextrack.png",
    "Amrita School of Engineering, Amritapuri Campus": "/assets/logo-amrita-soe.png",
    Astragen: "/assets/logo-amrita.png",
    "EVE HealthCare": "/assets/logo-eve.png"
  };

  return <LogoBox src={logos[company]} />;
}

function TechStackIcon({ category }: { category: string }) {
  if (category.includes("Machine")) {
    return <Brain size={19} />;
  }

  if (category.includes("Engineering")) {
    return <Database size={19} />;
  }

  if (category.includes("Tooling")) {
    return <Bot size={19} />;
  }

  return <BarChart3 size={19} />;
}
