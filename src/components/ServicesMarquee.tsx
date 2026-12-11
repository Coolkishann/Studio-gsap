"use client";

import { TextFadeIn } from "@/components/ui/text-fade-in";
import { useState } from "react";
import { Code2, Globe, Layers3, Pause, Play, Search, Share2 } from "lucide-react";
import MarqueeAlongSvgPath from "@/components/fancy/blocks/marquee-along-svg-path";

const services = [
  { label: "Animated Websites", icon: Globe },
  { label: "Full-Stack Apps", icon: Code2 },
  { label: "Performance & SEO", icon: Search },
  { label: "Interactive UI", icon: Share2 },
  { label: "3D & WebGL", icon: Layers3 },
];
const infinityPath = "M180 220 C180 50 320 50 500 220 C680 390 820 390 820 220 C820 50 680 50 500 220 C320 390 180 390 180 220 Z";

export default function ServicesMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section id="connected-services" aria-labelledby="marquee-title" className="marquee-section relative z-2 bg-transparent px-4 py-16 md:px-10 md:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <div className="text-center">
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-[#FF8C24]"><TextFadeIn as="span">{"KISHAN'S CRAFT"}</TextFadeIn></p>
          <h2 id="marquee-title" className="section-title text-3xl text-white md:text-5xl"><TextFadeIn as="span">{"Every idea."}</TextFadeIn><br /><em className="title-accent"><TextFadeIn as="span">{"Connected."}</TextFadeIn></em></h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/60 md:text-base"><TextFadeIn as="span">{"Design, motion, and full-stack engineering working together to bring products to life."}</TextFadeIn></p>
        </div>
        <MarqueeAlongSvgPath path={infinityPath} viewBox="0 0 1000 440" className="services-path" baseVelocity={3} repeat={1} responsive slowdownOnHover showPath paused={paused}>
          {services.map(({ label, icon: Icon }) => <div key={label} className="marquee-service-card"><Icon size={24} aria-hidden="true" /><span><TextFadeIn as="span">{label}</TextFadeIn></span></div>)}
        </MarqueeAlongSvgPath>
        <div className="flex justify-center">
          <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-xs text-white/70 transition-colors hover:border-[#FF6B00] hover:text-[#FF8C24] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B00]">
            {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}<TextFadeIn as="span">{paused ? "Play animation" : "Pause animation"}</TextFadeIn>
          </button>
        </div>
      </div>
    </section>
  );
}
