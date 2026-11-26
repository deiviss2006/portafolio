import { motion, useReducedMotion } from "motion/react";

/** Línea luminosa que se "dibuja" entre secciones, con un nodo central pulsante. */
export default function SectionDivider() {
  const reduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="container-main relative flex items-center justify-center py-2">
      <motion.div
        className="divider-gradient"
        initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.span
        className="absolute h-2 w-2 rounded-full bg-[var(--blue-light)]"
        style={{ boxShadow: "0 0 18px 4px rgba(117,160,255,0.55)" }}
        initial={reduceMotion ? false : { scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
