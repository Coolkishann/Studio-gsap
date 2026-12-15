"use client";

import { TextFadeIn } from "@/components/ui/text-fade-in";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { createGradientSlider } from "@/lib/gradient-slider";

const slides = [
  {
    image: "img01.png",
    title: "NovaShape — GLSL Shader Power",
    alt: "NovaShape interactive GLSL particle shader website",
    href: "https://novashape.vercel.app",
    external: true,
  },
  {
    image: "img02.png",
    title: "kishan — Creative Portfolio",
    alt: "Kishan creative developer portfolio website",
    href: "#home",
    external: false,
  },
  {
    image: "img03.png",
    title: "SrcStash — Developer Resource Stash",
    alt: "SrcStash developer bookmarking and resource dashboard",
    href: "https://srcstash.vercel.app",
    external: true,
  },
  {
    image: "img04.png",
    title: "Motorola Edge 60 Fusion — Product Experience",
    alt: "Motorola Edge 60 Fusion product showcase landing page",
    href: "https://motorola-edge-60.vercel.app",
    external: true,
  },
  {
    image: "img05.png",
    title: "Kishan Vishwakarma — Full-Stack Portfolio",
    alt: "Kishan Vishwakarma full-stack MERN developer portfolio",
    href: "https://kishanvishwakarma.vercel.app",
    external: true,
  },
];

export default function GradientSlider() {
  const stageRef = useRef<HTMLDivElement>(null);
  const controller = useRef<ReturnType<typeof createGradientSlider> | null>(null);
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ["start end", "end start"] });
  const cardProgress = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  useMotionValueEvent(cardProgress, "change", progress => {
    if (!reducedMotion) controller.current?.setProgress(progress);
  });
  const reveal = {
    initial: reducedMotion ? false as const : { opacity: 0, y: 45 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: reducedMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] as const },
  };
  useEffect(() => {
    if (!stageRef.current) return;
    const slider = createGradientSlider(stageRef.current, null, setActiveIndex);
    controller.current = slider;
    if (!reducedMotion) slider.setProgress(cardProgress.get());
    return () => { slider.destroy(); controller.current = null; };
  }, [cardProgress, reducedMotion]);

  return (
    <section id="creative-playground" aria-labelledby="gradient-slider-title" className="gradient-slider-section relative z-6 bg-transparent py-20 md:py-28">
      <motion.div className="mx-auto max-w-3xl px-6 text-center" {...reveal}>
        <h2 id="gradient-slider-title" className="section-title text-4xl text-white md:text-6xl"><TextFadeIn as="span">{"Featured"}</TextFadeIn><br /><em className="title-accent"><TextFadeIn as="span">{"Projects"}</TextFadeIn></em></h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/65 md:text-lg">
          <TextFadeIn as="span">
            {"Interactive web experiences, developer tools, and full-stack applications — click any project to explore it live."}
          </TextFadeIn>
        </p>
      </motion.div>
      <motion.div ref={stageRef} data-lenis-prevent-horizontal className="gradient-slider-stage" role="region" aria-roledescription="carousel" aria-label="Featured portfolio projects carousel" aria-describedby="gradient-slider-help" tabIndex={0} {...reveal}>
        <div className="gradient-slider-cards">
          {slides.map((slide, index) => (
            <article data-gradient-card key={slide.image} className="gradient-slider-card" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}: ${slide.title}`}>
              <a
                href={slide.href}
                target={slide.external ? "_blank" : undefined}
                rel={slide.external ? "noopener noreferrer" : undefined}
                className="gradient-slider-link"
                draggable={false}
              >
                <Image src={`/assets/gradient-slider/${slide.image}`} alt={slide.alt} width={880} height={520} unoptimized loading="eager" draggable={false} className="gradient-slider-image" />
                <span className="gradient-slider-badge">
                  <span>{slide.title}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </a>
            </article>
          ))}
        </div>
      </motion.div>
      <p id="gradient-slider-help" className="sr-only">Scroll down to continue through the projects and the rest of the page. Drag horizontally, use arrow keys, or click any project card to open it.</p>
      <p className="sr-only" aria-live="polite" aria-atomic="true">Project {activeIndex + 1} of {slides.length}: {slides[activeIndex].title}</p>
    </section>
  );
}
