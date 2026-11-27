import { motion, MotionConfig } from "framer-motion";

export default function Reveal({ children, className = "", delay = 0 }) {
  return (
    <MotionConfig reducedMotion="never">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -80px 0px" }}
        transition={{ duration: 0.4, delay, ease: [0.23, 1, 0.32, 1] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
