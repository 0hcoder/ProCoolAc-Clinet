import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      id="scroll-progress-bar"
      className="fixed top-0 left-0 right-0 h-[4px] bg-secondary z-[100] origin-left"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
