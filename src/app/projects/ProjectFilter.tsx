"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectFilter({ projects }: { projects: Project[] }) {
  const filters = useMemo(() => {
    const values = new Set<string>(["All"]);
    projects.forEach((project) => {
      values.add(project.category);
      project.tech.forEach((tech) => values.add(tech));
    });
    return Array.from(values);
  }, [projects]);

  const [active, setActive] = useState("All");
  const visible = active === "All"
    ? projects
    : projects.filter((project) => project.category === active || project.tech.includes(active));

  return (
    <section className="bg-ink px-6 pb-24 text-white md:px-8 md:pb-32">
      <div className="mx-auto max-w-[92rem]">
        <div className="mb-10 flex flex-wrap gap-2" aria-label="Project filters">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              className={cn(
                "relative overflow-hidden rounded-full border border-white/15 px-5 py-3 text-base text-white/62 transition hover:-translate-y-1 hover:border-white/35 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
                active === filter && "border-acid bg-acid text-ink shadow-glow hover:text-ink"
              )}
              aria-pressed={active === filter}
            >
              {filter}
            </button>
          ))}
        </div>
        <motion.div layout className="grid gap-5">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 44, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -24, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
