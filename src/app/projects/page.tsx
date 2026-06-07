import type { Metadata } from "next";
import { SectionReveal } from "@/components/SectionReveal";
import { projects } from "@/data/projects";
import { ProjectFilter } from "./ProjectFilter";

export const metadata: Metadata = {
  title: "Projects",
  description: "A complete archive of selected projects, experiments, and product systems."
};

export default function ProjectsPage() {
  return (
    <>
      <section className="min-h-[72vh] bg-ink px-6 pb-16 pt-36 text-white md:px-8 md:pb-20 md:pt-44">
        <SectionReveal className="mx-auto max-w-[92rem]">
          <p className="text-base text-white/45">Projects</p>
          <h1 className="mt-6 max-w-5xl font-display text-[clamp(3.6rem,8.5vw,8.5rem)] font-medium leading-[0.9] tracking-[-0.06em] text-white">
            Work that carries motion.
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-8 text-white/62">
            Browse all projects, filter by category or technology, and open a case study for the deeper story.
          </p>
        </SectionReveal>
      </section>
      <ProjectFilter projects={projects} />
    </>
  );
}
