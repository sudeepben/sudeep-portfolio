import Link from "next/link";
import { SocialIcon } from "@/components/SocialIcon";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink px-6 py-10 md:px-8">
      <div className="mx-auto flex max-w-[92rem] flex-col gap-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
        <p>(c) {new Date().getFullYear()} {profile.name}. Built with Next.js.</p>
        <div className="flex flex-wrap gap-3">
          {profile.socials.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="group grid size-11 place-items-center rounded-full border border-white/15 text-white/62 transition hover:-translate-y-1 hover:bg-white hover:text-ink"
              aria-label={link.label}
            >
              <SocialIcon label={link.label} />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
