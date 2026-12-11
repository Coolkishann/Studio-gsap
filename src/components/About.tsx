"use client";

import { TextFadeIn } from "@/components/ui/text-fade-in";
import { useRef } from "react";
import PlasmaWave from "@/components/PlasmaWave";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import styles from "./About.module.css";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress: entryProgress } = useScroll({ target: sectionRef, offset: ["start end", "start start"] });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const imageY = useTransform(entryProgress, [0.15, 1], ["100%", "0%"]);
  const clipPath = useTransform(scrollYProgress, [0.08, 0.55], ["inset(12% 35% 12% 35% round 12px)", "inset(0% 0% 0% 0% round 0px)"]);
  const imageScale = useTransform(scrollYProgress, [0.08, 0.55], [1.12, 1]);
  const scrimOpacity = useTransform(scrollYProgress, [0.08, 0.5], [0.35, 1]);
  const reveal = (x: number) => ({
    initial: reducedMotion ? false as const : { opacity: 0, x },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: reducedMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <div className={styles.sequence}>
      <section id="about" ref={sectionRef} className={`${styles.section} ${reducedMotion ? styles.reduced : ""}`} aria-labelledby="about-title">
        <div className={styles.viewport}>
          <motion.div className={styles.imageFrame} style={{ y: reducedMotion ? 0 : imageY, clipPath: reducedMotion ? "none" : clipPath }}>
            <motion.div className={styles.image} style={{ scale: reducedMotion ? 1 : imageScale }} aria-hidden="true">
              <PlasmaWave
                colors={["#FF4D00", "#FF9A3C"]}
                speed={1}
                bend1={1}
                bend2={0.5}
                thickness={0.3}
                glow={1}
                core={0.6}
                quality={0.75}
                dpr={1}
                intro={false}
                paused={!!reducedMotion}
                mouseInteraction={!reducedMotion}
                grain={reducedMotion ? 0 : 0.03}
              />
            </motion.div>
            <motion.div className={styles.scrim} style={{ opacity: reducedMotion ? 1 : scrimOpacity }} />
          </motion.div>

          <div className={styles.content}>
            <motion.h2 id="about-title" className={styles.title} {...reveal(-50)}><TextFadeIn as="span">{"Code"}</TextFadeIn><br /><TextFadeIn as="span">{"that shapes"}</TextFadeIn><br /><TextFadeIn as="span">{"ideas."}</TextFadeIn></motion.h2>
            <motion.div className={styles.description} {...reveal(50)}>
              <p><TextFadeIn as="span">{"Great digital products feel effortless to use and memorable from the first scroll. I combine interface design, smooth motion, and solid engineering to bring ideas to life on the web."}</TextFadeIn></p>
              <p><TextFadeIn as="span">{"From interactive portfolio sites and brand launches to full-stack web platforms, every project is crafted for clarity, speed, and personality."}</TextFadeIn></p>
              <a href="#services"><TextFadeIn as="span">{"Explore my capabilities "}</TextFadeIn><ArrowUpRight size={16} aria-hidden="true" /></a>
            </motion.div>
          </div>
        </div>
      </section>
    </div>  
  );
}
