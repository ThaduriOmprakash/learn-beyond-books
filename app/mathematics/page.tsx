import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, BookOpen } from "lucide-react";
import {
  getMathematicsLevel,
  MATHEMATICS_TOPICS,
} from "@/features/mathematics/topics";
import { Reveal } from "./Reveal";
import { TopicExplorer } from "./TopicExplorer";
import { TopicIllustration } from "./TopicIllustration";
import styles from "./mathematics.module.css";

export const metadata: Metadata = {
  title: "Explore Mathematics | Learn Beyond Books",
  description:
    "Explore mathematics your way with visual topic previews, worked examples and learner-chosen Beginner, Intermediate and Advanced levels.",
};

type MathematicsPageProps = {
  searchParams: Promise<{ level?: string | string[] }>;
};

export default async function MathematicsPage({ searchParams }: MathematicsPageProps) {
  const { level } = await searchParams;
  const initialLevel = getMathematicsLevel(typeof level === "string" ? level : undefined);

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <Link className={styles.brand} href="/" aria-label="Learn Beyond Books home">
          <span className={styles.brandMark}><BookOpen size={18} aria-hidden="true" /></span>
          <span className={styles.brandWords}><span>Learn Beyond Books</span><small>See the idea. Learn deeply.</small></span>
        </Link>
        <nav className={styles.topnav} aria-label="Mathematics page navigation">
          <Link href="/#visual-learning">Visual learning</Link>
          <Link href="/#maths-tricks">Maths tricks</Link>
          <Link href="/#store">Digital store</Link>
          <Link className={styles.topnavCta} href="#topics">Choose a topic <ArrowRight size={14} aria-hidden="true" /></Link>
        </nav>
      </header>

      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="math-hero-heading">
          <Reveal className={styles.heroCopy}>
            <span className={styles.eyebrow}>MATHEMATICS, MADE VISIBLE</span>
            <h1 id="math-hero-heading">There&apos;s more than one way to <em>see a number.</em></h1>
            <p className={styles.heroDescription}>
              Explore mathematics through pictures, clear explanations and worked examples.
              Choose a level that suits you today—there are no tests or locked paths.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryLink} href="#topics">Explore topics <ArrowDown size={16} aria-hidden="true" /></Link>
              <Link className={styles.textLink} href="/#why-us">A little about us <ArrowRight size={14} aria-hidden="true" /></Link>
            </div>
            <span className={styles.handNote}>Start anywhere. Stay curious.</span>
          </Reveal>
          <Reveal className={styles.heroArt} delay={90}>
            <TopicIllustration
              kind="fraction"
              caption="One whole, seen in parts."
              size="feature"
            />
          </Reveal>
        </section>

        <TopicExplorer topics={MATHEMATICS_TOPICS} initialLevel={initialLevel} />
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p>Learn Beyond Books<br />Learn visually. Understand deeply.</p>
          <nav className={styles.footerLinks} aria-label="Footer navigation">
            <Link href="/">Home</Link>
            <Link href="/dashboard">Student dashboard</Link>
            <Link href="/#store">Digital store</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
