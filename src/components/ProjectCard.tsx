import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <article className="project-row gsap-reveal group relative border-b border-white/15 transition duration-300">
      <Link href={`/projects/${project.slug}`} className="relative grid min-h-36 items-center gap-6 py-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-acid md:grid-cols-[1fr_auto_auto] md:py-12">
        <div
          className="pointer-events-none absolute right-[16%] top-1/2 z-20 hidden aspect-[4/3] w-80 -translate-y-1/2 rotate-3 items-end overflow-hidden rounded-[8px] p-5 opacity-0 shadow-2xl shadow-black/40 transition duration-500 group-hover:flex group-hover:translate-y-[-55%] group-hover:opacity-100 xl:w-96"
          style={{
            background:
              `radial-gradient(circle at ${25 + index * 12}% 18%, ${project.accent}70, transparent 24%), linear-gradient(135deg, #e9ecf2, #687284 55%, #171b27)`
          }}
        >
          <span className="absolute left-5 top-5 font-display text-7xl font-black leading-none text-ink/10">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="relative max-w-[14rem] font-display text-4xl font-black leading-none text-ink/75">
            {project.image}
          </p>
        </div>
        <div className="relative z-10">
          <h3 className="font-display text-[clamp(2.4rem,5vw,5.5rem)] font-medium leading-none tracking-[-0.05em] text-white transition duration-500 group-hover:translate-x-8">
            {project.title}
          </h3>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/52 md:hidden">{project.description}</p>
        </div>
        <p className="hidden text-sm uppercase tracking-[0.18em] text-white/45 md:block">{project.role.split(",")[0]}</p>
        <div className="flex items-center gap-5">
          <p className="text-sm uppercase tracking-[0.18em] text-white/45">{project.year}</p>
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/15 text-white transition group-hover:bg-[#455ce9] group-hover:text-white">
            <ArrowUpRight size={20} />
          </span>
        </div>
      </Link>
    </article>
  );
}
