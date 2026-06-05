import { ArrowDownRight } from "lucide-react";
import { SectionReveal } from "@/components/SectionReveal";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section className="hero-stage relative min-h-screen overflow-hidden bg-[#9da3a3] px-6 pt-28 text-white md:px-8">
      <div className="absolute inset-0 -z-10 bg-[#9da3a3]" />

      <div className="mx-auto min-h-[calc(100vh-7rem)] max-w-[92rem]">
        <div className="absolute left-1/2 top-[5.5rem] z-10 h-[calc(100vh-5.5rem)] w-[min(48vw,41rem)] -translate-x-1/2 overflow-hidden max-lg:w-[72vw] max-sm:w-[94vw]">
          <div className="hero-poster absolute bottom-0 left-1/2 h-[92%] w-[82%] -translate-x-1/2">
            <div className="absolute bottom-0 left-1/2 h-[88%] w-[74%] -translate-x-1/2 rounded-t-full bg-[linear-gradient(180deg,#d6dada,#6f7b82_44%,#0b2026_45%,#061217_100%)] shadow-[0_30px_80px_rgba(0,0,0,0.18)]" />
            <div className="absolute left-1/2 top-[7%] grid size-[clamp(12rem,18vw,17rem)] -translate-x-1/2 place-items-center rounded-full bg-[radial-gradient(circle_at_48%_35%,#f2ddd0_0_32%,#cf9a82_33%_56%,transparent_57%)]">
              <span className="font-display text-5xl font-medium text-ink/45">{profile.initials}</span>
            </div>
            <div className="absolute bottom-[12%] left-1/2 h-[42%] w-[82%] -translate-x-1/2 rounded-t-[45%] bg-[#071a20]" />
          </div>
        </div>

        <SectionReveal>
          <div className="absolute right-[17%] top-[18%] z-20 hidden md:block">
            <ArrowDownRight className="mb-24 text-white" size={34} strokeWidth={1.5} />
            <p className="max-w-[28rem] text-[clamp(2.4rem,3.6vw,4.2rem)] font-normal leading-[1.35] tracking-[-0.05em] text-white">
              Freelance<br />Designer & Developer
            </p>
          </div>
        </SectionReveal>

        <div className="absolute bottom-[5.5rem] left-0 right-0 z-30 overflow-hidden">
          <div className="hero-marquee marquee-track flex w-max whitespace-nowrap font-display text-[clamp(8rem,17vw,20rem)] font-medium leading-[0.78] tracking-[-0.075em] text-white">
            <span>{profile.name} - {profile.name} - {profile.name} - </span>
            <span>{profile.name} - {profile.name} - {profile.name} - </span>
          </div>
        </div>
      </div>
    </section>
  );
}
