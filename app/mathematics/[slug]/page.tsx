import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Lightbulb, Sparkles } from "lucide-react";
import { notFound } from "next/navigation";
import {
  getMathematicsLevel,
  MATHEMATICS_LEVELS,
  MATHEMATICS_TOPICS,
} from "@/features/mathematics/topics";
import { FractionsLesson } from "../lessons/FractionsLesson";
import { Reveal } from "../Reveal";
import { TopicIllustration } from "../TopicIllustration";
import styles from "../mathematics.module.css";

type TopicPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ level?: string | string[] }>;
};

type TopicMetadataProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return MATHEMATICS_TOPICS.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({ params }: TopicMetadataProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = MATHEMATICS_TOPICS.find((item) => item.slug === slug);

  if (!topic) return { title: "Topic not found | Learn Beyond Books" };

  if (topic.slug === "fractions" && topic.level === "beginner") {
    return {
      title: "Understanding Fractions | Beginner Mathematics | Learn Beyond Books",
      description:
        "Learn how fractions show equal parts of a whole with visual examples, worked explanations, and interactive practice.",
    };
  }

  return {
    title: `${topic.title} | Mathematics | Learn Beyond Books`,
    description: topic.description,
  };
}

export default async function MathematicsTopicPage({ params, searchParams }: TopicPageProps) {
  const [{ slug }, { level }] = await Promise.all([params, searchParams]);
  const topic = MATHEMATICS_TOPICS.find((item) => item.slug === slug);

  if (!topic) notFound();

  if (slug === "fractions" && topic.level === "beginner") {
    return <FractionsLesson />;
  }

  const levelLabel = MATHEMATICS_LEVELS.find((level) => level.id === topic.level)?.label ?? "Mathematics";
  const returnLevel = getMathematicsLevel(typeof level === "string" ? level : undefined);
  const topicsHref = `/mathematics?level=${returnLevel}`;
  const topicHref = (topicSlug: string) => `/mathematics/${topicSlug}?level=${returnLevel}`;

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <Link className={styles.brand} href="/" aria-label="Learn Beyond Books home">
          <span className={styles.brandMark}><Lightbulb size={18} aria-hidden="true" /></span>
          <span className={styles.brandWords}><span>Learn Beyond Books</span><small>See the idea. Learn deeply.</small></span>
        </Link>
        <nav className={styles.topnav} aria-label="Mathematics topic navigation">
          <Link href={topicsHref}>All mathematics topics</Link>
          <Link className={styles.topnavCta} href="/#visual-learning">Explore learning <ArrowRight size={14} aria-hidden="true" /></Link>
        </nav>
      </header>

      <main className={`${styles.main} ${styles.detailMain}`}>
        <Link className={styles.detailBack} href={topicsHref}>
          <ArrowLeft size={15} aria-hidden="true" /> All mathematics topics
        </Link>

        <section className={styles.detailHero} aria-labelledby="topic-heading">
          <Reveal>
            <span className={styles.eyebrow}>{levelLabel.toUpperCase()} · MATHEMATICS</span>
            <h1 id="topic-heading" className={styles.detailTitle}>
              {topic.title.split(" ").slice(0, -1).join(" ")}{" "}
              <em>{topic.title.split(" ").slice(-1)}</em>
            </h1>
            <p className={styles.detailDescription}>{topic.description}</p>
            {topic.isSample && <span className={styles.previewLabel}><Sparkles size={12} aria-hidden="true" /> Sample topic preview</span>}
          </Reveal>
          <Reveal delay={90}>
            <TopicIllustration
              kind={topic.illustration}
              caption={topic.visualCaption}
              size="feature"
            />
          </Reveal>
        </section>

        <Reveal>
          <section className={styles.detailSection} aria-labelledby="ideas-heading">
            <h2 id="ideas-heading" className={styles.detailSectionHeading}>Ideas you&apos;ll <em>explore.</em></h2>
            <ul className={styles.conceptList}>
              {topic.concepts.map((concept) => <li key={concept}>{concept}</li>)}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section className={styles.detailSection} aria-labelledby="understand-heading">
            <h2 id="understand-heading" className={styles.detailSectionHeading}>Build an <em>understanding.</em></h2>
            <div className={styles.detailColumns}>
              <article className={styles.notebookCard}>
                <h3>A simple way to see it</h3>
                <p>{topic.explanation}</p>
              </article>
              <article className={styles.notebookCard}>
                <h3>By the end, you can…</h3>
                <ul className={styles.objectives}>
                  {topic.objectives.map((objective) => (
                    <li key={objective}><Check size={15} aria-hidden="true" />{objective}</li>
                  ))}
                </ul>
              </article>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className={styles.detailSection} aria-labelledby="prerequisites-heading">
            <h2 id="prerequisites-heading" className={styles.detailSectionHeading}>Helpful ideas to <em>revisit.</em></h2>
            {topic.prerequisites.length > 0 ? (
              <ul className={styles.prerequisites}>
                {topic.prerequisites.map((prerequisite) => (
                  <li key={prerequisite.label}>
                    {prerequisite.slug ? (
                      <Link href={topicHref(prerequisite.slug)}>{prerequisite.label}</Link>
                    ) : (
                      <span>{prerequisite.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.detailDescription}>No special preparation is needed. Start with the ideas that feel familiar.</p>
            )}
            <p className={styles.detailDescription}>
              These are optional refreshers, not requirements. You can open any topic and switch levels freely.
            </p>
          </section>
        </Reveal>

        <Reveal>
          <section className={styles.detailSection} aria-labelledby="example-heading">
            <h2 id="example-heading" className={styles.detailSectionHeading}>Let&apos;s work through <em>one.</em></h2>
            <div className={styles.workedExample}>
              <p>{topic.workedExample.prompt}</p>
              <ol className={styles.steps}>
                {topic.workedExample.steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
              <p className={styles.exampleAnswer}>{topic.workedExample.answer}</p>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className={styles.detailSection} aria-labelledby="practice-heading">
            <h2 id="practice-heading" className={styles.detailSectionHeading}>A little try for <em>you.</em></h2>
            <div className={`${styles.notebookCard} ${styles.practiceCard}`}>
              <h3><Lightbulb size={19} aria-hidden="true" /> Think it through</h3>
              <p className={styles.practiceQuestion}>{topic.practice.prompt}</p>
              <details className={styles.answerDisclosure}>
                <summary>Show an explanation</summary>
                <p>{topic.practice.answer}</p>
              </details>
            </div>
          </section>
        </Reveal>

        <Link className={styles.detailCta} href={topicsHref}>
          Explore another topic <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p>Learn Beyond Books<br />Learn visually. Understand deeply.</p>
          <nav className={styles.footerLinks} aria-label="Footer navigation">
            <Link href={topicsHref}>Mathematics</Link>
            <Link href="/">Home</Link>
            <Link href="/dashboard">Student dashboard</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
