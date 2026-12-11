import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import IndiaMap from "@/components/IndiaMap";
import { company } from "@/lib/company";
import styles from "@/components/InnerPages.module.css";
import "@/components/LightSections.css";

export const metadata: Metadata = {
  title: "Contact | kishan",
  description: "Get in touch with Kishan for animated websites, full-stack web applications, and creative development collaborations.",
};

export default function ContactPage() {
  notFound();
  return (
    <main className={`light-sections ${styles.page}`}>
      <div>
        <div className={styles.navbar}><Navbar tone="light" /></div>
        <section className={styles.contactHero} aria-labelledby="contact-title">
          <div className={styles.contactMapBackground} aria-hidden="true" inert>
            <IndiaMap />
          </div>
          <div className={styles.contactHeroText}>
            <h1 id="contact-title">Great projects start<br />with a <span>conversation.</span></h1>
            <p>Based in India, collaborating worldwide. Share what you&apos;re building, and let&apos;s create a digital experience that stands out.</p>
          </div>
        </section>
      </div>
  <section className={`${styles.section} ${styles.trust}`} aria-labelledby="trust-title">
        <p className={styles.eyebrow}>PORTFOLIO HIGHLIGHTS</p>
        <h2 id="trust-title">Experience across design<br /><em>&amp; full-stack engineering.</em></h2>
        <div className={styles.stats}>
          <article><strong>30+</strong><h3>projects shipped</h3><p>From interactive portfolios to full-stack web applications.</p></article>
          <article><strong>4+</strong><h3>years building</h3><p>Hands-on craft across React, Next.js, motion, and APIs.</p></article>
          <article><strong>100%</strong><h3>direct collaboration</h3><p>Work directly with me from concept to production launch.</p></article>
        </div>
      </section>
      <section id="enquiry" className={`${styles.section} ${styles.enquiry}`} aria-labelledby="enquiry-title">
        <div>
          <p className={styles.eyebrow}>START A CONVERSATION</p>
          <h2 id="enquiry-title">What can we<br /><em>build together?</em></h2>
          <p className={styles.description}>A custom portfolio, a full-stack web app, or an interactive product launch. Share your goals and I&apos;ll help map out the next step.</p>
          <div className={styles.contactLinks}>
            <a href={`mailto:${company.email}`}><Mail size={18} aria-hidden="true" /><span>{company.email}</span><ArrowUpRight size={16} aria-hidden="true" /></a>
            <a href={company.phoneHref}><Phone size={18} aria-hidden="true" /><span>{company.phone} (India)</span><ArrowUpRight size={16} aria-hidden="true" /></a>
            <a href={company.whatsapp} target="_blank" rel="noopener noreferrer"><span className={styles.onlineDot} /><span>Message me on WhatsApp</span><ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <ContactForm />
      </section>

      <section className={styles.section} aria-labelledby="location-title">
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>LOCATION</p><h2 id="location-title">Based in <em>Mumbai.</em></h2></div><a className={styles.textLink} href={company.directions} target="_blank" rel="noopener noreferrer">View on map <ArrowUpRight size={18} aria-hidden="true" /></a></div>
        <div className={styles.locationMap}>
          <iframe src={company.mapEmbed} title="Mumbai, India on Google Maps" width="1200" height="450" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
        </div>
      </section>

    
      <Faq />
      <Footer />
    </main>
  );
}
