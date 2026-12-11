export type FractionParts = {
  numerator: number;
  denominator: number;
};

export type FractionsLessonSection = {
  id: string;
  label: string;
};

export type FractionsWorkedExample = {
  prompt: string;
  steps: string[];
  answer: string;
  visual?: FractionParts & { description: string };
};

export type FractionsPracticeQuestion = {
  id: string;
  prompt: string;
  options: string[];
  correctOption: string;
  explanation: string;
  visual?: FractionParts & { description: string };
};

export const FRACTIONS_LESSON_SECTIONS: FractionsLessonSection[] = [
  { id: "lesson-introduction", label: "Introduction" },
  { id: "what-is-a-fraction", label: "What is a fraction?" },
  { id: "fractions-visually", label: "See fractions" },
  { id: "types-of-fractions", label: "Types" },
  { id: "equivalent-fractions", label: "Equivalent fractions" },
  { id: "comparing-fractions", label: "Comparing fractions" },
  { id: "fraction-operations", label: "Operations with fractions" },
  { id: "worked-examples", label: "Examples" },
  { id: "fraction-practice", label: "Practice" },
  { id: "lesson-summary", label: "Revision" },
];

export const FRACTION_VISUAL_EXAMPLES: Array<
  FractionParts & { label: string; caption: string }
> = [
  { numerator: 1, denominator: 2, label: "1/2", caption: "One of two equal parts." },
  { numerator: 1, denominator: 3, label: "1/3", caption: "One of three equal parts." },
  { numerator: 2, denominator: 3, label: "2/3", caption: "Two of three equal parts." },
  { numerator: 3, denominator: 4, label: "3/4", caption: "Three of four equal parts." },
  { numerator: 4, denominator: 4, label: "4/4", caption: "All four parts make one whole." },
];

export const EQUIVALENT_FRACTION_OPTIONS = ["2/4", "3/6", "3/4", "1/3"] as const;
export const CORRECT_EQUIVALENT_FRACTIONS = ["2/4", "3/6"] as const;

export const FRACTIONS_WORKED_EXAMPLES: FractionsWorkedExample[] = [
  {
    prompt: "A shape is divided into 5 equal parts. Three parts are shaded. What fraction is shaded?",
    steps: [
      "Count the shaded parts. There are 3, so the numerator is 3.",
      "Count all the equal parts. There are 5, so the denominator is 5.",
    ],
    answer: "The shaded fraction is 3/5.",
    visual: { numerator: 3, denominator: 5, description: "Three of five equal parts are shaded." },
  },
  {
    prompt: "A strip is divided into 6 equal parts. Two parts are highlighted. How do we name them?",
    steps: [
      "The whole strip has 6 equal parts.",
      "We are looking at 2 of those parts.",
    ],
    answer: "The highlighted parts are 2/6, read as two sixths.",
    visual: { numerator: 2, denominator: 6, description: "Two of six equal parts are highlighted." },
  },
  {
    prompt: "A ribbon is split into 8 equal pieces. You use 3 pieces. What fraction of the ribbon did you use?",
    steps: [
      "The denominator counts all 8 equal pieces.",
      "The numerator counts the 3 pieces used.",
    ],
    answer: "You used 3/8 of the ribbon.",
    visual: { numerator: 3, denominator: 8, description: "Three of eight equal pieces are highlighted." },
  },
  {
    prompt: "How can we show that 1/2 and 2/4 have the same value?",
    steps: [
      "Divide one bar into 2 equal parts and shade 1 part.",
      "Divide an equal-length bar into 4 equal parts and shade 2 parts.",
      "Both bars have the same amount shaded: one half.",
    ],
    answer: "1/2 and 2/4 are equivalent fractions.",
    visual: { numerator: 1, denominator: 2, description: "One half of the bar is shaded." },
  },
  {
    prompt: "Write 5/4 as a mixed number.",
    steps: [
      "Four fourths make one whole: 4/4 = 1.",
      "There is 1 fourth left after making that whole.",
      "Put the whole number and the remaining fraction together.",
    ],
    answer: "5/4 = 1 1/4.",
    visual: { numerator: 5, denominator: 4, description: "Five fourths: one whole and one fourth." },
  },
];

