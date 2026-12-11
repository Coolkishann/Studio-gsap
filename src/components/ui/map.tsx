"use client";

import { useId, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import DottedMap, { type MapData } from "dotted-map/without-countries";
import Image from "next/image";
import { useTheme } from "next-themes";
import mapData from "@/lib/world-map.json";
import { TextFadeIn } from "@/components/ui/text-fade-in";

export interface MapLocation { lat: number; lng: number; label?: string; }
export interface MapProps {
  dots?: Array<{ start: MapLocation; end: MapLocation }>;
  lineColor?: string;
  showLabels?: boolean;
  labelClassName?: string;
  animationDuration?: number;
  loop?: boolean;
}

export function WorldMap({ dots = [], lineColor = "#FF6B00", showLabels = true, labelClassName = "text-sm", animationDuration = 2, loop = true }: MapProps) {
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);
  const { resolvedTheme, forcedTheme } = useTheme();
  const reducedMotion = useReducedMotion();
  const id = useId().replace(/:/g, "");
  const gradientId = `map-path-${id}`, glowId = `map-glow-${id}`;
  const map = useMemo(() => new DottedMap({ map: mapData as MapData }), []);
  const svgMap = useMemo(() => map.getSVG({ radius: 0.22, color: (forcedTheme || resolvedTheme) === "light" ? "#FF6B0070" : "#FF8C2460", shape: "circle", backgroundColor: "transparent" }), [map, resolvedTheme, forcedTheme]);
  const project = (location: MapLocation) => {
    const point = map.getPin(location);
    return point ? { x: point.x * 800 / map.image.width, y: point.y * 400 / map.image.height } : null;
  };
  const locations = Array.from(new Map(dots.flatMap(dot => [dot.start, dot.end]).map(location => [`${location.lat},${location.lng}`, location])).values());
  const duration = Math.max(0.1, animationDuration), stagger = 0.3;
  const totalTime = dots.length * stagger + duration, cycle = totalTime + 2;
  const shouldLoop = loop && !reducedMotion;

  return (
    <div className="relative isolate aspect-[2/1] w-full overflow-hidden rounded-2xl font-sans" role="group" aria-label="Illustrative worldwide connections. Focus or select a country to see its name.">
      <Image src={`data:image/svg+xml;utf8,${encodeURIComponent(svgMap)}`} className="pointer-events-none h-full w-full select-none object-fill [mask-image:linear-gradient(to_bottom,transparent,white_10%,white_90%,transparent)]" alt="Dotted world map" height={400} width={800} unoptimized draggable={false} />
      <svg viewBox="0 0 800 400" className="absolute inset-0 h-full w-full select-none" aria-label="Animated connections between countries">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor={lineColor} stopOpacity="0" /><stop offset="10%" stopColor={lineColor} /><stop offset="90%" stopColor="#FF8C24" /><stop offset="100%" stopColor="#FF8C24" stopOpacity="0" /></linearGradient>
          <filter id={glowId} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="1.5" result="glow" /><feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        {dots.map((dot, index) => {
          const start = project(dot.start), end = project(dot.end);
          if (!start || !end) return null;
          const path = `M ${start.x} ${start.y} Q ${(start.x + end.x) / 2} ${Math.min(start.y, end.y) - 50} ${end.x} ${end.y}`;
          const times = [0, index * stagger / cycle, (index * stagger + duration) / cycle, totalTime / cycle, 1];
          return (
            <g key={`${dot.start.label}-${dot.end.label}`} aria-hidden="true" className="pointer-events-none">
              <motion.path d={path} fill="none" stroke={`url(#${gradientId})`} strokeWidth="1.5" initial={{ pathLength: reducedMotion ? 1 : 0 }} animate={{ pathLength: shouldLoop ? [0, 0, 1, 1, 0] : 1 }} transition={reducedMotion ? { duration: 0 } : shouldLoop ? { duration: cycle, times, ease: "easeInOut", repeat: Infinity } : { duration, delay: index * stagger, ease: "easeInOut" }} />
              {shouldLoop && <motion.circle r="2.5" fill="#FF8C24" filter={`url(#${glowId})`} initial={{ offsetDistance: "0%", opacity: 0 }} animate={{ offsetDistance: ["0%", "0%", "100%", "100%", "100%"], opacity: [0, 0, 1, 0, 0] }} transition={{ duration: cycle, times, ease: "easeInOut", repeat: Infinity }} style={{ offsetPath: `path('${path}')` }} />}
            </g>
          );
        })}
        {locations.map((location, index) => {
          const point = project(location);
          if (!point) return null;
          const label = location.label || `Location ${index + 1}`, active = hoveredLocation === label;
          return (
            <g key={label}>
              <g role="button" tabIndex={0} aria-label={label} aria-pressed={active} className="map-location cursor-pointer" onMouseEnter={() => setHoveredLocation(label)} onMouseLeave={() => setHoveredLocation(null)} onFocus={() => setHoveredLocation(label)} onBlur={() => setHoveredLocation(null)} onClick={() => setHoveredLocation(active ? null : label)} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setHoveredLocation(active ? null : label); } if (event.key === "Escape") setHoveredLocation(null); }}>
                <circle cx={point.x} cy={point.y} r="12" fill="transparent" />
                <circle cx={point.x} cy={point.y} r={active ? 5 : 3} fill={lineColor} filter={`url(#${glowId})`} />
                {!reducedMotion && <circle cx={point.x} cy={point.y} r="3" fill={lineColor} opacity="0.5" pointerEvents="none"><animate attributeName="r" from="3" to="12" dur="2s" begin={`${index * 0.15}s`} repeatCount="indefinite" /><animate attributeName="opacity" from="0.6" to="0" dur="2s" begin={`${index * 0.15}s`} repeatCount="indefinite" /></circle>}
                <title>{label}</title>
              </g>
              {showLabels && location.label && <foreignObject x={Math.max(0, Math.min(700, point.x - 50))} y={Math.max(0, point.y - 34)} width="100" height="28" className="pointer-events-none"><div className="flex h-full items-center justify-center"><span className={`rounded-md border border-orange-400/30 bg-black/85 px-2 py-0.5 font-medium text-white ${labelClassName}`}><TextFadeIn as="span">{label}</TextFadeIn></span></div></foreignObject>}
            </g>
          );
        })}
      </svg>
      <AnimatePresence>
        {hoveredLocation && <motion.div key={hoveredLocation} initial={{ opacity: 0, y: reducedMotion ? 0 : 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.2 }} className="pointer-events-none absolute bottom-2 left-2 rounded-lg border border-orange-400/30 bg-black/90 px-3 py-2 text-sm font-medium text-white backdrop-blur-sm sm:bottom-4 sm:left-4" role="status"><TextFadeIn as="span">{hoveredLocation}</TextFadeIn></motion.div>}
      </AnimatePresence>
    </div>
  );
}
