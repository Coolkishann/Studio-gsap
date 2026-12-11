"use client";

import { useId, useRef } from "react";
import { useInView } from "framer-motion";
import styles from "./InfinityThreads.module.css";

// Sample silky overlapping blend-mesh wave ribbons sweeping from top-right to bottom-left.
function buildWaveBand(
  count: number,
  spreadWidth: number,
  phaseOffset: number,
  ampPrimary: number,
  ampSecondary: number,
  startShiftX: number,
  startShiftY: number,
  endShiftX: number,
  endShiftY: number,
) {
  const steps = 160;
  return Array.from({ length: count }, (_, index) => {
    const ratio = count > 1 ? index / (count - 1) - 0.5 : 0; // -0.5 to 0.5
    const points = Array.from({ length: steps + 1 }, (__, step) => {
      const t = step / steps;
      // Diagonal spine from top-right to bottom-left
      const baseX = (1060 + startShiftX) - (1120 + startShiftX - endShiftX) * t;
      const baseY = (-40 + startShiftY) + (680 - startShiftY + endShiftY) * t;

      // Envelope pinches softly near edges and opens through the mid-span
      const pinch = 0.32 + 0.68 * Math.sin(t * Math.PI);
      const twist = Math.cos(t * Math.PI * 1.6 + phaseOffset);
      const ribbonOffset = ratio * spreadWidth * pinch * (0.65 + 0.55 * twist);

      const wave =
        Math.sin(t * Math.PI * 2.1 + phaseOffset + ratio * 0.85) * ampPrimary * pinch +
        Math.cos(t * Math.PI * 3.2 - phaseOffset + ratio * 0.45) * ampSecondary * Math.sin(t * Math.PI);

      const totalOffset = ribbonOffset + wave;
      // Offset perpendicular to diagonal
      const x = baseX + 0.52 * totalOffset;
      const y = baseY + 0.85 * totalOffset;
      return `${step === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    });
    return {
      d: points.join(" "),
      ratio,
    };
  });
}

const bandA = buildWaveBand(24, 150, 0.15, 72, 24, 0, -10, 0, 20);
const bandB = buildWaveBand(18, 125, 1.85, 58, 20, 45, 75, -35, -55);
const allStrands = [
  ...bandA.map((s, i) => ({ ...s, band: "a" as const, index: i })),
  ...bandB.map((s, i) => ({ ...s, band: "b" as const, index: i })),
];

export default function InfinityThreads() {
  const gradientAId = useId();
  const gradientBId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { amount: 0.1 });

  return (
    <div ref={containerRef} className={styles.container} data-running={inView} aria-hidden="true">
      <svg viewBox="0 0 1000 600" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id={gradientAId} x1="1000" y1="0" x2="0" y2="600" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF3D00" stopOpacity="0.9" />
            <stop offset="0.45" stopColor="#FF7A00" stopOpacity="0.95" />
            <stop offset="0.82" stopColor="#FFB347" stopOpacity="0.85" />
            <stop offset="1" stopColor="#FFE0B2" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id={gradientBId} x1="1000" y1="40" x2="0" y2="560" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF6B00" stopOpacity="0.7" />
            <stop offset="0.5" stopColor="#FF9A3C" stopOpacity="0.85" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        {allStrands.map((strand) => {
          const edgeFade = 1 - Math.abs(strand.ratio) * 1.15;
          const opacity = Math.max(0.14, edgeFade * (strand.band === "a" ? 0.48 : 0.36));
          return (
            <path
              key={`${strand.band}-${strand.index}`}
              className={styles.thread}
              d={strand.d}
              pathLength={1000}
              stroke={`url(#${strand.band === "a" ? gradientAId : gradientBId})`}
              style={{
                opacity,
                animationDelay: `${strand.index * 0.025}s`,
              }}
            />
          );
        })}
        <g className={styles.traveler}>
          <path className={styles.trail} d={bandA[12].d} pathLength={1000} stroke="#FF8C24" />
          <path className={styles.head} d={bandA[12].d} pathLength={1000} stroke="#FFFFFF" />
        </g>
      </svg>
    </div>
  );
}
