import { ArrowLeft, ArrowRight, Code2, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionReveal } from "@/components/SectionReveal";
import { projects } from "@/data/projects";
import { getAdjacentProjects, getProjectBySlug } from "@/lib/utils";

type ProjectDetailProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article"
    }
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <article>
      <section className="px-5 pb-14 pt-32 md:px-8 md:pt-44">
        <SectionReveal className="mx-auto max-w-7xl">
          <Link href="/projects" className="mb-8 inline-flex items-center gap-2 text-sm text-white/62 transition hover:text-white">
            <ArrowLeft size={16} />
            Back to projects
          </Link>
          <p className="text-sm uppercase tracking-[0.28em] text-acid">{project.category} / {project.year}</p>
          <h1 className="mt-5 max-w-6xl font-display text-[clamp(4.2rem,12vw,11rem)] font-black uppercase leading-[0.78] text-white">
            {project.title}
          </h1>
          <p className="mt-8 max-w-3xl text-xl leading-8 text-white/64">{project.description}</p>
        </SectionReveal>
      </section>

      <section className="px-5 pb-20 md:px-8">
        <div
          className="mx-auto flex aspect-[16/8] max-w-7xl items-end rounded-[8px] border border-white/10 p-7 md:p-12"
          style={{
            background: `radial-gradient(circle at 70% 22%, ${project.accent}55, transparent 30%), linear-gradient(135deg,#171b27,#08090d)`
          }}
        >
          <p className="max-w-lg font-display text-5xl font-black leading-none text-white/90 md:text-8xl">{project.image}</p>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <SectionReveal className="space-y-8">
            <InfoBlock title="Problem" body={project.problem} />
            <InfoBlock title="Solution" body={project.solution} />
            <InfoBlock title="My Role" body={project.role} />
          </SectionReveal>
          <SectionReveal className="rounded-[8px] border border-white/12 bg-white/[0.035] p-6 md:p-8">
            <h2 className="font-display text-3xl font-black text-white">Project Details</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <List title="Tech Stack" items={project.tech} />
              <List title="Key Features" items={project.features} />
              <List title="Results / Impact" items={project.results} />
              <div>
                <h3 className="mb-4 text-sm uppercase tracking-[0.22em] text-white/45">Links</h3>
                <div className="flex flex-wrap gap-3">
                  {project.links.github ? (
                    <Link href={project.links.github} className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm text-white/75 hover:bg-white hover:text-ink">
                      <Code2 size={15} />
                      GitHub
                    </Link>
                  ) : null}
                  {project.links.live ? (
                    <Link href={project.links.live} className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm text-white/75 hover:bg-white hover:text-ink">
                      <ExternalLink size={15} />
                      Live Demo
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      <nav className="px-5 py-20 md:px-8" aria-label="Project navigation">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
          {previous ? <CaseNav href={`/projects/${previous.slug}`} label="Previous" title={previous.title} icon="left" /> : null}
          {next ? <CaseNav href={`/projects/${next.slug}`} label="Next" title={next.title} icon="right" /> : null}
        </div>
      </nav>
    </article>
  );
}

function InfoBlock({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h2 className="text-sm uppercase tracking-[0.22em] text-white/45">{title}</h2>
      <p className="mt-3 text-lg leading-8 text-white/68">{body}</p>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-4 text-sm uppercase tracking-[0.22em] text-white/45">{title}</h3>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item} className="border-b border-white/10 pb-3 text-white/70">{item}</li>
        ))}
      </ul>
    </div>
  );
}

function CaseNav({
  href,
  label,
  title,
  icon
}: {
  href: string;
  label: string;
  title: string;
  icon: "left" | "right";
}) {
  return (
    <Link href={href} className="group flex items-center justify-between rounded-[8px] border border-white/12 bg-white/[0.035] p-6 transition hover:border-acid">
      <div>
        <p className="text-sm uppercase tracking-[0.22em] text-white/45">{label}</p>
        <p className="mt-2 font-display text-3xl font-black text-white">{title}</p>
      </div>
      {icon === "left" ? <ArrowLeft className="transition group-hover:-translate-x-1" /> : <ArrowRight className="transition group-hover:translate-x-1" />}
    </Link>
  );
}
