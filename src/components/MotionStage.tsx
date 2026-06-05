"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

export function MotionStage() {
  const pathname = usePathname();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const heroStage = document.querySelector(".hero-stage");
      const heroWords = gsap.utils.toArray<HTMLElement>(".hero-word");

      if (heroWords.length > 0) {
        gsap.fromTo(
          heroWords,
          { yPercent: 110, rotate: 4 },
          { yPercent: 0, rotate: 0, duration: 1.15, stagger: 0.08, ease: "power4.out", delay: 0.15 }
        );
      }

      if (heroStage && document.querySelector(".hero-poster")) {
        gsap.to(".hero-poster", {
          yPercent: -16,
          rotate: -2,
          scrollTrigger: {
            trigger: heroStage,
            start: "top top",
            end: "bottom top",
            scrub: 0.8
          }
        });
      }

      if (heroStage && document.querySelector(".hero-marquee")) {
        gsap.to(".hero-marquee", {
          xPercent: -18,
          scrollTrigger: {
            trigger: heroStage,
            start: "top top",
            end: "bottom top",
            scrub: 0.6
          }
        });
      }

      gsap.utils.toArray<HTMLElement>(".project-row").forEach((row) => {
        gsap.fromTo(
          row,
          { clipPath: "inset(0 0 100% 0)", y: 80 },
          {
            clipPath: "inset(0 0 0% 0)",
            y: 0,
            duration: 1.25,
            ease: "expo.out",
            scrollTrigger: {
              trigger: row,
              start: "top 82%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".curtain-section").forEach((section) => {
        gsap.fromTo(
          section,
          { y: 120, clipPath: "inset(14% 0 0 0)" },
          {
            y: 0,
            clipPath: "inset(0% 0 0 0)",
            duration: 1.35,
            ease: "expo.out",
            scrollTrigger: {
              trigger: section,
              start: "top 88%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".timeline-item").forEach((item, index) => {
        gsap.fromTo(
          item,
          { x: index % 2 === 0 ? -90 : 90, autoAlpha: 0, rotate: index % 2 === 0 ? -1.5 : 1.5 },
          {
            x: 0,
            autoAlpha: 1,
            rotate: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 82%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    });

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [pathname]);

  return null;
}
