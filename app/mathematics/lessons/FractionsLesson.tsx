"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, BookOpen, Check, ChevronLeft, ChevronRight } from "lucide-react";
import {
  CORRECT_EQUIVALENT_FRACTIONS,
  EQUIVALENT_FRACTION_OPTIONS,
  FRACTION_VISUAL_EXAMPLES,
  FRACTIONS_LESSON_SECTIONS,
  FRACTIONS_WORKED_EXAMPLES,
} from "@/features/mathematics/lessons/fractions-beginner";
import { FractionVisual } from "./FractionVisual";
import { FractionsPractice } from "./FractionsPractice";
import styles from "./fractionsLesson.module.css";

type VisualShape = "bar" | "circle" | "number-line";
type FractionPart = "numerator" | "denominator";

type FractionComparison = {
  id: string;
  title: string;
  left: { label: string; numerator: number; denominator: number };
  right: { label: string; numerator: number; denominator: number };
  relation: string;
  steps: string[];
};

const FRACTION_COMPARISONS: FractionComparison[] = [
  {
    id: "same-denominator",
    title: "Same denominator",
    left: { label: "3/8", numerator: 3, denominator: 8 },
    right: { label: "5/8", numerator: 5, denominator: 8 },
    relation: "3/8 < 5/8",
    steps: [
      "Both fractions are divided into eighths.",
      "Compare the numerators: 3 is less than 5.",
      "So 3/8 is less than 5/8.",
    ],
  },
  {
    id: "different-denominators",
    title: "Different denominators",
    left: { label: "2/3", numerator: 2, denominator: 3 },
    right: { label: "3/4", numerator: 3, denominator: 4 },
    relation: "2/3 < 3/4",
    steps: [
      "Rename both fractions in twelfths: 2/3 = 8/12 and 3/4 = 9/12.",
      "Compare the numerators: 8 is less than 9.",
      "So 2/3 is less than 3/4.",
    ],
  },
  {
    id: "equal-fractions",
    title: "Equal fractions",
    left: { label: "1/2", numerator: 1, denominator: 2 },
    right: { label: "2/4", numerator: 2, denominator: 4 },
    relation: "1/2 = 2/4",
    steps: [
      "The number lines place both fractions at the same point.",
      "Two fourths cover the same amount as one half.",
      "So 1/2 and 2/4 are equal.",
    ],
  },
];

const FRACTION_OPERATIONS = [
  {
    id: "addition",
    sign: "+",
    title: "Addition",
    story: "Share a chocolate bar: add one half and one quarter.",
    equation: "1/2 + 1/4 = 3/4",
    steps: [
      "Make the denominators the same: 1/2 = 2/4.",
      "Add the numerators and keep the denominator: 2/4 + 1/4 = 3/4.",
    ],
    visuals: [
      { label: "1/2 = 2/4", numerator: 2, denominator: 4 },
      { label: "+ 1/4", numerator: 1, denominator: 4 },
      { label: "= 3/4", numerator: 3, denominator: 4 },
    ],
  },
  {
    id: "subtraction",
    sign: "−",
    title: "Subtraction",
    story: "A pizza has three quarters left. One quarter is eaten.",
    equation: "3/4 − 1/4 = 2/4 = 1/2",
    steps: [
      "The denominators already match, so the parts are the same size.",
      "Subtract the numerators: 3 − 1 = 2. Keep the denominator 4.",
      "2/4 is equivalent to 1/2.",
    ],
    visuals: [
      { label: "3/4", numerator: 3, denominator: 4 },
      { label: "− 1/4", numerator: 1, denominator: 4 },
      { label: "= 2/4", numerator: 2, denominator: 4 },
    ],
  },
  {
    id: "multiplication",
    sign: "×",
    title: "Multiplication",
    story: "Find two thirds of three quarters of a chocolate bar.",
    equation: "2/3 × 3/4 = 6/12 = 1/2",
    steps: [
      "Multiply the numerators: 2 × 3 = 6.",
      "Multiply the denominators: 3 × 4 = 12.",
      "Simplify 6/12 to 1/2.",
    ],
    visuals: [
      { label: "6/12 = 1/2", numerator: 6, denominator: 12 },
    ],
  },
  {
    id: "division",
    sign: "÷",
    title: "Division",
    story: "How many quarter-size pizza pieces fit into one half?",
    equation: "1/2 ÷ 1/4 = 2",
    steps: [
      "Division asks how many groups of 1/4 fit into 1/2.",
      "Rename 1/2 as 2/4.",
      "There are two one-fourth pieces in two-fourths, so the answer is 2.",
    ],
    visuals: [
      { label: "1/2 = 2/4", numerator: 2, denominator: 4 },
      { label: "1/4 per piece", numerator: 1, denominator: 4 },
    ],
  },
];

