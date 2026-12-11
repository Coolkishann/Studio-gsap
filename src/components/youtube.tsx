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

type SlideConfig = {
  type: "search" | "text";
  parts: SlidePart[];
  bg: string;
  textColor: string;
  accentColor: string;
  cardBg?: string;
  cardBorder?: string;
};

const slides: SlideConfig[] = [
  {
    type: "search",
    parts: [
      { text: "Creative " },
      { text: "web developer", accent: true },
      { text: " portfolio" },
    ],
    bg: "#FFF0E5",
    textColor: "#0A0A0A",
    accentColor: "#EA580C",
    cardBg: "#FFFFFF",
    cardBorder: "#F5D0B5",
  },
  {
    type: "search",
    parts: [
      { text: "kishan", accent: true },
      { text: " — frontend & full-stack" },
    ],
    bg: "#0A0A0A",
    textColor: "#FFFFFF",
    accentColor: "#FF7A1A",
    cardBg: "#141414",
    cardBorder: "#2E2E2E",
  },
  {
    type: "text",
    parts: [
      { text: "Thoughtful interfaces. " },
      { text: "Expressive motion.", accent: true },
    ],
    bg: "#FF6B00",
    textColor: "#0A0A0A",
    accentColor: "#FFFFFF",
  },
  {
    type: "text",
    parts: [
      { text: "Designed with clarity. " },
      { text: "Engineered to perform.", accent: true },
    ],
    bg: "#050505",
    textColor: "#FFFFFF",
    accentColor: "#FF7A1A",
  },
];

function renderSlideParts(parts: SlidePart[], active: boolean, accentColor: string) {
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
        style={part.accent ? { color: accentColor } : undefined}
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
  const bgRefs = useRef<HTMLDivElement[]>([]);
  const exitBgRef = useRef<HTMLDivElement>(null);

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

      gsap.set([...bgRefs.current, exitBgRef.current].filter(Boolean), {
        clipPath: "circle(0% at 50% 50%)",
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
          end: () => `+=${window.innerHeight * 2.6}`,
          invalidateOnRefresh: true,
          scrub: 0.35,
          pin: true,
          anticipatePin: 1,
        },
      });

      // The intro is already readable when the section enters view.
      tl.to({}, { duration: 0.55 });

      // Step 1: Intro fades and zooms out
      tl.to([introRef.current, contentRef.current], {
        scale: 0.8,
        opacity: 0,
        duration: 0.35,
        ease: "power2.in",
      });

      // Step 2: Each slide appears one by one with a center-expanding background reveal
      slides.forEach((_, i) => {
        tl.to(
          bgRefs.current[i],
          {
            clipPath: "circle(150% at 50% 50%)",
            duration: 0.55,
            ease: "power2.out",
          },
        );

        tl.to(
          slidesRef.current[i],
          {
            opacity: 1,
            scale: 1,
            duration: 0.35,
            ease: "power2.out",
          },
          "<0.1",
        );

        tl.to({}, { duration: 0.65 });

        tl.to(slidesRef.current[i], {
          opacity: 0,
          scale: 1.05,
          duration: 0.28,
        });
      });

      // Step 3: Expand back to light surface from center so handoff to the next section is seamless
      if (exitBgRef.current) {
        tl.to(exitBgRef.current, {
          clipPath: "circle(150% at 50% 50%)",
          duration: 0.45,
          ease: "power2.out",
        }, "<0.05");
      }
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
      {/* Center-expanding background layers per scroll slide */}
      {slides.map((slide, i) => (
        <div
          key={`bg-${i}`}
          ref={(el) => {
            if (el) bgRefs.current[i] = el;
          }}
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            background: slide.bg,
            clipPath: "circle(0% at 50% 50%)",
            pointerEvents: "none",
          }}
        />
      ))}
      <div
        ref={exitBgRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background: "var(--background, #FAFAFA)",
          clipPath: "circle(0% at 50% 50%)",
          pointerEvents: "none",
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
                border: `1px solid ${slide.cardBorder ?? "var(--border)"}`,
                display: "flex",
                alignItems: "center",
                background: slide.cardBg ?? "var(--card)",
                backdropFilter: "blur(8px)",
                color: slide.textColor,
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
                {renderSlideParts(slide.parts, activeIndex === i, slide.accentColor)}
              </div>
              <div
                style={{
                  width: "60px",
                  borderLeft: `1px solid ${slide.cardBorder ?? "var(--border)"}`,
                  display: "grid",
                  placeItems: "center",
                  color: slide.accentColor,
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
                color: slide.textColor,
                fontSize: "clamp(2rem, 4vw, 4rem)",
                fontWeight: 400,
                letterSpacing: "-0.065em",
                textAlign: "center",
                maxWidth: "900px",
                padding: "0 6vw",
                lineHeight: 1.3,
              }}
            >
              <p style={{ margin: 0 }}>{renderSlideParts(slide.parts, activeIndex === i, slide.accentColor)}</p>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