export const FRACTIONS_PRACTICE_QUESTIONS: FractionsPracticeQuestion[] = [
  {
    id: "numerator",
    prompt: "In 3/5, what is the numerator?",
    options: ["3", "5", "8", "2"],
    correctOption: "3",
    explanation: "The numerator is the top number. It tells how many parts are being considered, so it is 3.",
  },
  {
    id: "denominator",
    prompt: "In 4/9, what is the denominator?",
    options: ["4", "9", "13", "5"],
    correctOption: "9",
    explanation: "The denominator is the bottom number. It tells how many equal parts make the whole, so it is 9.",
  },
  {
    id: "read-visual",
    prompt: "What fraction is shown by the highlighted parts?",
    options: ["2/5", "3/5", "2/3", "5/2"],
    correctOption: "2/5",
    explanation: "Two of the five equal parts are highlighted, so the fraction is 2/5.",
    visual: { numerator: 2, denominator: 5, description: "Two of five equal parts are highlighted." },
  },
  {
    id: "choose-fraction",
    prompt: "A circle is divided into 4 equal slices. Three slices are taken. Which fraction describes the slices taken?",
    options: ["1/4", "3/4", "4/3", "3/3"],
    correctOption: "3/4",
    explanation: "Three slices are taken out of four equal slices, so the fraction is 3/4.",
    visual: { numerator: 3, denominator: 4, description: "Three of four equal slices are highlighted." },
  },
  {
    id: "equal-parts",
    prompt: "Why must the parts be equal when a shape is used to show a fraction?",
    options: [
      "Each part must represent the same-sized share.",
      "Equal parts always have to be squares.",
      "A fraction can only describe circles.",
      "The parts must have different sizes.",
    ],
    correctOption: "Each part must represent the same-sized share.",
    explanation: "A fraction counts equal-sized parts. If the parts differ in size, one part does not represent the same share as another.",
  },
  {
    id: "proper-fraction",
    prompt: "Which is a proper fraction?",
    options: ["3/5", "5/3", "4/4", "7/6"],
    correctOption: "3/5",
    explanation: "In 3/5, the numerator is smaller than the denominator, so its value is less than one whole.",
  },
  {
    id: "improper-fraction",
    prompt: "Which is written as an improper fraction?",
    options: ["1/4", "5/4", "1 1/4", "3/5"],
    correctOption: "5/4",
    explanation: "In 5/4, the numerator is greater than the denominator. The value is more than one whole.",
  },
  {
    id: "mixed-number",
    prompt: "Which mixed number is equal to 5/4?",
    options: ["1 1/4", "1 1/5", "4 1/5", "5 1/4"],
    correctOption: "1 1/4",
    explanation: "Four fourths make one whole, with one fourth remaining: 5/4 = 1 1/4.",
  },
  {
    id: "equivalent-fraction",
    prompt: "Which fraction is equivalent to 1/2?",
    options: ["2/4", "2/3", "3/4", "1/3"],
    correctOption: "2/4",
    explanation: "Two of four equal parts cover the same amount as one of two equal parts, so 2/4 = 1/2.",
  },
  {
    id: "one-whole",
    prompt: "What does 4/4 represent?",
    options: ["One whole", "One quarter", "Four wholes", "Half a whole"],
    correctOption: "One whole",
    explanation: "All 4 of the 4 equal parts are included, so they make one whole.",
    visual: { numerator: 4, denominator: 4, description: "All four equal parts are highlighted." },
  },
  {
    id: "compare-same-denominator",
    prompt: "Which fraction is greater: 3/7 or 5/7?",
    options: ["3/7", "5/7", "They are equal", "There is not enough information"],
    correctOption: "5/7",
    explanation: "The denominators are the same, so compare the numerators. Five parts are more than three parts.",
  },
  {
    id: "compare-different-denominators",
    prompt: "Which fraction is greater: 2/3 or 3/4?",
    options: ["2/3", "3/4", "They are equal", "There is not enough information"],
    correctOption: "3/4",
    explanation: "Use twelfths as a common denominator: 2/3 = 8/12 and 3/4 = 9/12. Since 9/12 is greater, 3/4 is greater.",
  },
  {
    id: "add-fractions",
    prompt: "What is 1/2 + 1/4?",
    options: ["2/6", "2/4", "3/4", "1/4"],
    correctOption: "3/4",
    explanation: "Rename 1/2 as 2/4. Then add the numerators: 2/4 + 1/4 = 3/4.",
  },
  {
    id: "subtract-fractions",
    prompt: "What is the simplified result of 3/4 - 1/4?",
    options: ["2/4", "4/4", "2/8", "1/2"],
    correctOption: "1/2",
    explanation: "The denominators match, so subtract the numerators: 3/4 - 1/4 = 2/4. Simplify 2/4 to 1/2.",
  },
  {
    id: "multiply-fractions",
    prompt: "What product do you get before simplifying 2/3 × 3/4?",
    options: ["5/7", "6/12", "5/12", "7/12"],
    correctOption: "6/12",
    explanation: "Multiply the numerators and the denominators: (2 × 3)/(3 × 4) = 6/12, which simplifies to 1/2.",
  },
  {
    id: "divide-fractions",
    prompt: "What is 1/2 ÷ 1/4?",
    options: ["1/8", "2", "1/2", "3/4"],
    correctOption: "2",
    explanation: "Dividing asks how many one-fourths fit into one-half. Two one-fourths make one-half, so the answer is 2.",
  },
];
