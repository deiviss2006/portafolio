
import { motion, useScroll, useSpring } from "motion/react";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[100] h-[3px] origin-left"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, #4777ff 0%, #9666ff 55%, #bd9aff 100%)",
        boxShadow: "0 0 12px rgba(71, 119, 255, 0.65)",
      }}
    />
  );
}

export default ScrollProgress;
