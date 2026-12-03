import Image from "next/image";
import HeroShowcase from "./components/HeroShowcase";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Star,
} from "lucide-react";
import { summaryStats, experience, education, projects, stories } from "./data/portfolio";

const skillGroups = [
  {
    title: "Frontend",
    items: ["Next.js", "React", "JavaScript", "Tailwind"],
    desc: "Responsive interfaces with a clear, accessible hierarchy.",
  },
  {
    title: "Backend",
    items: ["Node.js", "REST APIs", "SQL", "Authentication"],
    desc: "Practical service logic and dependable data flows.",
  },
  {
    title: "Operations",
    items: ["Training", "Process Design", "Team Support"],
    desc: "Structured systems that improve quality and execution.",
  },
  {
    title: "Development",
    items: ["Git", "GitHub", "VS Code", "Problem Solving"],
    desc: "Versioned, documented work with a product mindset.",
  },
];

export default function Home() {
  return (
    <>
      <main id="top" className="portfolio-page">
        <HeroShowcase />

        <section className="stats-strip" aria-label="Professional highlights">
          {summaryStats.map((stat) => (
            <div key={stat.label} className="stat-card">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </section>

        <section id="about" className="content-section">
          <div className="section-heading">
            <span className="eyebrow-dark">01 / Profile</span>
            <h2>Practical thinking, technical range.</h2>
          </div>

          <div className="about-grid">
            <div className="panel">
              <p>
                I bring together technical thinking and operational discipline to build useful
                systems, improve team performance, and create better experiences.
              </p>
              <p>
                My background includes technical training, operational supervision, web development,
                and solution-oriented problem solving. I turn complex work into clear, actionable systems.
              </p>
              <p>
                I continue to develop modern technical skills while applying a people-focused,
                quality-driven approach to software and service delivery.
              </p>
            </div>

            <div className="panel checklist-panel">
              <h3>Working principles</h3>
              <ul>
                <li><Star size={15} /> Technical training and mentorship</li>
                <li><Star size={15} /> Operational awareness</li>
                <li><Star size={15} /> Modern web development</li>
                <li><Star size={15} /> Clear documentation</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="experience" className="content-section alt-section">
          <div className="section-heading">
            <span className="eyebrow-dark">02 / Experience</span>
            <h2>Progress through responsibility.</h2>
          </div>

          <div className="timeline">
            {experience.map((item) => (
              <article key={item.role} className="timeline-item panel">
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
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="content-section">
          <div className="section-heading">
            <span className="eyebrow-dark">03 / Capabilities</span>
            <h2>Technical strengths, applied.</h2>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article key={group.title} className="skill-card panel">
                <div className="skill-icon"><Code2 size={18} /></div>
                <h3>{group.title}</h3>
                <p>{group.desc}</p>
                <div className="skill-tags">
                  {group.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="content-section alt-section">
          <div className="section-heading">
            <span className="eyebrow-dark">04 / Selected work</span>
            <h2>Useful ideas, thoughtfully built.</h2>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article key={project.title} className="project-card panel">
                <div className="project-head">
                  <span>{project.type}</span>
                  <ArrowUpRight size={16} />
                </div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="skill-tags">
                  {project.stack.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
                  View project
                  <ArrowRight size={15} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="content-section">
          <div className="section-heading">
            <span className="eyebrow-dark">05 / Education</span>
            <h2>Academic foundation and continuous growth.</h2>
          </div>

          <div className="education-grid">
            {education.map((item) => (
              <article key={item.degree} className="education-card panel">
                <span className="education-period">{item.period}</span>
                <h3>{item.degree}</h3>
                <p className="education-institution">{item.institution}</p>
                <p>{item.summary}</p>
                <div className="skill-tags">
                  {item.highlights.slice(0, 4).map((highlight) => (
                    <span key={highlight}>{highlight}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section alt-section">
          <div className="section-heading">
            <span className="eyebrow-dark">06 / Direction</span>
            <h2>Where capability becomes impact.</h2>
          </div>
          <div className="direction-grid">
            {[
              ["Software Engineering", "Clear, maintainable digital experiences."],
              ["Artificial Intelligence", "Practical data and AI fundamentals."],
              ["Technical Training", "Helping people develop capability."],
              ["Digital Operations", "Better workflows and service delivery."],
            ].map(([title, text]) => (
              <article key={title} className="direction-card panel">
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section">
          <div className="section-heading">
            <span className="eyebrow-dark">07 / Journal</span>
            <h2>Notes on growth and work.</h2>
          </div>

          <div className="story-grid">
            {stories.map((story) => (
              <article key={story.id} className="story-card panel">
                <Image
                  src={story.image}
                  alt={story.title}
                  width={600}
                  height={340}
                  className="story-image"
                />
                <div className="story-body">
                  <h3>{story.title}</h3>
                  <p>{story.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="content-section contact-section">
          <div className="contact-box panel">
            <div className="contact-copy">
              <span className="eyebrow">Let’s connect</span>
              <h2>Start a meaningful conversation.</h2>
              <p>
                Open to collaboration, professional opportunities, technical discussions,
                and work where technology and people intersect.
              </p>
            </div>
            <div className="contact-list">
              <a href="mailto:keshab@vkglobalservices.com.np">Email Keshab</a>
              <a href="https://wa.me/9779749844045" target="_blank" rel="noreferrer">Message on WhatsApp</a>
              <a href="/Keshab_KC__CV.pdf" target="_blank" rel="noreferrer">Download CV</a>
            </div>
          </div>

          <div className="social-row">
            {[
              ["GitHub", "https://github.com/kckeshab12"],
              ["LinkedIn", "https://www.linkedin.com/in/keshab-kc-33a099259/"],
              ["Facebook", "https://www.facebook.com/share/1S2Qcys13d/"],
              ["Instagram", "https://www.instagram.com/kesabkc12/"],
            ].map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="social-pill">
                {label}<ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <p className="footer-name">Keshab KC</p>
            <p>Technology, operations, and growth • {new Date().getFullYear()}</p>
          </div>
          <div className="footer-links">
            <a href="#top">Home</a>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>

    </>
  );
}
