"use client";

import { TextFadeIn } from "@/components/ui/text-fade-in";
import Navbar from "@/components/Navbar";
import InfinityThreads from "@/components/InfinityThreads";
import WebThreads from "@/components/WebThreads";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Globe2, Search, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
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
            <motion.span className={styles.line} {...entrance(-90, 0, 0.2)}><TextFadeIn as="span" delay={0.2}>{isAbout ? "Design " : "Crafting "}</TextFadeIn><motion.span className={styles.inlineImage} {...entrance(0, -50, 0.55)}>
              <Image src="/assets/gradient-slider/img01.webp" alt="" fill sizes="(max-width: 600px) 54px, 110px" priority />
            </motion.span> <TextFadeIn as="span" delay={0.3}>{isAbout ? "Driven" : "Digital"}</TextFadeIn></motion.span>
            <motion.span className={styles.line} {...entrance(80, 0, 0.35)}><TextFadeIn as="span" delay={0.35}>{isAbout ? "Engineering With" : "Experiences That"}</TextFadeIn></motion.span>
            <motion.em {...entrance(0, 65, 0.5)}><TextFadeIn as="span" delay={0.5}>{isAbout ? "Purpose & Craft." : "Stand Out."}</TextFadeIn></motion.em>
          </h1>
          <motion.div className={styles.aside} {...entrance(70, 0, 0.65)}>
            <p><TextFadeIn as="span" delay={0.65}>{isAbout ? "I'm Kishan — a creative web developer and designer turning ideas into fast, expressive websites and scalable applications. Based in Mumbai, collaborating worldwide." : "I'm Kishan — a creative web developer & designer building animated websites, full-stack applications, and memorable digital products."}</TextFadeIn></p>
            <a className={styles.button} href={isAbout ? "#our-story" : "/contact#enquiry"}>
              <TextFadeIn as="span">{isAbout ? "My story " : "Let's Talk "}</TextFadeIn><span><ArrowRight size={19} aria-hidden="true" /></span>
            </a>
          </motion.div>
        </div>
        <div className={styles.bottom}>
          <motion.div className={styles.specialties} {...entrance(-55, 30, 0.8)}>
            <div><span><TextFadeIn as="span">{"01 /"}</TextFadeIn></span><p><TextFadeIn as="span" delay={0.8}>{isAbout ? "Thoughtful design." : "Creative code."}</TextFadeIn><br /><em><TextFadeIn as="span" delay={0.9}>{isAbout ? "Dependable engineering." : "Clean architecture."}</TextFadeIn></em></p></div>
            <a href={isAbout ? "/contact" : "/about"}><TextFadeIn as="span" delay={0.8}>{isAbout ? "Get in touch " : "About Kishan "}</TextFadeIn><ArrowUpRight size={18} aria-hidden="true" /></a>
          </motion.div>
          {!isAbout && <motion.div className={styles.serviceStrip} aria-label="Core disciplines" {...entrance(0, 55, 0.9)}>
            <a href="/#services"><Globe2 size={21} aria-hidden="true" /><span><TextFadeIn as="span" delay={0.9}>{"Frontend"}</TextFadeIn></span></a>
            <a href="/#services"><Search size={21} aria-hidden="true" /><span><TextFadeIn as="span" delay={0.95}>{"Full-Stack"}</TextFadeIn></span></a>
            <a href="/#services"><Sparkles size={21} aria-hidden="true" /><span><TextFadeIn as="span" delay={1}>{"UI & Motion"}</TextFadeIn></span></a>
          </motion.div>}
        </div>
      </div>
    </section>
  );
}
