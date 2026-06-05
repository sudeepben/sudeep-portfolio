"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { useRef } from "react";

type MagneticLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

export function MagneticLink({ href, children, className, ...props }: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);

  const reset = () => {
    if (ref.current) {
      ref.current.style.transform = "translate3d(0, 0, 0)";
    }
  };

  return (
    <Link
      ref={ref}
      href={href}
      className={className}
      onMouseMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - bounds.left - bounds.width / 2;
        const y = event.clientY - bounds.top - bounds.height / 2;
        event.currentTarget.style.transform = `translate3d(${x * 0.14}px, ${y * 0.14}px, 0)`;
      }}
      onMouseLeave={reset}
      onBlur={reset}
      {...props}
    >
      {children}
    </Link>
  );
}
