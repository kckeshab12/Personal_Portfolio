import Link from "next/link";
import { ArrowRight, Layers3 } from "lucide-react";
import { services } from "../data/portfolio";

export default function ServicesPage() {
  return (
    <main className="page-shell">
      <section className="page-hero page-hero-compact">
        <div className="inner-wrap">
          <span className="eyebrow eyebrow-dark">Services</span>
          <h1>Practical technology support built around real needs.</h1>
          <p>
            I provide work grounded in usability, technical clarity, and solutions that are helpful in actual business and professional environments.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="inner-wrap services-grid">
          {services.map((service) => (
            <div key={service.title} className="panel service-card">
              <div className="service-icon"><Layers3 size={18} /></div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>
                {service.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="content-section cta-section">
        <div className="inner-wrap">
          <div className="cta-banner panel">
            <div>
              <span className="eyebrow eyebrow-dark">Ready to work together?</span>
              <h3>Need a dependable technology partner for a practical digital solution?</h3>
            </div>
            <Link href="/contact" className="primary-btn">
              Let’s talk
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
