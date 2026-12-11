"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import styles from "./ReverseScrollMask.module.css";

export default function ReverseScrollMask({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Hold the story in place first; continued scrolling reveals white over it.
  const mask = useTransform(scrollYProgress, [0.2, 1], [
    "radial-gradient(circle at 50% 50%, #000 0%, transparent 0%)",
    "radial-gradient(circle at 50% 50%, #000 100%, transparent 112%)",
  ]);
  const captionOpacity = useTransform(scrollYProgress, [0.45, 0.7], [0, 1]);

  return (
    <div ref={ref} className={styles.sequence}>
      <div className={styles.stage}>
        <div className={styles.storyLayer}>{children}</div>
        <section id="reverse-scroll-mask" className={styles.frame} aria-labelledby="mask-title">
          <motion.div className={styles.surfaceMask} style={{ maskImage: reducedMotion ? "none" : mask, WebkitMaskImage: reducedMotion ? "none" : mask }}>
            <motion.div className={styles.caption} style={{ opacity: reducedMotion ? 1 : captionOpacity }}>
              <p className={styles.eyebrow}>DESIGN &amp; ENGINEERING</p>
              <h2 id="mask-title">Thoughtful by design.<br /><em>Built to stand out.</em></h2>
              <p>Bringing clarity, motion, and careful craftsmanship to everything I create on the web.</p>
            </motion.div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
