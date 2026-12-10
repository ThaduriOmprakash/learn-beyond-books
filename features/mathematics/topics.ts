export const MATHEMATICS_LEVELS = [
  {
    id: "beginner",
    label: "Beginner",
    description: "Build confidence with numbers, shapes and clear visual models.",
  },
  {
    id: "intermediate",
    label: "Intermediate",
    description: "Connect ideas and work through problems in more than one step.",
  },
  {
    id: "advanced",
    label: "Advanced",
    description: "Explore abstract ideas, deeper reasoning and mathematical models.",
  },
] as const;

export type MathematicsLevel = (typeof MATHEMATICS_LEVELS)[number]["id"];

export type TopicIllustrationKind =
  | "number-line"
  | "arithmetic"
  | "fraction"
  | "decimal"
  | "factors"
  | "geometry"
  | "measurement"
  | "ratio"
  | "percentage"
  | "function"
  | "probability"
  | "complex"
  | "calculus";

export type TopicPrerequisite = {
  label: string;
  slug?: string;
};

export type TopicExample = {
  prompt: string;
  steps: string[];
  answer: string;
};

export type TopicPractice = {
  prompt: string;
  answer: string;
};

export type MathematicsTopic = {
  slug: string;
  title: string;
  level: MathematicsLevel;
  description: string;
  illustration: TopicIllustrationKind;
  visualCaption: string;
  concepts: string[];
  objectives: string[];
  explanation: string;
  prerequisites: TopicPrerequisite[];
  workedExample: TopicExample;
  practice: TopicPractice;
  isSample?: boolean;
};

export function getMathematicsLevel(value: string | undefined): MathematicsLevel {
  return MATHEMATICS_LEVELS.find((level) => level.id === value)?.id ?? "beginner";
}

