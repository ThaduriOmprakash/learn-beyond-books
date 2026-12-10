"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { useState } from "react";
import {
  MATHEMATICS_LEVELS,
  type MathematicsLevel,
  type MathematicsTopic,
} from "@/features/mathematics/topics";
import { Reveal } from "./Reveal";
import { TopicIllustration } from "./TopicIllustration";
import styles from "./mathematics.module.css";

export function TopicExplorer({
  topics,
  initialLevel,
}: {
  topics: MathematicsTopic[];
  initialLevel: MathematicsLevel;
}) {
  const [activeLevel, setActiveLevel] = useState(initialLevel);
  const activeLevelInfo = MATHEMATICS_LEVELS.find((level) => level.id === activeLevel);
  const visibleTopics = topics.filter((topic) => topic.level === activeLevel);

  if (!activeLevelInfo) return null;

  return (
    <>
      <section id="topics" className={styles.topicSection} aria-labelledby="topics-heading">
        <Reveal className={styles.sectionIntro}>
          <span className={styles.eyebrow}><Sparkles size={14} aria-hidden="true" /> CHOOSE YOUR NEXT IDEA</span>
          <h2 id="topics-heading">A level that feels <em>right for you.</em></h2>
          <p>Pick a starting point, explore any topic and change levels whenever you like.</p>
        </Reveal>

        <div className={styles.levelBar} role="group" aria-label="Choose a mathematics level">
          {MATHEMATICS_LEVELS.map((level) => (
            <button
              key={level.id}
              type="button"
              className={`${styles.levelButton} ${activeLevel === level.id ? styles.levelActive : ""}`}
              aria-pressed={activeLevel === level.id}
              onClick={() => setActiveLevel(level.id)}
            >
              <span>{level.label}</span>
              {activeLevel === level.id && <ArrowDownRight size={16} aria-hidden="true" />}
            </button>
          ))}
        </div>

        <div className={styles.levelDescription} aria-live="polite">
          <span className={styles.levelDot} />
          <p>{activeLevelInfo.description}</p>
          {activeLevel !== "beginner" && (
            <span className={styles.sampleNote}>Sample topics · more will be added as lessons are developed</span>
          )}
        </div>

        <div className={styles.topicGrid}>
          {visibleTopics.map((topic, index) => (
            <Reveal key={topic.slug} className={styles.cardReveal} delay={Math.min(index * 45, 180)}>
              <Link
                className={styles.topicCard}
                href={`/mathematics/${topic.slug}?level=${activeLevel}`}
                aria-label={`Explore ${topic.title}`}
              >
                <div className={styles.cardArt}>
                  <TopicIllustration kind={topic.illustration} caption={topic.visualCaption} />
                  {topic.isSample && <span className={styles.sampleBadge}>SAMPLE</span>}
                </div>
                <div className={styles.cardBody}>
                  <span className={styles.cardLabel}>
                    <BookOpen size={13} aria-hidden="true" />
                    {MATHEMATICS_LEVELS.find((level) => level.id === topic.level)?.label}
                  </span>
                  <h3>{topic.title}</h3>
                  <p>{topic.description}</p>
                  <span className={styles.cardLink}>Open topic <ArrowRight size={15} aria-hidden="true" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
