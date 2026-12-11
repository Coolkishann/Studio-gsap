"use client";
import { TextFadeIn } from "@/components/ui/text-fade-in";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SiReact, SiNextdotjs, SiTypescript, SiGreensock, SiThreedotjs, SiNodedotjs, SiPostgresql } from "react-icons/si";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Tools for animated websites and full-stack applications.
const skills = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "GSAP", icon: SiGreensock },
  { name: "Three.js", icon: SiThreedotjs },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "PostgreSQL", icon: SiPostgresql },
];

const SKILL_RADIUS = 400;

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const skillNameRef = useRef<HTMLDivElement>(null);
  const [skillName, setSkillName] = useState("React");

  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Blobs animation
      [blob1Ref, blob2Ref].forEach((ref, i) => {
        gsap.to(ref.current, {
          x: "random(-100, 100)",
          y: "random(-100, 100)",
          duration: "random(10, 20)",
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 2,
        });
      });

      const items = gsap.utils.toArray(".skill-item") as HTMLElement[];
      const radius = SKILL_RADIUS;
      const angleStep = (Math.PI * 2) / items.length;

      items.forEach((item, i) => {
        // Start index 0 at Math.PI (the leftmost point/apex)
        const angle = i * angleStep + Math.PI;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        gsap.set(item, {
          xPercent: -50,
          yPercent: -50,
          left: "50%",
          top: "50%",
          x: x,
          y: y,
          rotation: (angle * 180) / Math.PI + 90,
        });
      });

      let lastIndex = -1;

      // Create a master timeline for the section
      const mainTl = gsap.timeline({
        onUpdate: () => {
          const rotation = Number(gsap.getProperty(circleRef.current, "rotation"));
          const index = Math.min(skills.length - 1, Math.max(0, Math.round(-rotation / 360 * skills.length)));

          if (index !== lastIndex) {
            lastIndex = index;
            const currentSkill = skills[index];
            if (skillNameRef.current && currentSkill) {
              gsap.to(skillNameRef.current, {
                opacity: 0,
                scale: 0.8,
                duration: 0.1,
                overwrite: true,
                onComplete: () => {
                  if (skillNameRef.current) {
                    setSkillName(currentSkill.name);
                    gsap.to(skillNameRef.current, {
                      opacity: 1,
                      scale: 1,
                      duration: 0.3,
                      ease: "back.out(2)",
                      overwrite: true,
                    });
                  }
                },
              });
            }
          }
        },
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${skills.length * 300}`,
          scrub: 1,
          pin: true,
        }
      });

      // 1. Reveal from right side
      mainTl.from([".skills-heading", ".skill-name-container", circleRef.current], {
        x: 1500,
        opacity: 0,
        duration: 2,
        stagger: 0.2,
        ease: "power4.out"
      });

      // Visit each skill once, ending at PostgreSQL without looping to React.
      mainTl.to(circleRef.current, {
        rotation: -360 * (skills.length - 1) / skills.length,
        ease: "none",
        duration: 10, // Proportional distance in the scrub
      }, "-=0.5");

      // 3. Exit back to right side
      mainTl.to([".skills-heading", ".skill-name-container", circleRef.current], {
        x: 1500,
        opacity: 0,
        duration: 2,
        stagger: 0.1,
        ease: "power4.in"
      }, ">");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>

      <section id="skills" aria-labelledby="skills-title" ref={containerRef} className="skills-section" style={{
        background: 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: '0 8vw',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Moving Gradient Blobs */}
        <div
          ref={blob1Ref}
          className="electric-blob"
          style={{
            width: "800px",
            height: "800px",
            background: "none",
            top: "50%",
            right: "-20%",
            transform: "translateY(-50%)",
            animation: "blobFloat1 12s ease-in-out infinite",
            willChange: "transform",
          }}
        />

        <div
          ref={blob2Ref}
          className="electric-blob"
          style={{
            width: "600px",
            height: "600px",
            background: "none",
            top: "20%",
            right: "10%",
            animation: "blobFloat2 10s ease-in-out infinite",
            willChange: "transform",
          }}
        />

        <div className="skills-heading" style={{ zIndex: 10, width: '35%' }}>
          <h3 style={{
            fontSize: "0.85rem",
            fontWeight: 700,
            letterSpacing: "0.15em",
            marginBottom: "1.2rem",
            color: "#fff",
            opacity: 0.6
          }}>
            <TextFadeIn as="span">{"TECH STACK"}</TextFadeIn></h3>
          <h2 id="skills-title" className="section-title" style={{
            fontSize: 'clamp(3rem, 6vw, 5.5rem)',
            lineHeight: 1.13,
          }}>
            <TextFadeIn as="span">{"Tools &"}</TextFadeIn><br /><em className="title-accent"><TextFadeIn as="span">{"skills."}</TextFadeIn></em>
          </h2>
          <p className="skills-description"><TextFadeIn as="span">{"The technologies I use to build animated websites and full-stack web applications."}</TextFadeIn></p>
        </div>

        {/* Current Skill Name - Centered between heading and circle */}
        <div className="skill-name-container" style={{
          zIndex: 10,
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          paddingRight: '12vw' // Offset to move away from circle
        }}>
          <div ref={skillNameRef} style={{
            fontSize: '1.5rem', // Smaller text to match reference
            color: '#fff',
            opacity: 1,
            fontWeight: 500,
            textAlign: 'center',
            letterSpacing: '0.02em',
            willChange: 'transform, opacity'
          }}>
            <TextFadeIn as="span" by="character">{skillName}</TextFadeIn>
          </div>
        </div>

        {/* Rotating Skill Icons Circle */}
        <div ref={circleRef} style={{
          position: 'absolute',
          right: `${250 - SKILL_RADIUS}px`,
          top: '50%',
          width: '100px',
          height: '100px',
          marginTop: '-50px',
          borderRadius: '50%',
          zIndex: 5,
          willChange: 'transform'
        }}>
          {skills.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <div key={skill.name} className="skill-item" title={skill.name} style={{
                position: 'absolute',
                width: '200px',
                height: '200px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                userSelect: 'none'
              }}>
                <Icon aria-hidden="true" style={{
                  width: '75%',
                  height: '75%',
                  rotate: '90deg',
                  color: i % 2 === 0 ? 'var(--bright-sky)' : 'var(--neon-ice)',
                  filter: 'drop-shadow(0 0 24px var(--glow))'
                }} />
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
