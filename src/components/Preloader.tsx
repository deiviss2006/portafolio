import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "../data/portfolio";
import { PRELOADER_MS } from "../lib/intro";
import { triggerWarp } from "../lib/warp";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Pantalla de entrada: anillos orbitales + nombre. Se desvanece con un salto warp. */
export default function Preloader() {
  const [visible, setVisible] = useState(() => !prefersReducedMotion());

  useEffect(() => {
    if (!visible) return;

    document.documentElement.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      setVisible(false);
      triggerWarp();
    }, PRELOADER_MS);

    return () => {
      window.clearTimeout(timer);
      document.documentElement.style.overflow = "";
    };
  }, [visible]);

  const letters = profile.name.toUpperCase().split("");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          aria-hidden="true"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#08090d]"
          exit={{ opacity: 0, scale: 1.12 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44">
            <motion.span
              className="absolute inset-0 rounded-full border border-blue-400/30"
              style={{ borderTopColor: "#75a0ff" }}
              animate={{ rotate: 360 }}
              transition={{ duration: 2.4, ease: "linear", repeat: Infinity }}
            />
            <motion.span
              className="absolute inset-4 rounded-full border border-purple-400/25"
              style={{ borderBottomColor: "#bd9aff" }}
              animate={{ rotate: -360 }}
              transition={{ duration: 3.2, ease: "linear", repeat: Infinity }}
            />
            <motion.span
              className="h-3 w-3 rounded-full bg-white"
              style={{ boxShadow: "0 0 30px 8px rgba(117,160,255,0.6)" }}
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <div className="mt-10 flex gap-1 overflow-hidden font-['Space_Grotesk'] max-w-full px-4 text-2xl font-semibold tracking-[0.25em] text-white sm:text-3xl sm:tracking-[0.35em]">
            {letters.map((letter, index) => (
              <motion.span
                // oxlint-disable-next-line react/no-array-index-key -- lista estática y ordenada
                key={`${letter}-${index}`}
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 + index * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          <div className="mt-8 h-px w-40 overflow-hidden bg-white/10">
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-blue-400 to-purple-400"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: PRELOADER_MS / 1000 - 0.2, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
