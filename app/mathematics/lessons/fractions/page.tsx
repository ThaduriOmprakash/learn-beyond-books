import type { Metadata } from "next";
import { FractionsLesson } from "../FractionsLesson";

export const metadata: Metadata = {
  title: "Understanding Fractions | Beginner Mathematics | Learn Beyond Books",
  description:
    "Learn how fractions show equal parts of a whole with visual examples, worked explanations, and interactive practice.",
};

export default function FractionsLessonPage() {
  return <FractionsLesson />;
}
