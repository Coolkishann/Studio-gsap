"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { TextFadeIn } from "@/components/ui/text-fade-in";
import { company } from "@/lib/company";
import styles from "./Navbar.module.css";

const links = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/#creative-playground" },
  { label: "Capabilities", href: "/#services" },
  { label: "Scopes", href: "/#pricing" },
  { label: "FAQs", href: "/#faq" },
];

export default function Navbar({ tone = "dark" }: { tone?: "light" | "dark" }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.header
      className={styles.header}
      data-tone={tone}
      initial={reducedMotion ? false : { opacity: 0, y: -45 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reducedMotion ? 0 : 0.85,
        delay: reducedMotion ? 0 : 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <a className={styles.brand} href="/" aria-label="kishan home">
        <BrandLogo className={styles.wordmark} decorative />
      </a>
      <nav className={styles.nav} aria-label="Main navigation">
        {links.map(({ label, href }) => (
          <a key={href} href={href}>
            <TextFadeIn as="span">{label}</TextFadeIn>
          </a>
        ))}
      </nav>
      <a className={styles.button} href={`mailto:${company.email}?subject=Project%20Inquiry`}>
        <span className={styles.buttonLabel}>Get in Touch</span>
        <span className={styles.buttonIcon}><ArrowRight size={17} aria-hidden="true" /></span>
      </a>
    </motion.header>
  );
}
