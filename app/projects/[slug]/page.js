import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { projects } from "../../data/portfolio";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default function ProjectDetailPage({ params }) {
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) {
    return (
      <main className="page-shell">
        <section className="content-section">
          <div className="inner-wrap">
            <div className="panel">
              <h2>Project not found</h2>
              <Link href="/projects" className="primary-btn">
                Back to projects
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <section className="page-hero page-hero-compact">
        <div className="inner-wrap">
          <Link href="/projects" className="back-link">
            <ArrowLeft size={16} />
            Back to projects
          </Link>
          <span className="eyebrow eyebrow-dark">{project.type}</span>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
        </div>
      </section>

      <section className="content-section">
        <div className="inner-wrap project-detail-layout">
          <div className="panel project-detail-copy">
            <h2>Project overview</h2>
            <p>{project.description}</p>

            <h3>Problem</h3>
            <p>{project.challenge}</p>

            <h3>Solution</h3>
            <p>{project.solution}</p>

            <div className="project-links-row">
              <a href={project.link} target="_blank" rel="noreferrer" className="primary-btn btn-small">
                View source
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="panel project-detail-side">
            <h3>Key features</h3>
            <ul className="feature-list">
              {project.features.map((feature) => (
                <li key={feature}><CheckCircle2 size={16} />{feature}</li>
              ))}
            </ul>

            <h3>Tech stack</h3>
            <div className="skill-tags">
              {project.stack.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