function isCorrectEquivalentSelection(selected: string[]) {
  return (
    selected.length === CORRECT_EQUIVALENT_FRACTIONS.length &&
    CORRECT_EQUIVALENT_FRACTIONS.every((fraction) => selected.includes(fraction))
  );
}

export function FractionsLesson({
  videoSrc,
  captionsSrc,
}: {
  videoSrc?: string;
  captionsSrc?: string;
} = {}) {
  const [activeSection, setActiveSection] = useState(FRACTIONS_LESSON_SECTIONS[0].id);
  const [focusedPart, setFocusedPart] = useState<FractionPart>("numerator");
  const [visualExampleIndex, setVisualExampleIndex] = useState(0);
  const [visualShape, setVisualShape] = useState<VisualShape>("bar");
  const [comparisonIndex, setComparisonIndex] = useState(0);
  const [selectedEquivalent, setSelectedEquivalent] = useState<string[]>([]);
  const [equivalentChecked, setEquivalentChecked] = useState(false);
  const [equivalentMessage, setEquivalentMessage] = useState("");

  const activeSectionIndex = FRACTIONS_LESSON_SECTIONS.findIndex((section) => section.id === activeSection);
  const currentSectionIndex = activeSectionIndex < 0 ? 0 : activeSectionIndex;
  const currentVisual = FRACTION_VISUAL_EXAMPLES[visualExampleIndex];
  const currentComparison = FRACTION_COMPARISONS[comparisonIndex];

  useEffect(() => {
    const sectionElements = FRACTIONS_LESSON_SECTIONS
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);

    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        if (visibleSections.length === 0) return;

        const referenceY = window.innerHeight * 0.28;
        const current = visibleSections.reduce((closest, entry) =>
          Math.abs(entry.boundingClientRect.top - referenceY) <
          Math.abs(closest.boundingClientRect.top - referenceY)
            ? entry
            : closest,
        );
        setActiveSection(current.target.id);
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0 },
    );

    sectionElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const goToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    setActiveSection(sectionId);
  };

  const moveSection = (step: -1 | 1) => {
    const nextIndex = Math.max(
      0,
      Math.min(FRACTIONS_LESSON_SECTIONS.length - 1, currentSectionIndex + step),
    );
    goToSection(FRACTIONS_LESSON_SECTIONS[nextIndex].id);
  };

  const toggleEquivalentFraction = (fraction: string) => {
    setSelectedEquivalent((current) =>
      current.includes(fraction)
        ? current.filter((item) => item !== fraction)
        : [...current, fraction],
    );
    setEquivalentMessage("");
  };

  const checkEquivalentFractions = () => {
    if (selectedEquivalent.length === 0) {
      setEquivalentMessage("Choose one or more fractions before checking.");
      return;
    }

    setEquivalentChecked(true);
    setEquivalentMessage(
      isCorrectEquivalentSelection(selectedEquivalent)
        ? "Yes. Both choices show the same amount as 1/2."
        : "Not quite. Compare how much of each equal-length bar is shaded.",
    );
  };

  const resetEquivalentActivity = () => {
    setSelectedEquivalent([]);
    setEquivalentChecked(false);
    setEquivalentMessage("");
  };

  return (
    <div className={styles.lessonPage}>
      <header className={styles.lessonHeader}>
        <Link className={styles.lessonBrand} href="/" aria-label="Learn Beyond Books home">
          <span className={styles.brandIcon}><BookOpen size={18} aria-hidden="true" /></span>
          <span><strong>Learn Beyond Books</strong><small>See the idea. Learn deeply.</small></span>
        </Link>
        <nav className={styles.lessonHeaderLinks} aria-label="Lesson navigation">
          <Link href="/mathematics?level=beginner"><ArrowLeft size={15} aria-hidden="true" /> Mathematics topics</Link>
          <Link href="/mathematics?level=intermediate">Choose another level</Link>
        </nav>
      </header>

      <main className={styles.lessonMain}>
        <section
          aria-labelledby="lesson-title"
          className={`${styles.lessonIntro} ${styles.lessonSection}`}
          id="lesson-introduction"
        >
          <div className={styles.introCopy}>
            <span className={styles.eyebrow}>BEGINNER · MATHEMATICS</span>
            <h1 id="lesson-title">Understanding <em>Fractions</em></h1>
            <p className={styles.introSubtitle}>Learn how to understand parts of a whole.</p>
            <p className={styles.introStory}>
              Imagine a pizza divided into 4 equal slices. If you take 1 slice, you have taken one-fourth of the pizza.
            </p>
            <div className={styles.introActions}>
              <button
                className={styles.primaryButton}
                onClick={() => goToSection("what-is-a-fraction")}
                type="button"
              >
                Start learning <ArrowDown size={16} aria-hidden="true" />
              </button>
              <Link className={styles.secondaryLink} href="/mathematics?level=beginner">
                Back to topics
              </Link>
            </div>
          </div>
          <div className={styles.introVisualCard}>
            <span className={styles.visualLabel}>A PIZZA, SHARED FAIRLY</span>
            <FractionVisual
              className={styles.pizzaVisual}
              denominator={4}
              description="A circle divided into four equal pizza slices, with one slice highlighted."
              numerator={1}
              shape="circle"
            />
            <div className={styles.introFraction}>
              <strong>1/4</strong>
              <span>one of four equal slices</span>
            </div>
          </div>
        </section>

        <div className={styles.lessonNavigator}>
          <div className={styles.lessonNavigatorTop}>
            <p className={styles.currentSection} aria-live="polite">
              <span>SECTION {currentSectionIndex + 1} OF {FRACTIONS_LESSON_SECTIONS.length}</span>
              <strong>{FRACTIONS_LESSON_SECTIONS[currentSectionIndex].label}</strong>
            </p>
            <div className={styles.sectionStepButtons}>
              <button
                aria-label="Go to previous lesson section"
                className={styles.stepButton}
                disabled={currentSectionIndex === 0}
                onClick={() => moveSection(-1)}
                type="button"
              >
                <ChevronLeft size={16} aria-hidden="true" /> Previous
              </button>
              <button
                aria-label="Go to next lesson section"
                className={styles.stepButton}
                disabled={currentSectionIndex === FRACTIONS_LESSON_SECTIONS.length - 1}
                onClick={() => moveSection(1)}
                type="button"
              >
                Next <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
          <nav className={styles.sectionLinks} aria-label="Fractions lesson sections">
            {FRACTIONS_LESSON_SECTIONS.map((section, index) => (
              <button
                aria-current={currentSectionIndex === index ? "step" : undefined}
                className={currentSectionIndex === index ? styles.sectionLinkActive : ""}
                key={section.id}
                onClick={() => goToSection(section.id)}
                type="button"
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {section.label}
              </button>
            ))}
          </nav>
        </div>

        <section className={styles.lessonVideo} aria-labelledby="lesson-video-heading">
          <div className={styles.videoHeading}>
            <div>
              <span className={styles.eyebrow}>WATCH THE LESSON</span>
              <h2 id="lesson-video-heading">Fractions – Complete Lesson</h2>
            </div>
            <span className={styles.captionAvailability}>English captions supported</span>
          </div>
          <div className={styles.videoFrame}>
            <video
              aria-label="Fractions – Complete Lesson video player"
              controls
              playsInline
              preload="none"
            >
              {videoSrc && <source src={videoSrc} type="video/mp4" />}
              {captionsSrc && (
                <track
                  default
                  kind="captions"
                  label="English"
                  src={captionsSrc}
                  srcLang="en"
                />
              )}
            </video>
          </div>
          <nav className={styles.videoChapters} aria-label="Fractions video chapters">
            {FRACTIONS_LESSON_SECTIONS.map((section, index) => (
              <button
                key={section.id}
                onClick={() => goToSection(section.id)}
                type="button"
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {section.label}
              </button>
            ))}
          </nav>
        </section>

        <section
          aria-labelledby="fraction-meaning-heading"
          className={styles.lessonSection}
          id="what-is-a-fraction"
        >
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>02 · THE PARTS</span>
            <h2 id="fraction-meaning-heading">What is a <em>fraction?</em></h2>
            <p>A fraction represents a part of a whole.</p>
          </div>
          <div className={styles.meaningGrid}>
            <article className={styles.definitionCard}>
              <p className={styles.cardKicker}>LOOK AT 3/4</p>
              <p className={styles.definitionLead}>A fraction has two numbers and a fraction bar.</p>
              <div className={styles.fractionParts} aria-label="The fraction three fourths">
                <button
                  aria-label="Highlight numerator 3"
                  aria-pressed={focusedPart === "numerator"}
                  className={`${styles.fractionTerm} ${focusedPart === "numerator" ? styles.termActive : ""}`}
                  onClick={() => setFocusedPart("numerator")}
                  type="button"
                >
                  3
                </button>
                <span className={styles.fractionRule} aria-hidden="true" />
                <button
                  aria-label="Highlight denominator 4"
                  aria-pressed={focusedPart === "denominator"}
                  className={`${styles.fractionTerm} ${focusedPart === "denominator" ? styles.termActive : ""}`}
                  onClick={() => setFocusedPart("denominator")}
                  type="button"
                >
                  4
                </button>
              </div>
              <div className={styles.partExplanation} aria-live="polite">
                <strong>{focusedPart === "numerator" ? "Numerator" : "Denominator"}</strong>
                <p>
                  {focusedPart === "numerator"
                    ? "The top number tells how many parts are being considered."
                    : "The bottom number tells how many equal parts make the whole."}
                </p>
              </div>
              <p className={styles.fractionRuleNote}>The fraction bar separates the two numbers and can be read as “divided by.”</p>
            </article>
            <article className={styles.diagramCard}>
              <span className={styles.visualLabel}>3 OF 4 EQUAL PARTS</span>
              <FractionVisual
                className={styles.meaningVisual}
                denominator={4}
                description="Three of four equal parts are shaded."
                numerator={3}
                shape="circle"
              />
              <p className={styles.diagramCaption}>The whole is divided into 4 equal parts. We are looking at 3 of them.</p>
            </article>
          </div>
        </section>

        <section
          aria-labelledby="visual-fractions-heading"
          className={styles.lessonSection}
          id="fractions-visually"
        >
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>03 · SEE THE AMOUNT</span>
            <h2 id="visual-fractions-heading">Fractions are easier to <em>see.</em></h2>
            <p>Choose a fraction and a picture. Each marked part is the same size as every other part.</p>
          </div>
          <div className={styles.visualExplorer}>
            <div className={styles.visualControls}>
              <div className={styles.controlGroup} role="group" aria-label="Choose a fraction to explore">
                {FRACTION_VISUAL_EXAMPLES.map((example, index) => (
                  <button
                    aria-pressed={visualExampleIndex === index}
                    className={visualExampleIndex === index ? styles.choiceActive : ""}
                    key={example.label}
                    onClick={() => setVisualExampleIndex(index)}
                    type="button"
                  >
                    {example.label}
                  </button>
                ))}
              </div>
              <div className={styles.shapeControls} role="group" aria-label="Choose a fraction diagram">
                {([
                  ["bar", "Strip"],
                  ["circle", "Circle"],
                  ["number-line", "Number line"],
                ] as const).map(([shape, label]) => (
                  <button
                    aria-pressed={visualShape === shape}
                    className={visualShape === shape ? styles.shapeActive : ""}
                    key={shape}
                    onClick={() => setVisualShape(shape)}
                    type="button"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.visualDisplay}>
              <div className={styles.selectedFraction}>
                <span className={styles.visualLabel}>SELECTED FRACTION</span>
                <strong>{currentVisual.label}</strong>
                <p>{currentVisual.caption}</p>
              </div>
              <FractionVisual
                className={styles.explorerDiagram}
                denominator={currentVisual.denominator}
                description={`${currentVisual.caption} ${currentVisual.numerator} of ${currentVisual.denominator} equal parts are highlighted.`}
                numerator={currentVisual.numerator}
                shape={visualShape}
              />
            </div>
            <div className={styles.equalPartsNote}>
              <span aria-hidden="true">!</span>
              <p><strong>Equal parts matter.</strong> If a whole is split into unequal pieces, we cannot count those pieces as equal fraction units.</p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="fraction-types-heading"
          className={styles.lessonSection}
          id="types-of-fractions"
        >
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>04 · THREE WAYS TO WRITE THEM</span>
            <h2 id="fraction-types-heading">Types of <em>fractions.</em></h2>
            <p>A fraction can describe less than one whole, one or more wholes, or a whole number together with a fraction.</p>
          </div>
          <div className={styles.typeGrid}>
            <article className={styles.typeCard}>
              <span className={styles.typeNumber}>01</span>
              <h3>Proper fraction</h3>
              <p>The numerator is smaller than the denominator, so the value is less than one whole.</p>
              <strong className={styles.typeFraction}>3/4</strong>
              <FractionVisual
                description="Three of four equal parts are shaded, less than one whole."
                denominator={4}
                numerator={3}
              />
            </article>
            <article className={styles.typeCard}>
              <span className={styles.typeNumber}>02</span>
              <h3>Improper fraction</h3>
              <p>The numerator is greater than or equal to the denominator. This example is more than one whole.</p>
              <strong className={styles.typeFraction}>5/4</strong>
              <FractionVisual
                description="Five fourths shown as one complete bar of four fourths and one fourth of a second bar."
                denominator={4}
                numerator={5}
              />
            </article>
            <article className={`${styles.typeCard} ${styles.mixedTypeCard}`}>
              <span className={styles.typeNumber}>03</span>
              <h3>Mixed number</h3>
              <p>A whole number written beside a proper fraction.</p>
              <div className={styles.mixedValue}>
                <strong>1</strong><span>whole</span>
                <span className={styles.mixedPlus} aria-hidden="true">+</span>
                <div><strong>1/4</strong><span>fractional part</span></div>
              </div>
              <p className={styles.mixedEquation}>5/4 = 1 1/4</p>
            </article>
          </div>
        </section>

        <section
          aria-labelledby="equivalent-heading"
          className={styles.lessonSection}
          id="equivalent-fractions"
        >
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>05 · SAME AMOUNT, DIFFERENT PARTS</span>
            <h2 id="equivalent-heading">Equivalent fractions show the <em>same value.</em></h2>
            <p>One half can be split into smaller equal parts without changing how much of the whole is shaded.</p>
          </div>
          <div className={styles.equivalentCard}>
            {[
              { label: "1/2", numerator: 1, denominator: 2 },
              { label: "2/4", numerator: 2, denominator: 4 },
              { label: "3/6", numerator: 3, denominator: 6 },
            ].map((fraction) => (
              <div className={styles.equivalentRow} key={fraction.label}>
                <strong>{fraction.label}</strong>
                <FractionVisual
                  description={`${fraction.label} of an equal-length bar is shaded.`}
                  denominator={fraction.denominator}
                  numerator={fraction.numerator}
                />
              </div>
            ))}
            <p className={styles.equivalentEquation}>1/2 = 2/4 = 3/6</p>
            <p className={styles.diagramCaption}>The bars are the same length and the shaded amount is the same.</p>
          </div>

          <div className={styles.equivalentActivity}>
            <div>
              <span className={styles.smallLabel}>YOUR TURN</span>
              <h3>Which fractions are equal to 1/2?</h3>
              <p>Select every fraction that shows the same amount, then check your choices.</p>
            </div>
            <fieldset className={styles.equivalentChoices} disabled={equivalentChecked}>
              <legend className={styles.screenReaderOnly}>Select all fractions equivalent to one half</legend>
              {EQUIVALENT_FRACTION_OPTIONS.map((fraction) => {
                const [numerator, denominator] = fraction.split("/").map(Number);
                return (
                  <label className={styles.equivalentChoice} key={fraction}>
                    <input
                      checked={selectedEquivalent.includes(fraction)}
                      onChange={() => toggleEquivalentFraction(fraction)}
                      type="checkbox"
                      value={fraction}
                    />
                    <span>{fraction}</span>
                    <FractionVisual
                      description={`${fraction} of a bar is shaded.`}
                      denominator={denominator}
                      numerator={numerator}
                    />
                  </label>
                );
              })}
            </fieldset>
            {equivalentMessage && (
              <p className={styles.equivalentFeedback} role="status" aria-live="polite">{equivalentMessage}</p>
            )}
            <div className={styles.activityActions}>
              {!equivalentChecked ? (
                <button className={styles.secondaryButton} onClick={checkEquivalentFractions} type="button">
                  Check choices
                </button>
              ) : (
                <button className={styles.secondaryButton} onClick={resetEquivalentActivity} type="button">
                  Try again
                </button>
              )}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="comparing-fractions-heading"
          className={styles.lessonSection}
          id="comparing-fractions"
        >
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>06 · WHICH AMOUNT IS GREATER?</span>
            <h2 id="comparing-fractions-heading">Comparing <em>fractions.</em></h2>
            <p>
              Use equal-sized parts, equivalent fractions and number lines to decide
              which fraction is greater, less than or equal to another.
            </p>
          </div>
          <div className={styles.comparisonExplorer}>
            <div className={styles.comparisonChoices} role="group" aria-label="Choose a fraction comparison">
              {FRACTION_COMPARISONS.map((comparison, index) => (
                <button
                  aria-pressed={comparisonIndex === index}
                  className={comparisonIndex === index ? styles.comparisonChoiceActive : ""}
                  key={comparison.id}
                  onClick={() => setComparisonIndex(index)}
                  type="button"
                >
                  {comparison.title}
                </button>
              ))}
            </div>
            <div className={styles.comparisonVisuals} aria-live="polite">
              {[currentComparison.left, currentComparison.right].map((fraction) => (
                <article className={styles.comparisonFraction} key={fraction.label}>
                  <strong>{fraction.label}</strong>
                  <FractionVisual
                    className={styles.comparisonNumberLine}
                    denominator={fraction.denominator}
                    description={`${fraction.label} marked on a number line from zero to one.`}
                    numerator={fraction.numerator}
                    shape="number-line"
                  />
                </article>
              ))}
              <p className={styles.comparisonRelation}>{currentComparison.relation}</p>
            </div>
            <div className={styles.comparisonSteps}>
              <h3>{currentComparison.title}: think it through</h3>
              <ol>
                {currentComparison.steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
              <p>Use &gt; for greater than, &lt; for less than, and = for equal to.</p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="fraction-operations-heading"
          className={styles.lessonSection}
          id="fraction-operations"
        >
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>07 · PUT FRACTIONS TO WORK</span>
            <h2 id="fraction-operations-heading">Operations with <em>fractions.</em></h2>
            <p>
              Follow each step and use the fraction bars to see how parts of a pizza
              or chocolate bar are combined, taken away, grouped or shared.
            </p>
          </div>
          <div className={styles.operationGrid}>
            {FRACTION_OPERATIONS.map((operation) => (
              <article className={styles.operationCard} key={operation.id}>
                <div className={styles.operationHeading}>
                  <span aria-hidden="true">{operation.sign}</span>
                  <div>
                    <h3>{operation.title}</h3>
                    <p>{operation.story}</p>
                  </div>
                </div>
                <ol className={styles.operationSteps}>
                  {operation.steps.map((step) => <li key={step}>{step}</li>)}
                </ol>
                <p className={styles.operationEquation}>{operation.equation}</p>
                <div className={styles.operationVisuals}>
                  {operation.visuals.map((visual) => (
                    <div className={styles.operationVisualItem} key={visual.label}>
                      <span>{visual.label}</span>
                      <FractionVisual
                        description={`${visual.label} shown as equal parts of a fraction bar.`}
                        denominator={visual.denominator}
                        numerator={visual.numerator}
                      />
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="worked-examples-heading"
          className={styles.lessonSection}
          id="worked-examples"
        >
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>08 · THINK IT THROUGH</span>
            <h2 id="worked-examples-heading">Let&apos;s work through <em>some examples.</em></h2>
            <p>Look at what each number counts, and let the picture help you reason it out.</p>
          </div>
          <div className={styles.exampleList}>
            {FRACTIONS_WORKED_EXAMPLES.map((example, index) => (
              <article className={styles.exampleCard} key={example.prompt}>
                <div className={styles.exampleIndex}>{String(index + 1).padStart(2, "0")}</div>
                <div className={styles.exampleContent}>
                  <h3>{example.prompt}</h3>
                  <ol>
                    {example.steps.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                  <p className={styles.exampleAnswer}><Check size={16} aria-hidden="true" />{example.answer}</p>
                </div>
                {example.visual && (
                  <FractionVisual
                    className={styles.exampleVisual}
                    denominator={example.visual.denominator}
                    description={example.visual.description}
                    numerator={example.visual.numerator}
                  />
                )}
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="practice-heading"
          className={styles.lessonSection}
          id="fraction-practice"
        >
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>09 · YOUR PRACTICE</span>
            <h2 id="practice-heading">Ready to <em>try?</em></h2>
            <p>Answer short questions about fraction models, types, comparisons and operations. Check each answer to see feedback and an explanation.</p>
          </div>
          <FractionsPractice />
        </section>

        <section
          aria-labelledby="summary-heading"
          className={styles.lessonSection}
          id="lesson-summary"
        >
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>10 · KEEP THE IDEA</span>
            <h2 id="summary-heading">A little <em>revision.</em></h2>
            <p>Here are the ideas to carry with you.</p>
          </div>
          <div className={styles.summaryGrid}>
            <article><h3>Fraction</h3><p>A way to describe how equal-sized parts compare with one whole.</p></article>
            <article><h3>Numerator</h3><p>The top number. It counts the parts being considered.</p></article>
            <article><h3>Denominator</h3><p>The bottom number. It counts how many equal parts make the whole.</p></article>
            <article><h3>Proper and improper</h3><p>A proper fraction is less than one. An improper fraction has a numerator at least as large as its denominator.</p></article>
            <article><h3>Mixed number</h3><p>A whole number and a proper fraction written together, such as 1 1/4.</p></article>
            <article><h3>Equivalent fractions</h3><p>Different fraction names for the same amount, such as 1/2, 2/4 and 3/6.</p></article>
            <article><h3>Compare</h3><p>Compare like-sized parts, or rename fractions with a common denominator. Use &gt;, &lt; or =.</p></article>
            <article><h3>Operations</h3><p>Add and subtract like parts, multiply numerators and denominators, and ask how many groups fit when dividing.</p></article>
          </div>
          <div className={styles.lessonComplete}>
            <span className={styles.completionMark} aria-hidden="true">✓</span>
            <div>
              <p className={styles.smallLabel}>LESSON COMPLETE</p>
              <h3>You made the parts add up.</h3>
              <p>You can revisit any section or choose a different topic or level whenever you like.</p>
            </div>
            <div className={styles.completionLinks}>
              <Link className={styles.primaryButton} href="/mathematics?level=beginner">
                Back to Mathematics topics <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link className={styles.secondaryLink} href="/mathematics?level=intermediate">
                Explore another level
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.lessonFooter}>
        <p>Learn Beyond Books · Learn visually. Understand deeply.</p>
        <Link href="/">Home</Link>
        <Link href="/dashboard">Student dashboard</Link>
      </footer>
    </div>
  );
}
