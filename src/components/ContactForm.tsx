"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { company } from "@/lib/company";
import styles from "./InnerPages.module.css";

export default function ContactForm() {
  const [prepared, setPrepared] = useState(false);

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Project enquiry: ${data.get("service")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "Not provided"}`,
      `Country: ${data.get("country") || "Not provided"}`,
      `Service: ${data.get("service")}`,
      `Website plan: ${new URLSearchParams(window.location.search).get("plan") || "To be discussed"}`,
      "",
      String(data.get("message")),
    ].join("\n");
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  }

  return (
    <form className={styles.form} onSubmit={prepareEmail}>
      <div className={styles.formGrid}>
        <label>Full name <span aria-hidden="true">*</span><input name="name" autoComplete="name" required maxLength={120} placeholder="Your full name" /></label>
        <label>Email address <span aria-hidden="true">*</span><input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label>
        <label>Phone number<input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="Include your country code" /></label>
        <label>Country<input name="country" autoComplete="country-name" maxLength={80} placeholder="Where are you based?" /></label>
      </div>
      <label>I&apos;m interested in <span aria-hidden="true">*</span>
        <select name="service" required defaultValue="">
          <option value="" disabled>Select a project type</option>
          <option>Animated website</option><option>Full-stack web application</option><option>Interactive 3D &amp; WebGL</option><option>UI &amp; motion design</option><option>Freelance / contract role</option><option>Something else</option>
        </select>
      </label>
      <label>Tell me about your project <span aria-hidden="true">*</span><textarea name="message" rows={5} required minLength={10} maxLength={5000} placeholder="What are you building, and how can I help?" /></label>
      <div className={styles.formBottom}>
        <p>Opens your email app with your message ready to send.</p>
        <button className={styles.primaryButton} type="submit">Send inquiry <ArrowUpRight size={18} aria-hidden="true" /></button>
      </div>
      {prepared && <p role="status" className={styles.formStatus}>Your message is ready in your email app. Please send it there to reach Kishan. If the app did not open, email <a href={`mailto:${company.email}`}>{company.email}</a>.</p>}
    </form>
  );
}
