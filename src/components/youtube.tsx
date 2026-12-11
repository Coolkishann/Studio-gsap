"use client";

import { TextFadeIn, TextFadeInScope } from "@/components/ui/text-fade-in";
import { useEffect, useRef, useState } from "react";
import { FiSearch as Search, FiMic as Mic } from "react-icons/fi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type SlidePart = {
  text: string;
  accent?: boolean;
};

const slides: Array<{ type: "search" | "text"; parts: SlidePart[] }> = [
  {
    type: "search",
    parts: [
      { text: "Creative " },
      { text: "web developer", accent: true },
      { text: " portfolio" },
    ],
  },
  {
    type: "search",
    parts: [
      { text: "kishan", accent: true },
      { text: " — frontend & full-stack" },
    ],
  },
  {
    type: "text",
    parts: [
      { text: "Thoughtful interfaces. " },
      { text: "Expressive motion.", accent: true },
    ],
  },
  {
    type: "text",
    parts: [
      { text: "Designed with clarity. " },
      { text: "Engineered to perform.", accent: true },
    ],
  },
];

function renderSlideParts(parts: SlidePart[], active: boolean) {
  let wordsBefore = 0;
  return parts.map((part, idx) => {
    const delay = wordsBefore * 0.07;
    wordsBefore += part.text.trim().split(/\s+/u).filter(Boolean).length;
    return (
      <TextFadeIn
        key={idx}
        as="span"
        active={active}
        delay={delay}
        staggerDelay={0.07}
        style={part.accent ? { color: "var(--section-link, #EA580C)" } : undefined}
      >
        {part.text}
      </TextFadeIn>
    );
  });
}

export default function BusinessGrowthShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<HTMLDivElement[]>([]);

  const [activeIndex, setActiveIndex] = useState(-1);
  const [introActive, setIntroActive] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ----------------------------
      // Initial States
      // ----------------------------
      gsap.set(introRef.current, {
        scale: 1,
        opacity: 1,
      });



      gsap.set(contentRef.current, {
        opacity: 1,
        y: 0,
      });

      gsap.set(slidesRef.current, {
        opacity: 0,
        scale: 0.95,
      });

      // ----------------------------
      // Main Timeline
      // ----------------------------
      let lastActive = -1;
      let lastIntro = true;
      const tl = gsap.timeline({
        onUpdate: () => {
          const introVisible = Number(gsap.getProperty(contentRef.current, "opacity")) > 0.1;
          if (introVisible !== lastIntro) {
            lastIntro = introVisible;
            setIntroActive(introVisible);
          }
          const next = slidesRef.current.findIndex(slide => Number(gsap.getProperty(slide, "opacity")) > 0.1);
          if (next !== lastActive) {
            lastActive = next;
            setActiveIndex(next);
          }
        },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 2.2}`,
          invalidateOnRefresh: true,
          scrub: 0.35,
          pin: true,
          anticipatePin: 1,
        },
      });

      // The intro is already readable when the white section enters view.
      tl.to({}, { duration: 0.65 });

      // Step 1: Intro fades and zooms out
      tl.to([introRef.current, contentRef.current], {
        scale: 0.8,
        opacity: 0,
        duration: 0.4,
        ease: "power2.in",
      });

      // Step 2: Each slide appears one by one
      slides.forEach((_, i) => {
        tl.to(slidesRef.current[i], {
          opacity: 1,
          scale: 1,
          duration: 0.4,
        });

        tl.to(
          {},
          {
            duration: 0.7,
          }
        );

        tl.to(slidesRef.current[i], {
          opacity: 0,
          scale: 1.05,
          duration: 0.3,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="growth"
      aria-label="Explore Kishan's portfolio"
      ref={sectionRef}
      style={{
        height: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Blue Glow Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "none",
          filter: "blur(30px)",
          opacity: activeIndex >= 0 ? 1 : 0, // Only show glow after intro
        }}
      />

      {/* Business growth intro */}
      <div
        ref={introRef}
        style={{
          position: "absolute",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "20px",
        }}
      >

        <TextFadeInScope active={introActive}>
        <div ref={contentRef} style={{ textAlign: "center" }}>
          <h3 style={{
            fontSize: "0.85rem",
            fontWeight: 700,
            letterSpacing: "0.15em",
            marginBottom: "1rem",
            color: "var(--section-secondary-text, #525252)",
            opacity: 1
          }}>
            <TextFadeIn as="span">{"KISHAN — WEB DEVELOPER & DESIGNER"}</TextFadeIn></h3>
          <h2 className="section-title" style={{
            color: "var(--section-text, #0A0A0A)",
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            lineHeight: 1.13,
          }}>
            <TextFadeIn as="span">{"Build your "}</TextFadeIn><em className="title-accent"><TextFadeIn as="span">{"vision."}</TextFadeIn></em>
          </h2>
        </div>
        </TextFadeInScope>
      </div>

      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          ref={(el) => {
            if (el) slidesRef.current[i] = el;
          }}
          style={{
            position: "absolute",
            zIndex: 3,
            opacity: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {slide.type === "search" ? (
            <div className="growth-search"
              style={{
                width: "min(700px, 80vw)",
                minHeight: "60px",
                padding: "12px 0",
                borderRadius: "16px",
                border: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                background: "var(--card)",
                backdropFilter: "blur(8px)",
                color: "var(--section-text, #111827)",
              }}
            >
              <div
                style={{
                  flex: 1,
                  padding: "0 20px",
                  fontSize: "clamp(0.8rem, 2.4vw, 1.1rem)",
                  whiteSpace: "normal",
                  overflow: "hidden",
                }}
              >
                {renderSlideParts(slide.parts, activeIndex === i)}
              </div>
              <div
                style={{
                  width: "60px",
                  borderLeft: "1px solid var(--border)",
                  display: "grid",
                  placeItems: "center",
                  color: "var(--section-link, #EA580C)",
                }}
              >
                <Search size={20} color="currentColor" />
              </div>
              <div
                style={{
                  width: "50px",
                  display: "grid",
                  placeItems: "center",
                  opacity: 0.8,
                }}
              >
                <Mic size={18} color="currentColor" />
              </div>
            </div>
          ) : (
            <div
              style={{
                color: "var(--section-text, #0A0A0A)",
                fontSize: "clamp(2rem, 4vw, 4rem)",
                fontWeight: 400,
                letterSpacing: "-0.065em",
                textAlign: "center",
                maxWidth: "900px",
                padding: "0 6vw",
                lineHeight: 1.3,
              }}
            >
              <p style={{ margin: 0 }}>{renderSlideParts(slide.parts, activeIndex === i)}</p>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
