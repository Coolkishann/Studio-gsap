import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Compass, Code2, MessagesSquare, TrendingUp } from "lucide-react";
import Hero from "@/components/Hero";
import ReverseScrollMask from "@/components/ReverseScrollMask";
import Footer from "@/components/Footer";
import styles from "@/components/InnerPages.module.css";
import "@/components/LightSections.css";

export const metadata: Metadata = {
  title: "About | kishan",
  description: "Meet Kishan — a creative web developer and designer crafting thoughtful websites, interactive experiences, and full-stack applications.",
};

const values = [  
  { icon: Compass, title: "Clarity comes first.", text: "I start with the user, the story, and what success looks like. Every layout and animation decision serves a clear purpose." },
  { icon: Code2, title: "Built with care.", text: "Crisp interfaces, smooth motion choreography, and responsive engineering ensure every experience feels effortless across devices." },
  { icon: MessagesSquare, title: "Direct collaboration.", text: "Honest conversations, transparent milestones, and rapid iteration from early wireframes through production deployment." },
  { icon: TrendingUp, title: "Engineered to scale.", text: "From portfolio launches to full-stack platforms, I write maintainable TypeScript and React code built for what comes next." },
];
const team = [
  { number: "01", title: "UI & motion design", text: "Shaping brands and ideas into intuitive interfaces with expressive typography and purposeful motion.", initials: "UI" },
  { number: "02", title: "Frontend engineering", text: "Building fast, accessible experiences with React, Next.js, TypeScript, GSAP, and Three.js.", initials: "FE" },
  { number: "03", title: "Full-stack systems", text: "Connecting clean frontends with Node.js APIs, authentication, and PostgreSQL databases.", initials: "FS" },
];

export default function AboutPage() {
  notFound();
  return (
    <main className={styles.aboutPage}>
      <div className={styles.aboutGradient}>
      <Hero variant="about" />
      <ReverseScrollMask>
      <div className={`${styles.page} ${styles.storySurface}`}>

      <section id="our-story" className={`${styles.section} ${styles.story}`} aria-labelledby="story-title">
        <div><p className={styles.eyebrow}>A LITTLE ABOUT ME</p><h2 id="story-title">Thoughtful craft.<br /><em>Limitless possibilities.</em></h2></div>
        <div className={styles.storyCopy}><p>I&apos;m Kishan — a creative web developer and designer building expressive websites, interactive interfaces, and full-stack web applications.</p><p>Based in Mumbai and collaborating with clients and teams worldwide, my approach blends visual storytelling with solid engineering. I sweat the details of typography, scroll feel, and code architecture.</p><p>Whether you&apos;re launching something new or leveling up an existing product, I&apos;m excited to help bring your next big idea to the web.</p><Link className={styles.textLink} href="/contact">Let&apos;s connect <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
      </section>
      </div>

      </ReverseScrollMask>
      </div>

      <div className={`light-sections ${styles.page}`}>
      <section className={`${styles.section} ${styles.valuesSection}`} aria-labelledby="values-title">
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>HOW I WORK</p><h2 id="values-title">More than code.<br /><em>A craft.</em></h2></div><p className={styles.description}>Great products come from curiosity and care. Here&apos;s what you can expect when working with me.</p></div>
        <div className={styles.values}>{values.map(({ icon: Icon, title, text }, index) => <article key={title}><div className={styles.valueTop}><Icon size={26} strokeWidth={1.5} aria-hidden="true" /><span>0{index + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className={styles.section} aria-labelledby="team-title">
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>CORE DISCIPLINES</p><h2 id="team-title">Different skills.<br /><em>One cohesive craft.</em></h2></div><p className={styles.description}>Design, motion, and full-stack engineering working together around your product goals.</p></div>
        <div className={styles.team}>{team.map((member) => <article key={member.initials}><div className={styles.teamVisual} aria-hidden="true"><span>{member.initials}</span><small>KISHAN / {member.number}</small></div><h3>{member.title}</h3><p>{member.text}</p></article>)}</div>
        <div className={styles.teamCta}><p>Have a project or role in mind? Let&apos;s build something memorable.</p><Link href="/contact" className={styles.primaryButton}>Get in touch <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
      </section>
      <Footer />
      </div>
    </main>
  );
}
