import { ArrowUpRight, Check } from "lucide-react";
import { company } from "@/lib/company";
import styles from "./Pricing.module.css";

// Portfolio collaboration scopes tailored for client and product builds.
const plans = [
  { name: "Starter Site", label: "Single-page or brand launch", description: "A sharp, responsive website designed to showcase your product, work, or personal brand.", features: ["Up to 5 responsive sections or pages", "Smooth scroll & motion polish", "Essential SEO & speed setup", "One revision round"], featured: false },
  { name: "Full Website", label: "Multi-page & interactive", description: "A bespoke animated website with custom interactions, CMS setup, and tailored user journeys.", features: ["Up to 10 custom pages", "GSAP & Framer Motion storytelling", "Analytics & Core Web Vitals tuning", "Two revision rounds", "30 days of launch support"], featured: true },
  { name: "Web App", label: "Full-stack product build", description: "A complete full-stack web application or custom platform engineered from design to deployment.", features: ["React, Next.js & Node.js stack", "Auth, APIs & PostgreSQL setup", "Security & performance tuning", "Three revision rounds", "60 days of priority support"], featured: false },
];

export default function Pricing() {
  return (
    <section id="pricing" className={styles.section} aria-labelledby="pricing-title">
      <div className={styles.heading}>
        <div><p className={styles.eyebrow}>COLLABORATION / PROJECT SCOPES</p><h2 id="pricing-title">Flexible ways.<br /><em>To work together.</em></h2></div>
        <p className={styles.intro}>Whether you need a custom portfolio site, a product MVP, or dedicated frontend engineering, choose a starting scope that fits.</p>
      </div>
      <div className={styles.plans}>
        {plans.map((plan) => (
          <article key={plan.name} className={`${styles.plan} ${plan.featured ? styles.featured : ""}`}>
            <div className={styles.planTop}><p>{plan.label}</p>{plan.featured && <span>Most requested</span>}</div>
            <h3>{plan.name}</h3>
            <p className={styles.description}>{plan.description}</p>
            <div className={styles.price}>Custom quote<span>Tailored to your project scope</span></div>
            <a href={`mailto:${company.email}?subject=${encodeURIComponent(`Project inquiry: ${plan.name}`)}`} className={styles.button}>Inquire about {plan.name.toLowerCase()} <ArrowUpRight size={18} aria-hidden="true" /></a>
            <p className={styles.included}>WHAT&apos;S INCLUDED</p>
            <ul>{plan.features.map((feature) => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}</ul>
          </article>
        ))}
      </div>
      <p className={styles.note}>Looking for freelance support, contract work, or a custom build? <a href={`mailto:${company.email}?subject=Custom%20Project%20Inquiry`}>Let&apos;s discuss your project <ArrowUpRight size={14} aria-hidden="true" /></a></p>
    </section>
  );
}