export const MATHEMATICS_TOPICS: MathematicsTopic[] = [
  {
    slug: "number-system",
    title: "Number System",
    level: "beginner",
    description: "Meet whole numbers, place value and the number line as ways to describe quantity.",
    illustration: "number-line",
    visualCaption: "Numbers have a place and a position.",
    concepts: ["Place value", "Expanded form", "Ordering numbers", "Number lines"],
    objectives: [
      "Explain what a digit is worth in a number.",
      "Write a number in expanded form.",
      "Compare and locate whole numbers.",
    ],
    explanation:
      "A number is built from digits, and each digit's position tells us its value. A number line gives those values a place we can see and compare.",
    prerequisites: [],
    workedExample: {
      prompt: "What is the value of 4 in 4,582?",
      steps: [
        "Read the places from right to left: ones, tens, hundreds, thousands.",
        "The 4 is in the thousands place.",
      ],
      answer: "4 thousands, or 4,000.",
    },
    practice: {
      prompt: "What is the value of 7 in 7,209?",
      answer: "7,000. The 7 is in the thousands place.",
    },
  },
  {
    slug: "basic-arithmetic",
    title: "Basic Arithmetic",
    level: "beginner",
    description: "Use addition, subtraction, multiplication and division to work with quantities.",
    illustration: "arithmetic",
    visualCaption: "Break a calculation into friendly steps.",
    concepts: ["Four operations", "Inverse operations", "Mental strategies", "Estimation"],
    objectives: [
      "Choose an operation that matches a situation.",
      "Use place value to calculate mentally.",
      "Check whether an answer is reasonable.",
    ],
    explanation:
      "Arithmetic is the toolkit for combining and comparing quantities. Place-value strategies let us split a calculation into smaller, easier parts.",
    prerequisites: [{ label: "Counting and place value", slug: "number-system" }],
    workedExample: {
      prompt: "Find 27 + 18.",
      steps: ["Split 18 into 10 and 8.", "Add 10 to 27 to get 37.", "Add the remaining 8."],
      answer: "27 + 18 = 45.",
    },
    practice: {
      prompt: "Find 46 + 27 by splitting 27 into 20 and 7.",
      answer: "46 + 20 = 66, then 66 + 7 = 73.",
    },
  },
  {
    slug: "fractions",
    title: "Fractions",
    level: "beginner",
    description: "See how equal parts describe a whole, a quantity and a position on a number line.",
    illustration: "fraction",
    visualCaption: "Three shaded parts make three quarters.",
    concepts: [
      "Equal parts",
      "Numerator and denominator",
      "Proper, improper, and mixed fractions",
      "Equivalent fractions",
      "Fraction number line",
    ],
    objectives: [
      "Explain what the numerator and denominator tell us.",
      "Represent common fractions with equal-part models and a number line.",
      "Recognize proper, improper, mixed, and simple equivalent fractions.",
    ],
    explanation:
      "A fraction names equal-sized parts of a whole. The denominator tells how many equal parts make the whole; the numerator tells how many of those parts we are considering.",
    prerequisites: [{ label: "Sharing and equal groups", slug: "basic-arithmetic" }],
    workedExample: {
      prompt: "A chocolate bar is split into 6 equal pieces. You eat 2 pieces. What fraction did you eat?",
      steps: [
        "The denominator counts all 6 equal pieces.",
        "The numerator counts the 2 pieces eaten.",
      ],
      answer: "You ate 2/6 of the chocolate bar.",
    },
    practice: {
      prompt: "A rectangle is divided into 8 equal parts. Three parts are shaded. What fraction is shaded?",
      answer: "Three of the 8 equal parts are shaded, so the fraction is 3/8.",
    },
  },
  {
    slug: "decimals",
    title: "Decimals",
    level: "beginner",
    description: "Use tenths and hundredths to show parts of one and connect decimals to fractions.",
    illustration: "decimal",
    visualCaption: "Each place to the right is a smaller part of one.",
    concepts: ["Tenths and hundredths", "Decimal place value", "Comparing decimals", "Decimal addition"],
    objectives: [
      "Read the value of digits after the decimal point.",
      "Compare decimals by aligning their place values.",
      "Add decimals by lining up decimal points.",
    ],
    explanation:
      "Decimals extend place value to parts of one. In 3.4, the 4 represents four tenths; in 3.04, it represents four hundredths.",
    prerequisites: [{ label: "Place value", slug: "number-system" }],
    workedExample: {
      prompt: "Find 3.4 + 0.25.",
      steps: [
        "Write 3.4 as 3.40 so both numbers show hundredths.",
        "Align the decimal points and add the place values.",
      ],
      answer: "3.40 + 0.25 = 3.65.",
    },
    practice: {
      prompt: "Find 2.8 + 0.35.",
      answer: "Write 2.8 as 2.80. Then 2.80 + 0.35 = 3.15.",
    },
  },
  {
    slug: "factors-and-multiples",
    title: "Factors and Multiples",
    level: "beginner",
    description: "Spot number relationships through equal groups, factor pairs and skip-counting.",
    illustration: "factors",
    visualCaption: "Factor pairs build the same product.",
    concepts: ["Factors", "Multiples", "Divisibility", "Prime and composite numbers"],
    objectives: [
      "Find factor pairs for a whole number.",
      "Recognize multiples as equal jumps.",
      "Distinguish prime numbers from composite numbers.",
    ],
    explanation:
      "A factor divides a number into equal groups with no remainder. A multiple is the result of counting by that number.",
    prerequisites: [{ label: "Multiplication and division", slug: "basic-arithmetic" }],
    workedExample: {
      prompt: "Find the factor pairs of 12.",
      steps: ["Start with 1 × 12.", "Then check 2 × 6.", "The next pair is 3 × 4."],
      answer: "The factor pairs are (1, 12), (2, 6) and (3, 4).",
    },
    practice: {
      prompt: "List the factor pairs of 18.",
      answer: "The pairs are (1, 18), (2, 9) and (3, 6).",
    },
  },
  {
    slug: "basic-geometry",
    title: "Basic Geometry",
    level: "beginner",
    description: "Explore points, lines, angles and the properties that help us describe shapes.",
    illustration: "geometry",
    visualCaption: "Notice the sides, corners and symmetry.",
    concepts: ["Lines and angles", "Triangles", "Quadrilaterals", "Symmetry"],
    objectives: [
      "Name familiar two-dimensional shapes.",
      "Describe sides and angles using their properties.",
      "Recognize simple lines of symmetry.",
    ],
    explanation:
      "Geometry helps us describe shape, space and position. We can sort shapes by observable properties such as the number of sides and the kinds of angles they have.",
    prerequisites: [{ label: "Spatial observation" }],
    workedExample: {
      prompt: "A square has sides of 5 cm. What is its perimeter?",
      steps: ["A square has four equal sides.", "Add the four side lengths: 5 + 5 + 5 + 5."],
      answer: "The perimeter is 20 cm.",
    },
    practice: {
      prompt: "A triangle has side lengths 3 cm, 4 cm and 5 cm. What is its perimeter?",
      answer: "Add the side lengths: 3 + 4 + 5 = 12 cm.",
    },
  },
  {
    slug: "measurements",
    title: "Measurements",
    level: "beginner",
    description: "Choose useful units and measure length, mass, time, temperature and capacity.",
    illustration: "measurement",
    visualCaption: "A unit gives a measurement its meaning.",
    concepts: ["Length and mass", "Time and temperature", "Capacity", "Unit conversion"],
    objectives: [
      "Choose a sensible unit for a quantity.",
      "Read measurements from a simple scale.",
      "Convert between related metric units.",
    ],
    explanation:
      "A measurement combines a number with a unit. The unit tells us what the number counts, and equivalent units can describe the same length at different scales.",
    prerequisites: [
      { label: "Place value", slug: "number-system" },
      { label: "Decimal notation", slug: "decimals" },
    ],
    workedExample: {
      prompt: "Convert 2.4 metres to centimetres.",
      steps: ["One metre equals 100 centimetres.", "Multiply 2.4 by 100."],
      answer: "2.4 m = 240 cm.",
    },
    practice: {
      prompt: "Convert 350 centimetres to metres.",
      answer: "There are 100 centimetres in a metre, so 350 cm = 3.5 m.",
    },
  },
  {
    slug: "ratios-and-proportions",
    title: "Ratios and Proportions",
    level: "intermediate",
    isSample: true,
    description: "Compare quantities and scale them while keeping their relationship consistent.",
    illustration: "ratio",
    visualCaption: "The same relationship can be scaled up.",
    concepts: ["Equivalent ratios", "Ratio tables", "Unit rates", "Proportions"],
    objectives: [
      "Read a ratio as a comparison between quantities.",
      "Create equivalent ratios by scaling both parts.",
      "Use a ratio table to solve a missing-value problem.",
    ],
    explanation:
      "A ratio compares quantities multiplicatively. Equivalent ratios describe the same relationship even when both quantities are scaled by the same factor.",
    prerequisites: [
      { label: "Fractions", slug: "fractions" },
      { label: "Multiplication and division", slug: "basic-arithmetic" },
    ],
    workedExample: {
      prompt: "A mix uses 3 cups of oats for every 2 cups of fruit. How much fruit matches 6 cups of oats?",
      steps: ["The oats amount doubles from 3 to 6.", "Scale the fruit amount by the same factor: 2 × 2."],
      answer: "Use 4 cups of fruit to keep the 3:2 ratio.",
    },
    practice: {
      prompt: "Simplify the ratio 4:6.",
      answer: "Divide both parts by 2. The equivalent simplest ratio is 2:3.",
    },
  },
  {
    slug: "percentages",
    title: "Percentages",
    level: "intermediate",
    isSample: true,
    description: "Think of percent as parts per hundred and connect it to fractions and decimals.",
    illustration: "percentage",
    visualCaption: "A shaded grid makes “per hundred” visible.",
    concepts: ["Percent as per hundred", "Percent of a quantity", "Fraction-percent links", "Percent change"],
    objectives: [
      "Convert familiar fractions and decimals to percentages.",
      "Find a percentage of a quantity.",
      "Estimate a percentage answer before calculating.",
    ],
    explanation:
      "Percent means “per hundred.” A percentage can be represented as a fraction with denominator 100, a decimal, or a shaded part of a grid.",
    prerequisites: [
      { label: "Fractions", slug: "fractions" },
      { label: "Decimals", slug: "decimals" },
    ],
    workedExample: {
      prompt: "Find 15% of 80.",
      steps: ["10% of 80 is 8.", "5% is half of 10%, so it is 4.", "Combine 10% and 5%."],
      answer: "15% of 80 is 8 + 4 = 12.",
    },
    practice: {
      prompt: "Find 25% of 60.",
      answer: "25% is one quarter. One quarter of 60 is 60 ÷ 4 = 15.",
    },
  },
  {
    slug: "functions-and-relations",
    title: "Functions and Relations",
    level: "intermediate",
    isSample: true,
    description: "Follow how an input changes into an output through a rule, table or graph.",
    illustration: "function",
    visualCaption: "One clear rule connects each input to an output.",
    concepts: ["Input and output", "Function rules", "Tables and graphs", "Function notation"],
    objectives: [
      "Describe a relationship between input and output.",
      "Use a simple rule to find an output.",
      "Read a function from notation, a table or a graph.",
    ],
    explanation:
      "A function is a rule that assigns exactly one output to each allowed input. Tables, diagrams, formulas and graphs are different ways to show that relationship.",
    prerequisites: [
      { label: "Patterns and variables", slug: "basic-arithmetic" },
      { label: "Coordinate plane and graphs" },
    ],
    workedExample: {
      prompt: "If f(x) = 2x + 1, what is f(3)?",
      steps: ["Replace x with 3.", "Multiply 2 by 3, then add 1."],
      answer: "f(3) = 2(3) + 1 = 7.",
    },
    practice: {
      prompt: "If g(x) = x + 4, what is g(6)?",
      answer: "Replace x with 6: g(6) = 6 + 4 = 10.",
    },
  },
  {
    slug: "conditional-probability",
    title: "Conditional Probability",
    level: "advanced",
    isSample: true,
    description: "Update the chance of an event when you know that another event has happened.",
    illustration: "probability",
    visualCaption: "New information changes the sample space.",
    concepts: ["Conditional events", "Restricted sample spaces", "Two-way tables", "Tree diagrams"],
    objectives: [
      "Identify the condition that restricts the outcomes.",
      "Count outcomes within the restricted sample space.",
      "Explain a conditional probability as a fraction of possible outcomes.",
    ],
    explanation:
      "Conditional probability asks about an event inside a smaller sample space created by new information. The denominator counts only outcomes that meet that condition.",
    prerequisites: [
      { label: "Fractions and ratios", slug: "fractions" },
      { label: "Basic probability and sample spaces" },
    ],
    workedExample: {
      prompt: "A standard deck has 12 face cards. If a face card is selected, what is the probability that it is a king?",
      steps: ["The condition leaves 12 face cards in the sample space.", "Four of those face cards are kings.", "Write the favorable outcomes over the restricted total."],
      answer: "The probability is 4/12 = 1/3.",
    },
    practice: {
      prompt: "A standard deck has 26 red cards, including 13 hearts. Given that a card is red, what is the probability that it is a heart?",
      answer: "The condition leaves 26 red cards in the sample space, and 13 are hearts. The probability is 13/26 = 1/2.",
    },
  },
  {
    slug: "complex-numbers",
    title: "Complex Numbers",
    level: "advanced",
    isSample: true,
    description: "Extend the number line with an imaginary direction and explore the complex plane.",
    illustration: "complex",
    visualCaption: "A complex number has real and imaginary coordinates.",
    concepts: ["Imaginary unit", "Real and imaginary parts", "Complex plane", "Complex magnitude"],
    objectives: [
      "Recognize the imaginary unit i, where i² = -1.",
      "Identify real and imaginary parts of a complex number.",
      "Plot a simple complex number on the complex plane.",
    ],
    explanation:
      "Complex numbers combine a real part and an imaginary part. On a complex plane, the horizontal axis shows the real part and the vertical axis shows the coefficient of i.",
    prerequisites: [{ label: "Algebra" }, { label: "Square roots of negative values" }],
    workedExample: {
      prompt: "For z = 3 + 2i, identify its real and imaginary parts.",
      steps: ["Compare z with the form a + bi.", "The real part is a; the coefficient of i is b."],
      answer: "The real part is 3 and the imaginary part is 2. Its point on the complex plane is (3, 2).",
    },
    practice: {
      prompt: "For z = -1 + 4i, what point represents z on the complex plane?",
      answer: "Use the real part as the horizontal coordinate and the coefficient of i as the vertical coordinate: (-1, 4).",
    },
  },
  {
    slug: "differential-calculus",
    title: "Differential Calculus",
    level: "advanced",
    isSample: true,
    description: "Use changing slopes to describe how a function responds at a particular input.",
    illustration: "calculus",
    visualCaption: "A tangent shows the curve's slope at one point.",
    concepts: ["Rate of change", "Tangent slope", "Derivative notation", "Local behavior"],
    objectives: [
      "Interpret a derivative as an instantaneous rate of change.",
      "Connect a tangent line to the slope of a curve.",
      "Evaluate a simple derivative at a chosen input.",
    ],
    explanation:
      "A derivative describes how quickly a function changes at one input. Geometrically, it is the slope of the tangent line touching the graph at that point.",
    prerequisites: [
      { label: "Functions and relations", slug: "functions-and-relations" },
      { label: "Limits and algebraic fluency" },
    ],
    workedExample: {
      prompt: "For f(x) = x², what is the slope of the curve at x = 3?",
      steps: ["The derivative of x² is f′(x) = 2x.", "Substitute x = 3 into the derivative."],
      answer: "f′(3) = 2 × 3 = 6, so the tangent slope at x = 3 is 6.",
    },
    practice: {
      prompt: "For f(x) = x², what is the tangent slope at x = 2?",
      answer: "f′(x) = 2x, so f′(2) = 2 × 2 = 4.",
    },
  },
];
