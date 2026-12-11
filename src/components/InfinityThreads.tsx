"use client";

import { useId, useRef } from "react";
import { useInView } from "framer-motion";
import styles from "./InfinityThreads.module.css";

// Sample a closed figure eight, starting at the center crossing.
function infinityPath(amplitude: number) {
  const points = Array.from({ length: 361 }, (_, index) => {
    const angle = (index / 360) * Math.PI * 2;
    const x = 500 + 430 * Math.sin(angle);
    const y = 300 + amplitude * Math.sin(angle) * Math.cos(angle);
    return `${index === 0 ? "M" : "L"}${x.toFixed(3)},${y.toFixed(3)}`;
  });
  return `${points.join(" ")} Z`;
}

const paths = Array.from({ length: 6 }, (_, index) =>
  infinityPath(288 * (1 + index * 0.09)),
);

export default function InfinityThreads() {
  const gradientId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { amount: 0.1 });

  return (
    <div ref={containerRef} className={styles.container} data-running={inView} aria-hidden="true">
      <svg viewBox="0 0 1000 600" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id={gradientId} x1="70" y1="300" x2="930" y2="300" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF4500" />
            <stop offset="0.5" stopColor="#FF7A00" />
            <stop offset="1" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>
        {paths.map((path, index) => (
            <path
              key={index}
              className={styles.thread}
              d={path}
              pathLength={1000}
              stroke={`url(#${gradientId})`}
              style={{ animationDelay: `${index * 0.12}s` }}
            />
        ))}
        <g className={styles.traveler}>
          <path className={styles.trail} d={paths[3]} pathLength={1000} stroke="#FF6B00" />
          <path className={styles.head} d={paths[3]} pathLength={1000} stroke="#FFFFFF" />
        </g>
      </svg>
    </div>
  );
}
