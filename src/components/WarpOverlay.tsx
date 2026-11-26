import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { onWarp } from "../lib/warp";

/** Rayos de hiperespacio que aparecen un instante al saltar entre secciones. */
export default function WarpOverlay() {
  const reduceMotion = useReducedMotion();
  const [pulse, setPulse] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(
    () =>
      onWarp(() => {
        setPulse((value) => value + 1);
        setActive(true);
      }),
    [],
  );

  if (reduceMotion || !active) return null;

  return (
    <motion.div
      key={pulse}
      aria-hidden="true"
      className="warp-rays"
      initial={{ opacity: 0.75, scale: 0.85 }}
      animate={{ opacity: 0, scale: 1.7 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => setActive(false)}
    />
  );
}
