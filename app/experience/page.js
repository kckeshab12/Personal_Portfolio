import Link from "next/link";
import { ArrowRight, BriefcaseBusiness } from "lucide-react";
import { experience } from "../data/portfolio";

export default function ExperiencePage() {
  return (
    <main className="page-shell">
      <section className="page-hero page-hero-compact">
        <div className="inner-wrap">
          <span className="eyebrow eyebrow-dark">Experience</span>
          <h1>Career progression rooted in learning and execution.</h1>
          <p>
            My experience reflects a balance between technical responsibility, people leadership,
            and practical problem solving in real business environments.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="inner-wrap">
          <div className="timeline">
            {experience.map((item) => (
              <div key={item.role} className="timeline-item panel">
                <div className="timeline-badge">
                  <BriefcaseBusiness size={18} />
                </div>
                <div className="timeline-copy">
                  <div className="timeline-topline">
                    <h3>{item.role}</h3>
                    <span>{item.period}</span>
                  </div>
                  <p className="company-name">{item.company}</p>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section cta-section">
        <div className="inner-wrap">
          <div className="cta-banner panel">
            <div>
              <span className="eyebrow eyebrow-dark">Professional profile</span>
              <h3>Interested in experience-driven execution and digital growth?</h3>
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
