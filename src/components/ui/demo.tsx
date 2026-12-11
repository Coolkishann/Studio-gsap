"use client";

import Image from "next/image";
import { TextFadeIn } from "@/components/ui/text-fade-in";
import { WorldMap } from "@/components/ui/map";
import { flagUrl, networkConnections, networkLocations } from "@/lib/network-locations";

export default function MapDemo() {
  return (
    <section id="global-network" aria-labelledby="network-title" className="network-section relative z-2 flex min-h-0 flex-col items-center bg-transparent px-4 py-16 md:px-10 md:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-[#FF8C24]"><TextFadeIn as="span">LOCAL ROOTS. GLOBAL COLLABORATIONS.</TextFadeIn></p>
          <h2 id="network-title" className="section-title text-4xl text-white md:text-6xl"><TextFadeIn as="span">Global </TextFadeIn><em className="title-accent"><TextFadeIn as="span">Reach</TextFadeIn></em></h2>
          <TextFadeIn className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/65 md:text-lg">Great ideas travel. Kishan collaborates with founders, studios, and product teams across the globe to craft standout web experiences.</TextFadeIn>
        </div>
        <div className="mt-10 md:mt-14">
          <WorldMap dots={networkConnections} lineColor="#FF6B00" labelClassName="text-[10px]" />
        </div>
        <nav aria-label="Regions" className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          {networkLocations.map(location => (
            <a key={location.code} href={location.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-xs text-white/65 transition-colors hover:text-[#FF8C24] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B00]">
              <Image src={flagUrl(location.flag)} alt="" width={22} height={16} unoptimized />
              <TextFadeIn as="span">{location.label}</TextFadeIn>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
