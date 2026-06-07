import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionReveal } from "@/components/SectionReveal";
import { projects } from "@/data/projects";

export function SelectedWork() {
  return (
    <section className="curtain-section bg-ink px-5 py-24 text-white md:px-8 md:py-36">
      <div className="mx-auto max-w-[92rem]">
        <SectionReveal className="mb-10 flex flex-col gap-5 border-b border-white/15 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-white/45">Problems I&apos;ve solved</p>
            <h2 className="mt-4 max-w-4xl font-display text-[clamp(3rem,7vw,8rem)] font-medium leading-none tracking-[-0.05em] text-white">
              Each project started with a question.
            </h2>
          </div>
          <Link href="/projects" className="w-fit rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-ink">
            View all projects
          </Link>
        </SectionReveal>
        <div className="grid">
          {projects.slice(0, 4).map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
