"use client";

import { useEffect, useId, useRef } from "react";
import styles from "./BendingMarquee.module.css";

const message = "designed with intent   ✳   crafted in code   ✳   portfolio by kishan   ✳   ";

/** Custom SVG marquee inspired by the supplied curved ribbon reference. */
export default function BendingMarquee() {
  const pathId = useId();
  const phraseRef = useRef<SVGTSpanElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const offsetRef = useRef(0);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previous = 0;
    let visible = false;
    let disposed = false;
    let period = 0;

    const tick = (time: number) => {
      if (previous && period > 0) {
        offsetRef.current = (offsetRef.current + Math.min(time - previous, 64) * 0.045) % period;
        textPathRef.current?.setAttribute("startOffset", String(-offsetRef.current));
      }
      previous = time;
      frame = window.requestAnimationFrame(tick);
    };

    const update = () => {
      window.cancelAnimationFrame(frame);
      previous = 0;
      if (!disposed && visible && !preference.matches) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    const measure = () => {
      if (disposed) return;
      period = phraseRef.current?.getComputedTextLength() ?? 0;
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    if (sectionRef.current) observer.observe(sectionRef.current);
    measure();
    void document.fonts.ready.then(measure);
    window.addEventListener("resize", measure);
    preference.addEventListener("change", update);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", measure);
      preference.removeEventListener("change", update);
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} aria-label="Kishan's approach">
      <p className={styles.srOnly}>Designed with intent. Crafted in code. Portfolio by kishan.</p>
      <div className={styles.ribbon} aria-hidden="true">
        <svg className={styles.canvas} viewBox="0 0 1440 340" focusable="false">
          <defs>
            <path id={pathId} d="M -1440 66 Q 720 318 2880 66" />
          </defs>
          <path className={styles.band} d="M 0 110 Q 720 152 1440 110 L 1440 238 Q 720 196 0 238 Z" />
          <text className={styles.text} xmlSpace="preserve">
            <textPath ref={textPathRef} href={`#${pathId}`} startOffset="0">
              {Array.from({ length: 12 }, (_, index) => (
                <tspan key={index} ref={index === 0 ? phraseRef : undefined}>{message}</tspan>
              ))}
            </textPath>
          </text>
        </svg>
      </div>
    </section>
  );
}
