import { SectionReveal } from "@/components/SectionReveal";
import { profile } from "@/data/profile";

export function Skills() {
  return (
    <section className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.8fr_1.2fr]">
        <SectionReveal>
          <p className="text-sm uppercase tracking-[0.28em] text-acid">Skills / Tools</p>
          <h2 className="mt-4 font-display text-5xl font-black uppercase leading-none text-white md:text-8xl">Tech Stack</h2>
        </SectionReveal>
        <SectionReveal>
          <div className="flex flex-wrap gap-3">
            {[...profile.skills, ...profile.tools].map((skill) => (
              <span key={skill} className="rounded-[8px] border border-white/12 bg-white/[0.035] px-5 py-4 text-white/72 transition hover:-translate-y-1 hover:border-acid hover:text-white">
                {skill}
              </span>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
