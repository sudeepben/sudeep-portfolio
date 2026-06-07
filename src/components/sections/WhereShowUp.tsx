"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BookOpen, CalendarDays, Trophy } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { SectionReveal } from "@/components/SectionReveal";
import { appearances } from "@/data/about";
import { cn } from "@/lib/utils";

const tabs = [
  { label: "Hackathons", icon: Trophy },
  { label: "Events & Meetups", icon: CalendarDays },
  { label: "Workshops & Seminars", icon: BookOpen }
];

export function WhereShowUp() {
  const [active, setActive] = useState(tabs[0].label);
  const visibleItems = useMemo(() => appearances.filter((item) => item.group === active), [active]);

  return (
    <section className="curtain-section bg-ink px-6 py-24 text-white md:px-8 md:py-36">
      <div className="mx-auto max-w-[92rem] border-t border-white/15 pt-14">
        <SectionReveal className="mb-14">
          <p className="text-sm uppercase tracking-[0.28em] text-white/45">Beyond the classroom</p>
          <h2 className="mt-4 font-display text-[clamp(3.4rem,8vw,8.5rem)] font-medium leading-none tracking-[-0.065em]">
            Where I show up.
          </h2>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-white/60">
            Hackathons, conferences, and communities that sharpen the edge.
          </p>
        </SectionReveal>

        <div className="mb-10 flex flex-wrap gap-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const count = appearances.filter((item) => item.group === tab.label).length;

            return (
              <button
                key={tab.label}
                type="button"
                onClick={() => setActive(tab.label)}
                className={cn(
                  "group inline-flex items-center gap-3 rounded-full border border-white/15 px-5 py-3 text-sm text-white/60 transition hover:-translate-y-1 hover:bg-white hover:text-ink",
                  active === tab.label && "border-[#ff7a2f]/60 bg-[#ff7a2f] text-white shadow-[0_18px_60px_rgba(255,122,47,0.18)] hover:bg-[#ff7a2f] hover:text-white"
                )}
                aria-pressed={active === tab.label}
              >
                <Icon size={17} />
                {tab.label}
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs">{count}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-5">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => (
              <motion.article
                key={`${item.group}-${item.title}`}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[8px] border border-white/15 bg-white/[0.035] p-6 transition hover:-translate-y-1 hover:border-[#ff7a2f]/45 md:p-8"
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                  <div className="flex gap-5">
                    {"logo" in item && item.logo ? (
                      <div className="relative mt-1 size-14 shrink-0 overflow-hidden rounded-[8px] bg-white">
                        <Image src={item.logo} alt="" fill sizes="56px" className="object-contain p-1" />
                      </div>
                    ) : null}
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-full border border-white/15 px-3 py-1 text-xs uppercase tracking-[0.18em] text-white/50">
                          {item.group}
                        </span>
                        {item.badge ? (
                          <span className="rounded-full border border-[#ff7a2f]/35 px-3 py-1 text-xs text-[#ff9a62]">
                            {item.badge}
                          </span>
                        ) : null}
                      </div>
                      <h3 className="mt-5 text-[clamp(1.7rem,3vw,3.25rem)] font-medium leading-tight tracking-[-0.045em]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-white/55">{item.organization} / {item.meta}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="shrink-0 text-white/45" />
                </div>

                <ul className="mt-8 space-y-4 border-t border-white/10 pt-7">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-4 text-lg leading-8 text-white/65">
                      <span className="mt-3 size-1.5 shrink-0 rounded-full bg-[#ff7a2f]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
