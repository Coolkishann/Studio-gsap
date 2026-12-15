"use client";
import { TextFadeIn, TextFadeInScope } from "@/components/ui/text-fade-in";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: "01", title: "Animated", subtitle: "Websites",
    image: "/assets/services/animated-websites.jpg",
    imageAlt: "Studio laptop mockup on a warm amber-orange backdrop displaying an animated creative portfolio website",
    description: "Expressive portfolio and brand websites brought to life with smooth motion, scroll storytelling, and responsive craft.",
    tags: ["GSAP animations", "Responsive UI", "Creative frontend"],
  },
  {
    id: "02", title: "Full-Stack", subtitle: "Web Apps",
    image: "/assets/services/fullstack-apps.jpg",
    imageAlt: "Studio display and workstation mockup on a warm orange backdrop showing a full-stack SaaS analytics dashboard",
    description: "End-to-end web applications with clean interfaces, reliable APIs, authentication, and connected databases.",
    tags: ["React & Next.js", "Node.js & APIs", "PostgreSQL"],
  },
  {
    id: "03", title: "Interactive", subtitle: "3D & WebGL",
    image: "/assets/services/interactive-3d.jpg",
    imageAlt: "Studio display mockup on a warm tangerine backdrop showcasing an interactive 3D WebGL shader experience",
    description: "Immersive shader visuals, 3D scenes, and playful micro-interactions that turn a visit into an experience worth exploring.",
    tags: ["Three.js & WebGL", "Custom shaders", "Micro-interactions"],
  },
  {
    id: "04", title: "Product", subtitle: "& Commerce",
    image: "/assets/services/product-commerce.jpg",
    imageAlt: "Studio laptop mockup on a warm peach-terracotta backdrop presenting a modern e-commerce storefront",
    description: "Custom storefronts, SaaS dashboards, and tailored digital platforms engineered for clarity and performance.",
    tags: ["Custom storefronts", "Admin dashboards", "API integrations"],
  },
];

