"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { socialLinks } from "../data/portfolio";

const initialState = { name: "", email: "", subject: "", message: "" };

export default function ContactPage() {
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !subject || !message) {
      setStatus({ type: "error", message: "Please complete all fields before sending your message." });
      return;
    }

    const mailto = new URLSearchParams({
      subject: `${subject} — ${name}`,
      body: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    window.location.href = `mailto:keshab@vkglobalservices.com.np?${mailto.toString()}`;
    setStatus({
      type: "success",
      message: "Your email app should open with your message. If it doesn’t, email me directly.",
    });
  };

  return (
    <main className="page-shell">
      <section className="page-hero page-hero-compact">
        <div className="inner-wrap">
          <span className="eyebrow eyebrow-dark">Contact</span>
          <h1>Let’s build something useful together.</h1>
          <p>
            Whether you’re discussing a project, an opportunity, or a technical conversation,
            I’m open to meaningful connections.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="inner-wrap contact-page-grid">
          <div className="panel contact-info-panel">
            <h2>Get in touch</h2>
            <div className="contact-list-stack">
              <a href="mailto:keshab@vkglobalservices.com.np">
                <Mail size={18} />
                keshab@vkglobalservices.com.np
              </a>
              <a href="https://wa.me/9779749844045" target="_blank" rel="noreferrer">
                <MapPin size={18} />
                Lalitpur, Nepal
              </a>
            </div>

            <div className="social-list-inline">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <form className="panel contact-form" onSubmit={handleSubmit}>
            <div className="field-grid">
              <label>
                <span>Name</span>
                <input name="name" value={formData.name} onChange={handleChange} placeholder="Your name" required />
              </label>
              <label>
                <span>Email</span>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required />
              </label>
            </div>

            <label>
              <span>Subject</span>
              <input name="subject" value={formData.subject} onChange={handleChange} placeholder="Project enquiry" required />
            </label>

            <label>
              <span>Message</span>
              <textarea name="message" value={formData.message} onChange={handleChange} rows={5} placeholder="Tell me a little about your idea..." required />
            </label>

            {status.message ? (
              <p className={status.type === "success" ? "form-status success" : "form-status error"}>{status.message}</p>
            ) : null}

            <button type="submit" className="primary-btn">
              Open email app
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </section>

      <section className="content-section cta-section">
        <div className="inner-wrap">
          <div className="cta-banner panel">
            <div>
              <span className="eyebrow eyebrow-dark">Quick response</span>
              <h3>Need a quick technical conversation or collaboration?</h3>
            </div>
            <Link href="/projects" className="primary-btn">
              Explore projects
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
