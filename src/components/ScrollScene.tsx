"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export function ScrollScene({ selector = ".gsap-reveal" }: { selector?: string }) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current?.parentElement;
    if (!root) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(selector).forEach((item) => {
        gsap.fromTo(
          item,
          { autoAlpha: 0, y: 42, scale: 0.98 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 82%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, [selector]);

  return <div ref={rootRef} aria-hidden="true" className="sr-only" />;
}
