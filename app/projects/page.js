import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "../data/portfolio";

export default function ProjectsPage() {
  return (
    <main className="page-shell">
      <section className="page-hero page-hero-compact">
        <div className="inner-wrap">
          <span className="eyebrow eyebrow-dark">Projects</span>
          <h1>Focused, practical work that reflects real problem solving.</h1>
          <p>
            My projects are built around usability, clarity, and useful functionality across product, service, and digital workflow contexts.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="inner-wrap project-grid-page">
          {projects.map((project) => (
            <article key={project.title} className="panel project-card-page">
              <div className="project-head">
                <span>{project.type}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="skill-tags">
                {project.stack.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="project-card-actions">
                <Link href={`/projects/${project.slug}`} className="primary-btn btn-small">
                  View details
                </Link>
                <a href={project.link} target="_blank" rel="noreferrer" className="secondary-link">
                  GitHub
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section cta-section">
        <div className="inner-wrap">
          <div className="cta-banner panel">
            <div>
              <span className="eyebrow eyebrow-dark">Project interest</span>
              <h3>Need a developer who can turn ideas into useful, modern digital experiences?</h3>
            </div>
            <Link href="/contact" className="primary-btn">
              Contact me
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
