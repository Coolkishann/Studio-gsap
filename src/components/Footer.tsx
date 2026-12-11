import Link from "next/link";
import BrandLogo from "./BrandLogo";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-top">
        {/* <p className="footer-tagline">
          <span className="footer-status-dot" aria-hidden="true" />
          Available for select freelance &amp; creative collaborations.
        </p> */}
        {/* <Link href="/contact" className="footer-domain">Let&apos;s work together</Link> */}
      </div>
      <div className="footer-middle">
        <Link href="/" className="footer-main-brand" aria-label="KISHAN home">
          <BrandLogo className="footer-brand-wordmark" decorative />
        </Link>
        <div className="footer-details">
          <p className="footer-company-name">Creative web developer &amp; designer crafting expressive websites and full-stack applications.</p>
          <nav className="footer-links-grid" aria-label="Footer navigation">
            <Link href="/#services" className="footer-link">Capabilities</Link>
            <Link href="/#skills" className="footer-link">Tech stack</Link>
            <Link href="/#creative-playground" className="footer-link">Showcase</Link>
            <Link href="/#pricing" className="footer-link">Project scopes</Link>
            <Link href="/#faq" className="footer-link">FAQs</Link>
            <Link href="/#growth" className="footer-link">Highlights</Link>
          </nav>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-year">© {new Date().getFullYear()} · All rights reserved.</p>
        <p className="footer-location">Based in Mumbai, India</p>
      </div>
    </footer>
  );
}
