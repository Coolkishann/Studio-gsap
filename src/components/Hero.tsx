"use client";

import { TextFadeIn } from "@/components/ui/text-fade-in";
import Navbar from "@/components/Navbar";
import InfinityThreads from "@/components/InfinityThreads";
import WebThreads from "@/components/WebThreads";
import { ArrowUpRight, Globe2, Search, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { company } from "@/lib/company";
import styles from "./Hero.module.css";

export default function Hero({ variant = "home" }: { variant?: "home" | "about" }) {
  const isAbout = variant === "about";
  const reducedMotion = useReducedMotion();
  const entrance = (x: number, y: number, delay = 0) => ({
    initial: reducedMotion ? false as const : { opacity: 0, x, y },
    animate: { opacity: 1, x: 0, y: 0 },
    transition: { duration: reducedMotion ? 0 : 0.85, delay: reducedMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id={isAbout ? "about-hero" : "home"} className={styles.hero} aria-labelledby="hero-title">
      <div className={`${styles.threads} ${isAbout ? styles.aboutThreads : ""}`} aria-hidden="true">
        {isAbout ? (
          <WebThreads
            shape="weave"
            colors={["#FF4D00", "#FF7A00", "#FFFFFF"]}
            coreColor="#FF8C24"
            backgroundColor="transparent"
            threadCount={8}
            spread={0.16}
            taper={0.45}
            frequency={5}
            nodes={2}
            angle={-12}
            depth={0.12}
            shimmer
            speed={0.18}
            thickness={0.95}
            glow={0.006}
            brightness={0.8}
            falloff={0.7}
            pulses={0.04}
            fade={0.45}
            grain={0.015}
            dpr={1.5}
            intro={!reducedMotion}
            paused={!!reducedMotion}
            mouseInteraction={!reducedMotion}
            pulseOnClick={false}
          />
        ) : <InfinityThreads />}
      </div>
      <div className={styles.inner}>
        <Navbar />
        <div className={styles.main}>
          <h1 id="hero-title" className={styles.title}>
            <motion.span className={styles.line} {...entrance(-70, 0, 0.2)}><TextFadeIn as="span" delay={0.2}>{isAbout ? "Design Driven" : "Crafting Digital"}</TextFadeIn></motion.span>
            <motion.span className={`${styles.line} ${styles.lineIndent}`} {...entrance(70, 0, 0.35)}><TextFadeIn as="span" delay={0.35}>{isAbout ? "Engineering With" : "Experiences That"}</TextFadeIn></motion.span>
            <motion.em className={styles.lineAccent} {...entrance(0, 50, 0.5)}><TextFadeIn as="span" delay={0.5}>{isAbout ? "Purpose & Craft." : "Stand Out."}</TextFadeIn></motion.em>
          </h1>
          <motion.div className={styles.aside} {...entrance(0, 32, 0.65)}>
            <div className={styles.asideCopy}>
              <p><TextFadeIn as="span" delay={0.65}>{isAbout ? "I'm Kishan — a creative web developer and designer turning ideas into fast, expressive websites and scalable applications. Based in Mumbai, collaborating worldwide." : "I'm Kishan — a creative web developer & designer building animated websites, full-stack applications, and memorable digital products."}</TextFadeIn></p>
              <a className={styles.collabLink} href={`mailto:${company.email}?subject=Let's%20Collaborate`}>
                <TextFadeIn as="span" delay={0.75}>{"Let's Collaborate"}</TextFadeIn>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            {!isAbout && <motion.div className={styles.serviceStrip} aria-label="Core disciplines" {...entrance(0, 32, 0.75)}>
              <a href="/#services"><Globe2 size={20} aria-hidden="true" /><span><TextFadeIn as="span" delay={0.8}>{"Frontend"}</TextFadeIn></span></a>
              <a href="/#services"><Search size={20} aria-hidden="true" /><span><TextFadeIn as="span" delay={0.85}>{"Full-Stack"}</TextFadeIn></span></a>
              <a href="/#services"><Sparkles size={20} aria-hidden="true" /><span><TextFadeIn as="span" delay={0.9}>{"UI & Motion"}</TextFadeIn></span></a>
            </motion.div>}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
