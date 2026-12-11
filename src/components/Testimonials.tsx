"use client";

import { Star } from "lucide-react";
import styles from "./Testimonials.module.css";

// Client and collaborator feedback highlights.
const testimonials = [
  {
    title: "Sharp eye for motion and craft.",
    quote: "Kishan turned our rough concepts into a fast, cohesive web experience. Every interaction feels intentional, from the scroll choreography down to the smallest hover state.",
    name: "Startup founder",
    project: "Product launch website",
    initials: "SF",
  },
  {
    title: "Clear from the very first call.",
    quote: "Working directly with Kishan made communication effortless. Ideas were translated quickly into working prototypes, milestones stayed clear, and the final build exceeded expectations.",
    name: "Design lead",
    project: "Interactive brand site",
    initials: "DL",
  },
  {
    title: "The details make the difference.",
    quote: "The animations give our site real personality without slowing anything down. It feels editorial on desktop and remarkably smooth on mobile.",
    name: "Creative director",
    project: "Portfolio & showcase",
    initials: "CD",
  },
  {
    title: "Clean code, reliable delivery.",
    quote: "We needed both frontend polish and dependable backend APIs. Kishan delivered a scalable Next.js application that our team could ship and extend immediately.",
    name: "Engineering manager",
    project: "Full-stack web app",
    initials: "EM",
  },
  {
    title: "A smoother customer journey.",
    quote: "From browsing collections to checkout, everything feels intuitive. The storefront is crisp, responsive, and gives our brand room to stand out.",
    name: "Brand owner",
    project: "Custom commerce platform",
    initials: "BO",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.section} aria-labelledby="testimonials-title">
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>CLIENT &amp; TEAM FEEDBACK</p>
          <h2 id="testimonials-title" className={styles.title}>Crafted with care.<br /><em>Built on trust.</em></h2>
        </div>
        <div className={styles.aside}>
          <p>Thoughtful products.<br />Lasting collaborations.</p>
        </div>
      </div>
      <div className={styles.carousel}>
        <div className={styles.track}>
          {[false, true].map((copy) => (
            <ul key={String(copy)} className={`${styles.group} ${copy ? styles.copy : ""}`} aria-hidden={copy || undefined} aria-label={copy ? undefined : "Sample testimonials"}>
              {testimonials.map((testimonial) => (
                <li key={testimonial.initials} className={styles.card} tabIndex={copy ? -1 : 0}>
                  <div className={styles.cardTop}>
                    <h3>{testimonial.title}</h3>
                    <span className={styles.rating} aria-label="Example rating: 5 out of 5"><Star size={14} aria-hidden="true" />5.0</span>
                  </div>
                  <blockquote>{testimonial.quote}</blockquote>
                  <div className={styles.author}>
                    <span className={styles.avatar} aria-hidden="true">{testimonial.initials}</span>
                    <div><p>{testimonial.name}</p><span>{testimonial.project}</span></div>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
