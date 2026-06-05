"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const hellos = [
  "Hello",
  "Hola",
  "\u0C28\u0C2E\u0C38\u0C4D\u0C15\u0C3E\u0C30\u0C02",
  "Bonjour",
  "Ciao",
  "\u0928\u092E\u0938\u094D\u0924\u0947",
  "Hallo",
  "Ola",
  "\u3053\u3093\u306B\u3061\u306F",
  "\uC548\uB155\uD558\uC138\uC694",
  "Hej"
];

export function IntroLoader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(pathname === "/");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (pathname !== "/") {
      setVisible(false);
      return;
    }

    const interval = window.setInterval(() => {
      setIndex((value) => (value + 1) % hellos.length);
    }, 120);
    const timer = window.setTimeout(() => setVisible(false), 1450);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#121212] text-white"
          initial={{ y: 0, borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }}
          exit={{ y: "-100%", borderBottomLeftRadius: 80, borderBottomRightRadius: 80 }}
          transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            className="absolute size-3 rounded-full bg-white"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          />
          <AnimatePresence mode="wait">
            <motion.h2
              key={hellos[index]}
              className="font-display text-[clamp(2rem,6vw,5rem)] font-medium tracking-tight"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -28 }}
              transition={{ duration: 0.16 }}
            >
              {hellos[index]}
            </motion.h2>
          </AnimatePresence>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
