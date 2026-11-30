import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { stories } from "../../data/portfolio";

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export default function StoryDetailPage({ params }) {
  const story = stories.find((item) => item.slug === params.slug);

  if (!story) {
    return (
      <main className="page-shell">
        <section className="content-section">
          <div className="inner-wrap">
            <div className="panel">
              <h2>Story not found</h2>
              <Link href="/stories" className="primary-btn">Back to stories</Link>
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
          <Link href="/stories" className="back-link">
            <ArrowLeft size={16} />
            Back to stories
          </Link>
          <span className="eyebrow eyebrow-dark">Story</span>
          <h1>{story.title}</h1>
        </div>
      </section>

      <section className="content-section">
        <div className="inner-wrap story-detail-wrap">
          <div className="panel story-detail-box">
            <Image src={story.image} alt={story.title} width={1200} height={600} className="story-hero-image" />
            <div className="story-detail-copy">
              <p>{story.body}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
