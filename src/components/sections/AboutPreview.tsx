import Link from "next/link";
import { SectionReveal } from "@/components/SectionReveal";
import { profile } from "@/data/profile";

export function AboutPreview() {
  return (
    <section className="curtain-section bg-ink px-5 py-24 text-white md:px-8 md:py-36">
      <div className="mx-auto grid max-w-[92rem] gap-14 md:grid-cols-[1.15fr_0.85fr] md:items-start">
        <SectionReveal>
          <h2 className="max-w-5xl font-display text-[clamp(2.6rem,5.5vw,6.4rem)] font-medium leading-[1.04] tracking-[-0.04em] text-white">
            {profile.tagline}
          </h2>
        </SectionReveal>
        <SectionReveal className="space-y-8">
          <p className="max-w-md text-xl leading-8 text-white/62">{profile.bio}</p>
          <p className="max-w-md text-xl leading-8 text-white/62">{profile.story}</p>
          <Link href="/about" className="mt-8 inline-flex rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-ink">
            More about me
          </Link>
        </SectionReveal>
      </div>
    </section>
  );
}
