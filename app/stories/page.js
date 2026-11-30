import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { stories } from "../data/portfolio";

export default function StoriesPage() {
  return (
    <main className="page-shell">
      <section className="page-hero page-hero-compact">
        <div className="inner-wrap">
          <span className="eyebrow eyebrow-dark">Stories</span>
          <h1>Thoughts, lessons, and the path behind the work.</h1>
          <p>
            A closer look at the mindset, learning habits, and experiences that shaped my work and growth.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="inner-wrap story-grid-page">
          {stories.map((story) => (
            <article key={story.id} className="panel story-card-page">
              <Image src={story.image} alt={story.title} width={600} height={320} className="story-image" />
              <div className="story-content">
                <h3>{story.title}</h3>
                <p>{story.excerpt}</p>
                <Link href={`/stories/${story.slug}`} className="secondary-link">
                  Read story
                  <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
