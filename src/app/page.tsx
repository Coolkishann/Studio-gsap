"use client";
import { TextFadeIn } from "@/components/ui/text-fade-in";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MapDemo from "@/components/ui/demo";
import ServicesMarquee from "@/components/ServicesMarquee";
import Faq from "@/components/Faq";
// import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import BendingMarquee from "@/components/BendingMarquee";
import Skills from "@/components/Skills";
import Services from "@/components/Grading";
import GradientSlider from "@/components/GradientSlider";
import BusinessGrowth from "@/components/youtube";

import Footer from "@/components/Footer";
import "@/components/LightSections.css";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    // Fix for initial load issues and hydration
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main style={{ position: "relative", zIndex: 1 }}>
      {/* Fixed Name - Bottom Left */}
      {/* <div className="branding-fixed">
        <span><TextFadeIn as="span">{"kishan"}</TextFadeIn><br /><TextFadeIn as="span">{"Portfolio"}</TextFadeIn></span>
      </div> */}

      <div style={{ position: "relative", zIndex: 1 }}>
        <Hero />
      </div>

      <GradientSlider />
      <div style={{ position: "relative", zIndex: 2 }}>
        <About />
      </div>


      <div className="dark-sections">
      {/* <MapDemo /> */}
      {/* <ServicesMarquee /> */}

      <div style={{ position: "relative", zIndex: 3 }}>
        <Skills />
      </div>

      <div className="services-stage" style={{ position: "relative", zIndex: 5 }}>
        <Services />
      </div>
      </div>
      <div className="light-sections" style={{ position: "relative", zIndex: 4 }}>
        {/* <Testimonials /> */}
        <BusinessGrowth />
        <BendingMarquee />
        {/* <Pricing /> */}
        <Faq />
        <Footer />
      </div>
    </main>
  );
}
