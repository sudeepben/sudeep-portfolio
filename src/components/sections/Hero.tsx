import Image from "next/image";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section className="hero-stage relative min-h-screen overflow-hidden bg-[#9da3a3] px-6 pt-28 text-white md:px-8">
      <div className="absolute inset-0 -z-10 bg-[#9da3a3]" />

      <div className="mx-auto min-h-[calc(100vh-7rem)] max-w-[92rem]">
        <div className="absolute left-1/2 top-[5.5rem] z-20 h-[calc(100vh-5.5rem)] w-[min(42vw,36rem)] -translate-x-1/2 overflow-visible max-lg:w-[66vw] max-sm:w-[88vw]">
          <div className="hero-poster absolute bottom-0 left-1/2 h-[88%] w-full -translate-x-1/2">
            <Image
              src={profile.portrait}
              alt={profile.name}
              fill
              priority
              sizes="(max-width: 768px) 88vw, 36rem"
              className="object-contain object-bottom drop-shadow-[0_32px_80px_rgba(0,0,0,0.26)]"
            />
          </div>
        </div>

        <div className="absolute bottom-[4.2rem] left-0 right-0 z-30 overflow-hidden">
          <div className="hero-marquee marquee-track flex w-max whitespace-nowrap font-display text-[clamp(4.4rem,9.4vw,10.6rem)] font-normal leading-[0.9] tracking-[-0.01em] text-white">
            <span>{profile.marqueeName} - {profile.marqueeName} - {profile.marqueeName} - </span>
            <span>{profile.marqueeName} - {profile.marqueeName} - {profile.marqueeName} - </span>
          </div>
        </div>
      </div>
    </section>
  );
}