const slideEntryOffset = (index: number) => {
  switch (index % 4) {
    case 0:
      return { x: 0, y: 90, opacity: 0, scale: 1.06 };
    case 1:
      return { x: 110, y: 0, opacity: 0, scale: 1.06 };
    case 2:
      return { x: 0, y: -90, opacity: 0, scale: 1.06 };
    default:
      return { x: -110, y: 0, opacity: 0, scale: 1.06 };
  }
};

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionInView = useInView(containerRef, { amount: 0.2 });
  const reducedMotion = useReducedMotion();
  const [activeService, setActiveService] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".service-card") as HTMLElement[];
      const scenes = [{ index: 0, time: 0 }];
      let lastActive = 0;
      setActiveService(0);

      // Initial setup for the fanned-out stack look
      cards.forEach((card, i) => {
        gsap.set(card, {
          y: -i * 35, // Staggered upwards
          scale: 1 - (i * 0.04), // Slightly smaller behind
          opacity: 1,
          visibility: "visible",
          zIndex: cards.length - i
        });
      });

      const tl = gsap.timeline({
        onUpdate: function () {
          // Follow the same timeline as the cards. Cached transforms can use
          // vh rather than pixels, so comparing their numeric values selected
          // an outgoing card and left the visible card's text hidden.
          const time = this.time();
          let next = 0;
          for (const scene of scenes) {
            if (time >= scene.time) next = scene.index;
          }
          if (next !== lastActive) {
            lastActive = next;
            setActiveService(next);
          }
        },
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${cards.length * 110}%`,
          pin: true,
          scrub: 1,
        }
      });

      // Enter at a readable size; a large initial scale clips the heading
      // before the services section reaches its pinned position.
      tl.fromTo(cards[0],
        { scale: 0.98, y: 24 },
        { scale: 1, y: 0, duration: 0.6, ease: "power2.out" }
      );

      cards.forEach((card, i) => {
        if (i < cards.length - 1) {
          // Current card falls down FAST
          tl.to(card, {
            y: "120vh",
            scale: 0.9,
            rotation: 5,
            duration: 0.6, // Faster drop
            ease: "power3.in"
          });

          // All subsequent cards move forward in the stack FAST
          const nextCards = cards.slice(i + 1);
          nextCards.forEach((nextCard, nextIndex) => {
            tl.to(nextCard, {
              y: -nextIndex * 35,
              scale: 1 - (nextIndex * 0.04),
              duration: 0.6,
              ease: "power2.out"
            }, "<");
          });

          scenes.push({ index: i + 1, time: tl.duration() });

          // Hide only after the outgoing card is outside the viewport.
          tl.set(card, { visibility: "hidden" });

          // Small gap between drops
          tl.to({}, { duration: 0.3 });
        }
      });

      const lastCard = cards[cards.length - 1];
      const panel = lastCard.querySelector<HTMLElement>(".service-panel")!;
      const stage = containerRef.current?.closest(".services-stage");
      const branding = document.querySelector(".branding-fixed");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const exitDuration = reduced ? 0.01 : 0.65;

      // Expand the last surface into the background of the light sections.
      // Every part shares the scroll timeline, including reverse scrolling.
      tl.addLabel("light-reveal");
      tl.to(lastCard, {
        scale: reduced ? 1 : 3,
        duration: exitDuration,
        ease: "power2.inOut",
      }, "light-reveal");
      tl.to(Array.from(panel.children), {
        opacity: 0,
        duration: exitDuration * 0.4,
        ease: "power1.out",
      }, "light-reveal");
      tl.to(panel, {
        backgroundColor: "#FAFAFA",
        backgroundImage: "none",
        borderColor: "#E5E5E5",
        boxShadow: "0 0 0 rgba(0,0,0,0)",
        borderRadius: 0,
        duration: exitDuration * 0.8,
        ease: "power1.inOut",
      }, "light-reveal");
      tl.to([containerRef.current, stage].filter(Boolean), {
        backgroundColor: "#FAFAFA",
        duration: exitDuration,
        ease: "power1.inOut",
      }, "light-reveal");
      if (branding) tl.to(branding, {
        color: "#0A0A0A",
        duration: exitDuration,
        ease: "power1.inOut",
      }, "light-reveal");
      tl.set(lastCard, { visibility: "hidden" });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" aria-label="Capabilities" ref={containerRef} className="services-section">
      <div className="services-glow" aria-hidden="true" />
      {services.map((service, i) => {
        const isImageVisible = !!reducedMotion || (sectionInView && activeService === i);
        const hiddenState = slideEntryOffset(i);
        return (
          <div key={service.id} className="service-card" style={{ zIndex: services.length - i }}>
            <TextFadeInScope active={activeService === i}>
            <article className="service-panel" aria-labelledby={`service-${service.id}`}>
              <div className="service-left">
                <div className="service-topline">
                  <span className="service-brand-label">
                    <TextFadeIn as="span">{"PORTFOLIO / WHAT I BUILD"}</TextFadeIn></span>
                </div>
                <div className="service-content">
                  <div>
                    <h2 id={`service-${service.id}`} className="section-title">
                      <TextFadeIn as="span">{service.title}</TextFadeIn><br /><em className="title-accent"><TextFadeIn as="span" delay={0.1}>{service.subtitle}</TextFadeIn></em>
                    </h2>
                    <TextFadeIn delay={0.15}>{service.description}</TextFadeIn>
                  </div>
                </div>
                <div className="service-bottomline">
                  <ul className="service-tags">
                    {service.tags.map((tag) => <li key={tag}><TextFadeIn as="span">{tag}</TextFadeIn></li>)}
                  </ul>
                </div>
              </div>
              <div className="service-symbol">
                <motion.div
                  className="service-image-motion"
                  initial={reducedMotion ? false : hiddenState}
                  animate={isImageVisible ? { x: 0, y: 0, opacity: 1, scale: 1 } : hiddenState}
                  transition={{ duration: reducedMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    width={640}
                    height={720}
                    sizes="(max-width: 768px) 0px, 46vw"
                    className="service-image"
                  />
                </motion.div>
              </div>
            </article>
            </TextFadeInScope>
          </div>
        );
      })}
    </section>
  );
}
