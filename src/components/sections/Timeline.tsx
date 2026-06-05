import { SectionReveal } from "@/components/SectionReveal";
import { milestones } from "@/data/milestones";

export function Timeline() {
  return (
    <section className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionReveal className="mb-14 max-w-4xl">
          <p className="text-sm uppercase tracking-[0.28em] text-ember">Milestones</p>
          <h2 className="mt-4 font-display text-[clamp(4rem,12vw,11rem)] font-black uppercase leading-[0.78] text-white">Timeline</h2>
        </SectionReveal>
        <div className="relative grid gap-4">
          {milestones.map((item, index) => (
            <article key={item.year} className="timeline-item relative grid gap-5 rounded-[8px] border border-white/10 bg-white/[0.035] p-5 md:grid-cols-[10rem_1fr] md:p-7">
              <span className="absolute -left-2 top-7 grid size-8 place-items-center rounded-full bg-acid text-xs font-black text-ink shadow-glow">
                {index + 1}
              </span>
              <p className="font-display text-5xl font-black text-white/20 md:text-6xl">{item.year}</p>
              <div>
                <h3 className="text-3xl font-black text-white">{item.title}</h3>
                <p className="mt-3 max-w-2xl leading-7 text-white/62">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
