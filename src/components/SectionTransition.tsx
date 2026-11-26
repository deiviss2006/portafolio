import { useRef } from "react";
import type { ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

interface SectionTransitionProps {
  children: ReactNode;
}

/**
 * Transición de entrada ligada al scroll: la sección emerge desde el fondo
 * (sube, se escala y se enciende) a medida que entra en pantalla.
 */
export default function SectionTransition({ children }: SectionTransitionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 55%"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [90, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.955, 1]);

  if (reduceMotion) return <div>{children}</div>;

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y, scale, transformOrigin: "50% 0%", willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}
