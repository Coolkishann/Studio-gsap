"use client";

import { useId } from "react";
import styles from "./IndiaMap.module.css";

export default function IndiaMap() {
  const id = useId();
  return (
    <svg className={styles.map} viewBox="-8 -8 124 126" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-accent`} x1="0" y1="40" x2="55" y2="90" gradientUnits="userSpaceOnUse"><stop stopColor="#FF4D00" /><stop offset="1" stopColor="#FF8C24" /></linearGradient>
        <radialGradient id={`${id}-glow`}><stop stopColor="#FF4D00" stopOpacity="0.35" /><stop offset="0.55" stopColor="#FF6B00" stopOpacity="0.2" /><stop offset="1" stopColor="#FF8C24" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="45" cy="62" r="56" fill={`url(#${id}-glow)`} />
      <image href="/assets/india-dotted.svg" width="108" height="110" />
      <circle className={styles.pulse} cx="17.5" cy="67.55" r="6" stroke={`url(#${id}-accent)`} strokeWidth="0.5" />
      <circle cx="17.5" cy="67.55" r="3.2" fill={`url(#${id}-accent)`} fillOpacity="0.18" />
      <circle cx="17.5" cy="67.55" r="1.5" fill={`url(#${id}-accent)`} />
      <text x="22" y="68.6" className={styles.label}>Mumbai, India</text>
    </svg>
  );
}
