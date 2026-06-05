"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const rawX = useMotionValue(-80);
  const rawY = useMotionValue(-80);
  const x = useSpring(rawX, { stiffness: 420, damping: 34 });
  const y = useSpring(rawY, { stiffness: 420, damping: 34 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      rawX.set(event.clientX - 18);
      rawY.set(event.clientY - 18);
    };
    const enter = (event: Event) => {
      if ((event.target as HTMLElement).closest("a, button, input, textarea")) {
        setActive(true);
      }
    };
    const leave = () => setActive(false);

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", enter);
    document.addEventListener("pointerout", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", enter);
      document.removeEventListener("pointerout", leave);
    };
  }, [rawX, rawY]);

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[95] hidden size-9 rounded-full border border-white/45 mix-blend-difference lg:block"
      style={{ x, y }}
      animate={{ scale: active ? 2.1 : 1, backgroundColor: active ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0)" }}
      transition={{ duration: 0.2 }}
      aria-hidden="true"
    />
  );
}
