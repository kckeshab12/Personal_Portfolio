import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { education } from "../data/portfolio";

export default function EducationPage() {
  return (
    <main className="page-shell">
      <section className="page-hero page-hero-compact">
        <div className="inner-wrap">
          <span className="eyebrow eyebrow-dark">Education</span>
          <h1>Academic foundation for a technology-focused career.</h1>
          <p>
            My education gave me the base for problem solving, structured thinking, and technology understanding that continues to support my professional work today.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="inner-wrap">
          <div className="timeline">
            {education.map((item) => (
              <div key={item.degree} className="timeline-item panel">
                <div className="timeline-badge">
                  <GraduationCap size={18} />
                </div>
                <div className="timeline-copy">
                  <div className="timeline-topline">
                    <h3>{item.degree}</h3>
                    <span>{item.period}</span>
                  </div>
                  <p className="company-name">{item.institution}</p>
                  <p>{item.summary}</p>
                  <div className="skill-tags compact-tags">
                    {item.highlights.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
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
              <span className="eyebrow eyebrow-dark">Academic background</span>
              <h3>Ready to grow further through real-world technical work and collaboration.</h3>
            </div>
            <Link href="/projects" className="primary-btn">
              View projects
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
