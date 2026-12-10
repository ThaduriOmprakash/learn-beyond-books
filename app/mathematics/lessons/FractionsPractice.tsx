"use client";

import { useState } from "react";
import { FRACTIONS_PRACTICE_QUESTIONS } from "@/features/mathematics/lessons/fractions-beginner";
import { FractionVisual } from "./FractionVisual";
import styles from "./fractionsLesson.module.css";

export function FractionsPractice() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [complete, setComplete] = useState(false);
  const [validationMessage, setValidationMessage] = useState("");

  const question = FRACTIONS_PRACTICE_QUESTIONS[questionIndex];

  const checkAnswer = () => {
    if (!selectedOption) {
      setValidationMessage("Choose an answer before checking it.");
      return;
    }

    setValidationMessage("");
    setSubmitted(true);
    if (selectedOption === question.correctOption) {
      setScore((currentScore) => currentScore + 1);
    }
  };

  const moveOn = () => {
    if (questionIndex === FRACTIONS_PRACTICE_QUESTIONS.length - 1) {
      setComplete(true);
      return;
    }

    setQuestionIndex((currentIndex) => currentIndex + 1);
    setSelectedOption(null);
    setSubmitted(false);
    setValidationMessage("");
  };

  const retry = () => {
    setQuestionIndex(0);
    setSelectedOption(null);
    setSubmitted(false);
    setScore(0);
    setComplete(false);
    setValidationMessage("");
  };

  if (complete) {
    return (
      <div className={styles.practiceComplete} role="status" aria-live="polite">
        <span className={styles.completionMark} aria-hidden="true">✓</span>
        <p className={styles.smallLabel}>PRACTICE COMPLETE</p>
        <h3>You scored {score} out of {FRACTIONS_PRACTICE_QUESTIONS.length}.</h3>
        <p>
          {score === FRACTIONS_PRACTICE_QUESTIONS.length
            ? "Excellent work. You read and compared these fractions carefully."
            : "Nice effort. Review any section, then try the questions again when you are ready."}
        </p>
        <p className={styles.scoreNote}>This score is only shown here; it is not saved.</p>
        <button className={styles.secondaryButton} type="button" onClick={retry}>Try again</button>
      </div>
    );
  }

  return (
    <div className={styles.quizCard}>
      <div className={styles.quizHeading}>
        <span className={styles.smallLabel}>QUESTION {questionIndex + 1} OF {FRACTIONS_PRACTICE_QUESTIONS.length}</span>
        <span className={styles.quizHint}>Choose one answer</span>
      </div>
      <h3 className={styles.quizQuestion}>{question.prompt}</h3>
      {question.visual && (
        <FractionVisual
          numerator={question.visual.numerator}
          denominator={question.visual.denominator}
          description={question.visual.description}
          className={styles.quizVisual}
        />
      )}
      <fieldset className={styles.answerOptions} disabled={submitted}>
        <legend className={styles.screenReaderOnly}>Answer choices for question {questionIndex + 1}</legend>
        {question.options.map((option, optionIndex) => {
          const optionId = `${question.id}-option-${optionIndex}`;
          const isCorrect = submitted && option === question.correctOption;
          const isIncorrectSelection = submitted && option === selectedOption && !isCorrect;

          return (
            <label
              className={`${styles.answerOption}${selectedOption === option ? ` ${styles.answerSelected}` : ""}${isCorrect ? ` ${styles.answerCorrect}` : ""}${isIncorrectSelection ? ` ${styles.answerIncorrect}` : ""}`}
              htmlFor={optionId}
              key={option}
            >
              <input
                checked={selectedOption === option}
                id={optionId}
                name={`answer-${question.id}`}
                onChange={() => {
                  setSelectedOption(option);
                  setValidationMessage("");
                }}
                type="radio"
                value={option}
              />
              <span>{option}</span>
              {isCorrect && <span className={styles.optionResult}>Correct answer</span>}
              {isIncorrectSelection && <span className={styles.optionResult}>Your choice</span>}
            </label>
          );
        })}
      </fieldset>

      {validationMessage && <p className={styles.formMessage} role="status">{validationMessage}</p>}

      {submitted && (
        <div className={`${styles.answerFeedback} ${selectedOption === question.correctOption ? styles.feedbackCorrect : styles.feedbackTryAgain}`} role="status" aria-live="polite">
          <strong>{selectedOption === question.correctOption ? "That's right!" : `The answer is ${question.correctOption}.`}</strong>
          <p>{question.explanation}</p>
        </div>
      )}

      <div className={styles.quizActions}>
        {!submitted ? (
          <button className={styles.primaryButton} type="button" onClick={checkAnswer}>Check answer</button>
        ) : (
          <button className={styles.primaryButton} type="button" onClick={moveOn}>
            {questionIndex === FRACTIONS_PRACTICE_QUESTIONS.length - 1 ? "See my score" : "Next question"}
          </button>
        )}
      </div>
    </div>
  );
}
