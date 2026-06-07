"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-8 z-50 px-6 md:px-8">
      <nav className="mx-auto flex max-w-[92rem] items-center justify-between" aria-label="Primary navigation">
        <Link href="/" className="group flex items-center gap-3 text-[1.2rem] font-medium text-white" onClick={() => setOpen(false)}>
          <span className="brand-orbit relative grid size-12 place-items-center overflow-hidden rounded-full border-2 border-white transition duration-500 group-hover:rotate-180 group-hover:border-[#ff7a2f]">
            <span className="brand-dot size-2 rounded-full bg-white transition duration-500 group-hover:scale-[2.2] group-hover:bg-[#ff7a2f]" />
          </span>
          <span className="brand-text relative block overflow-hidden rounded-[4px] px-1 text-white">
            <span className="block transition duration-500 group-hover:-translate-y-full">BSSP</span>
            <span className="absolute left-1 top-full block transition duration-500 group-hover:-translate-y-full">
              {profile.firstName.split(" ")[0]} {profile.lastName}
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          <div className="flex items-center gap-14">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative text-[1.18rem] font-medium capitalize text-white transition hover:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
                  "after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-white after:transition-transform after:duration-300 hover:after:scale-x-100",
                  pathname === item.href && "opacity-60 after:scale-x-100"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <ThemeToggle />
        </div>

        <button
          type="button"
          className="grid size-14 place-items-center rounded-full bg-white text-ink shadow-2xl shadow-black/20 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open ? (
        <div id="mobile-menu" className="mx-auto mt-3 max-w-[92rem] rounded-[8px] bg-white px-4 py-4 text-ink shadow-2xl md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-xl px-4 py-3 text-ink/70",
                  pathname === item.href && "bg-ink text-white"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
