import Link from "next/link";
import { ArrowRight, Briefcase, Compass, GraduationCap, Sparkles } from "lucide-react";

const values = [
  {
    title: "Continuous Learning",
    text: "I believe technical growth only stays valuable when it is paired with curiosity and practical use.",
    icon: Sparkles,
  },
  {
    title: "User-first Thinking",
    text: "Good systems are built around clarity, usability, and the real needs of the people using them.",
    icon: Compass,
  },
  {
    title: "Career Discipline",
    text: "I focus on strong execution, dependable work, and professional communication in every task I take on.",
    icon: Briefcase,
  },
];

export default function AboutPage() {
  return (
    <main className="page-shell">
      <section className="page-hero page-hero-compact">
        <div className="inner-wrap">
          <span className="eyebrow eyebrow-dark">About Me</span>
          <h1>Professional, practical, and shaped by real-world work.</h1>
          <p>
            I’m a technology-focused professional with a strong background in training,
            operational support, and digital systems. My work combines technical curiosity
            with a disciplined mindset for solving practical problems and delivering value.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="inner-wrap section-grid about-story-grid">
          <div className="panel">
            <h2>My story</h2>
            <p>
              I started with a strong interest in how digital systems work and how they can
              help people solve everyday problems. Over time, that curiosity developed into a
              focus on technical learning, web development, process improvement, and structured
              communication.
            </p>
            <p>
              My background includes operational supervision, technical support, and training,
              which has helped me build a balanced approach to technology: practical, people-focused,
              and solution-driven. I enjoy building systems that are useful, clear, and reliable.
            </p>
          </div>

          <div className="panel checklist-panel">
            <h3>What I value</h3>
            <ul>
              {values.map(({ title, text, icon: Icon }) => (
                <li key={title}>
                  <Icon size={16} />
                  <div>
                    <strong>{title}</strong>
                    <span>{text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="content-section alt-section">
        <div className="inner-wrap">
          <div className="section-heading center">
            <span className="eyebrow eyebrow-dark">Journey</span>
            <h2>Learning, technical growth, and career direction.</h2>
          </div>

          <div className="timeline narrow-timeline">
            {[
              "Started with a strong interest in technology and digital systems.",
              "Built practical understanding through project work, support tasks, and technical learning.",
              "Moved into operational and training responsibilities that strengthened leadership and communication.",
              "Continued learning in software development, web technologies, and modern digital workflows.",
              "Working toward a future focused on meaningful product development and professional impact.",
            ].map((item, index) => (
              <div key={item} className="timeline-item panel">
                <div className="timeline-badge">0{index + 1}</div>
                <div className="timeline-copy">
                  <p>{item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="inner-wrap">
          <div className="section-heading center">
            <span className="eyebrow eyebrow-dark">Education</span>
            <h2>Academic foundation in computing and technology.</h2>
          </div>

          <div className="edu-bento">
            <div className="panel education-card large-card">
              <GraduationCap size={22} />
              <h3>Bachelor of Computer Application</h3>
              <p>
                Built a foundation in programming, software fundamentals, database systems,
                networking and practical digital problem solving.
              </p>
            </div>
            <div className="panel education-card">
              <h4>Relevant focus areas</h4>
              <ul>
                <li>Programming</li>
                <li>Database systems</li>
                <li>Web technology</li>
                <li>Networking</li>
                <li>Software basics</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section cta-section">
        <div className="inner-wrap">
          <div className="cta-banner panel">
            <div>
              <span className="eyebrow eyebrow-dark">Let’s connect</span>
              <h3>Looking for a professional with practical technology and operations insight?</h3>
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
