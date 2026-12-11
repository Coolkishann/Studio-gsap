"use client";

import { TextFadeIn } from "@/components/ui/text-fade-in";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { createGradientSlider } from "@/lib/gradient-slider";

const slides = [
  { image: "img01.webp", title: "Spatial Editorial Concept", alt: "Editorial spatial interface showcase study one" },
  { image: "img02.webp", title: "Botanical Studio Experience", alt: "Interactive studio concept study two" },
  { image: "img03.webp", title: "Architectural Portfolio Layout", alt: "Minimal architectural layout study three" },
  { image: "img04.webp", title: "Brand Identity & Motion", alt: "Visual identity and color study four" },
  { image: "img05.webp", title: "Interactive WebGL Study", alt: "Creative web showcase study five" },
  { image: "img06.webp", title: "Minimal Commerce Concept", alt: "Modern storefront design study six" },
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
        <h2 id="gradient-slider-title" className="section-title text-4xl text-white md:text-6xl"><TextFadeIn as="span">{"Selected"}</TextFadeIn><br /><em className="title-accent"><TextFadeIn as="span">{"Showcase"}</TextFadeIn></em></h2>
<p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/65 md:text-lg">
  <TextFadeIn as="span">
    {"A curated collection of visual studies, interactive interfaces, and web experiences crafted with attention to motion, typography, and engineering detail."}
  </TextFadeIn>
</p>      </motion.div>
      <motion.div ref={stageRef} data-lenis-prevent-horizontal className="gradient-slider-stage" role="region" aria-roledescription="carousel" aria-label="Interactive portfolio showcase carousel" aria-describedby="gradient-slider-help" tabIndex={0} {...reveal}>
        <div className="gradient-slider-cards">
          {slides.map((slide, index) => (
            <article data-gradient-card key={slide.image} className="gradient-slider-card" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}: ${slide.title}`}>
              <Image src={`/assets/gradient-slider/${slide.image}`} alt={slide.alt} width={360} height={450} unoptimized loading="eager" draggable={false} className="gradient-slider-image" />
            </article>
          ))}
        </div>
      </motion.div>
      <p id="gradient-slider-help" className="sr-only">Scroll down to continue through the artwork and the rest of the page. Drag horizontally or use arrow keys when focused to explore all six images.</p>
      <p className="sr-only" aria-live="polite" aria-atomic="true">Artwork {activeIndex + 1} of {slides.length}: {slides[activeIndex].title}</p>
    </section>
  );
}
