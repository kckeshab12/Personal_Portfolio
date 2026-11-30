import Link from "next/link";
import { ArrowRight, Code2, Database, LayoutTemplate, Wrench } from "lucide-react";
import { skills } from "../data/portfolio";

const icons = [Code2, LayoutTemplate, Database, Wrench];

export default function SkillsPage() {
  return (
    <main className="page-shell">
      <section className="page-hero page-hero-compact">
        <div className="inner-wrap">
          <span className="eyebrow eyebrow-dark">Skills</span>
          <h1>Technical foundations and practical strengths.</h1>
          <p>
            My skill set blends development capability, technical understanding, and business-aware execution.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="inner-wrap skills-grid-page">
          {skills.map((group, index) => {
            const Icon = icons[index % icons.length];

            return (
              <div key={group.category} className="panel skill-category-panel">
                <div className="skill-category-header">
                  <div className="skill-icon">
                    <Icon size={18} />
                  </div>
                  <h3>{group.category}</h3>
                </div>
                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="content-section cta-section">
        <div className="inner-wrap">
          <div className="cta-banner panel">
            <div>
              <span className="eyebrow eyebrow-dark">Technical capability</span>
              <h3>Looking for someone who can combine systems thinking with modern development?</h3>
            </div>
            <Link href="/contact" className="primary-btn">
              Start a conversation
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
