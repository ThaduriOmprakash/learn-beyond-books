# Mathematics Content Model

## Purpose

This is a conceptual model for organizing learning content. It describes the meaning and relationships of the entities, not database tables, migrations, API endpoints, or application code.

The model must support a learner choosing a subject, a level, and a topic independently. A school class or curriculum board is optional reference information; neither is required to find or open a lesson.

## Conceptual relationship map

```text
Subject
  ├── offers Level options (Beginner / Intermediate / Advanced)
  └── contains Topics
        └── contains Subtopics
              └── organizes Concepts
                    ├── has optional Prerequisite relationships to Concepts
                    └── is taught by one or more Lessons
                          └── contains ordered Lesson Sections
                                ├── may contain Worked Examples
                                ├── may contain Practice Questions
                                │     └── has one or more authored Answers/solutions
                                └── may reference Media Assets

Media Assets can be reused by lessons, sections, examples, or questions.
Optional curriculum references can point to concepts or lessons.
```

## Entity descriptions

| Entity | What it represents | Main relationships and design notes |
|---|---|---|
| **Subject** | A broad learning area, such as Mathematics or Science. | Contains topics and exposes the levels supported for that subject. Keep it independent of grade and board. |
| **Level** | A learner-facing depth choice: Beginner, Intermediate, or Advanced. | A subject may provide descriptors for each level. A level is not a class, age, or measured ability. Lessons/concept treatments can recommend a level; selecting it must not block other content. |
| **Topic** | A browsable area within a subject, such as Geometry or Statistics. | Belongs to one subject and can contain subtopics. Topics can span levels. Give each a stable identity and optional parent if nested topic groups are useful. |
| **Subtopic** | A smaller grouping within a topic, such as “linear equations” under Algebra. | Belongs to a topic and groups related concepts. Avoid deep nesting that makes navigation harder. |
| **Concept** | A distinct mathematical idea or learning outcome, such as equivalent fractions or slope. | Belongs to a subtopic (or directly to a topic for a small area). Can be taught by multiple lessons and can link to several prerequisite concepts. Keep a stable ID so it can be reused across levels and locales. |
| **Lesson** | A coherent learning experience that teaches one or more concepts. | References one or more concepts, has an optional recommended level, and contains ordered sections. A lesson can connect to more than one topic without duplicating concepts. |
| **Lesson Section** | An ordered piece of lesson content. | Belongs to a lesson and has a content kind, position, and localized content. Sections are optional and composable; not every lesson needs every kind. |
| **Worked Example** | A problem plus a reasoned solution that demonstrates a method. | Can be embedded in a section or referenced by one. It should include the prompt, ordered steps, final result, and explanation; allow diagrams or media references. |
| **Practice Question** | A learner task used for practice or review. | Targets one or more concepts and may include a format, prompt, choices, hint, difficulty, and scoring approach. A question can be used in a lesson or a reusable practice set. |
| **Answer** | Authored expected answer information and feedback for a question. | May include one or more accepted answers, working, explanation, rubric, and misconception guidance. Keep the authored solution distinct from a learner's submitted response. For scored activities, do not expose protected answer keys to the browser. |
| **Media Asset** | A diagram, image, animation, video, audio clip, or simulation resource. | May be reused by sections, examples, or questions. Store a stable asset reference and include type, alternative text, captions/transcript where relevant, source/rights, language, and accessibility details. |
| **Prerequisite Relationship** | A typed connection from one concept to another concept that may help prepare for it. | Connects two concepts, records the relationship (helpful, strong dependency, or contextual), and can link to a refresher. It is advisory, not a gate. Prevent cycles in the graph. |

### Optional curriculum reference

Keep curriculum alignment outside the core concept identity. An optional reference can connect a concept or lesson to a board, course, grade/class, document, academic year, edition, and source location. This makes future curriculum mapping possible without making curriculum selection part of the learner's required path.

## Lesson structure

A lesson is a sequence of sections rather than one fixed template. Authors can use the sections that serve the objective:

1. Introduction and why the idea matters.
2. Learning objectives.
3. Prerequisite concepts and optional refreshers.
4. Simple explanation.
5. Visual explanation, diagram, video, animation, or simulation.
6. Step-by-step worked examples.
7. Interactive activity, when it adds learning value.
8. Practice questions.
9. Detailed answers, reasoning, and feedback.
10. Summary and revision prompts.

The content kind should say what a section does; the renderer decides how it appears. A lesson may combine explanation and a diagram, omit interactivity, or include several examples. Do not create empty placeholder sections just to satisfy a checklist.

## Example relationship

```text
Subject: Mathematics
Level options: Beginner, Intermediate, Advanced
Topic: Algebra
Subtopic: Linear equations
Concept: Preserve equality when solving an equation
  Prerequisites: arithmetic operations; meaning of equality
Lesson: Solving a one-variable equation
  Sections: introduction, visual balance model, worked example, practice, answer explanations, summary
  Recommended level: Beginner or Intermediate, depending on the lesson treatment
  Optional curriculum references: none required
```

An Intermediate lesson can revisit the same concept with more steps or unfamiliar contexts. It should refer to the same concept identity while having its own objectives and prerequisite notes.

## Content quality and lifecycle

- Give concepts, lessons, questions, answers, and assets stable identifiers independent of display titles.
- Keep each localized text variant tied to the same underlying content identity; store translation/review status per locale.
- Track draft, reviewed, and published status, along with author/reviewer and revision information where practical.
- Record official curriculum references as evidence, not as the definition of a mathematical concept.
- Keep asset rights, source, captions, and alternative text alongside media metadata.
- Validate authored question-answer relationships and prerequisite links before publication.
- Make prerequisite links directional and acyclic. A concept may have multiple prerequisites; a learner can still open it and choose a refresher.
- Keep user responses, attempts, and progress separate from authored questions and answer keys.

## Future extension points

- **Other subjects:** reuse the general Subject → Topic → Concept → Lesson structure while allowing subject-specific section kinds and assessment formats.
- **Early learning through higher education:** add concepts and content without encoding a single grade sequence into the core model.
- **Multiple languages:** localize interface messages and learning content separately; retain stable content IDs across translations.
- **Interactive simulations:** represent an activity as a section with a referenced simulation asset/configuration, learning objective, controls, and an accessible non-interactive alternative where feasible.
- **Videos and animations:** reference media assets with captions/transcripts, descriptive text, source/rights, and localized variants.
- **Independent learning:** show optional prerequisites, objectives, and self-contained explanations without requiring a course enrollment or diagnostic.
- **Future curricula:** add optional, source-anchored alignment metadata to content; never make a board or class a required field for browsing.
