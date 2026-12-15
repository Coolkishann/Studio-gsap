"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import BrandLogo from "./BrandLogo";
import "./Footer.css";

export default function Footer() {
  const reducedMotion = useReducedMotion();

  return (
    <footer className="footer-container">
      <motion.div
        className="footer-bg-fill"
        aria-hidden="true"
        initial={reducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: reducedMotion ? 0 : 0.95, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="footer-inner">
        <div className="footer-middle">
          <div className="footer-meta">
            <p className="footer-company-name">Creative web developer &amp; designer crafting expressive websites and full-stack applications.</p>
            <div className="footer-meta-row">
              <p className="footer-year">© {new Date().getFullYear()} · All rights reserved.</p>
              <p className="footer-location">Based in Mumbai, India</p>
            </div>
          </div>
          <nav className="footer-links-grid" aria-label="Footer navigation">
            <Link href="/#services" className="footer-link">Capabilities</Link>
            <Link href="/#skills" className="footer-link">Tech stack</Link>
            <Link href="/#creative-playground" className="footer-link">Showcase</Link>
            <Link href="/#pricing" className="footer-link">Project scopes</Link>
            <Link href="/#faq" className="footer-link">FAQs</Link>
            <Link href="/#growth" className="footer-link">Highlights</Link>
          </nav>
        </div>
        <div className="footer-bottom-brand">
          <Link href="/" className="footer-main-brand" aria-label="KISHAN home">
            <BrandLogo className="footer-brand-wordmark" decorative />
          </Link>
        </div>
      </div>
    </footer>
  );
}
