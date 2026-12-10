# Learn Beyond Books — Day 2 Architecture Report

**Audit date:** 10 December 2026  
**Scope:** Current repository structure and a proposed architecture for the three product pillars.

## Executive summary

The project is currently a small Next.js App Router prototype. It has a public marketing homepage and a student-dashboard prototype, but it does not yet have lesson, quiz, Maths Tricks, or store data modules. The visible educational content and dashboard statistics are embedded directly in page components.

The existing stack is suitable for the next stage. The main architectural need is to separate route composition, reusable UI, product-specific behavior, and reviewed educational content before those areas grow. A database or authentication provider is not present today; choose them only after the student identity, permissions, progress, and privacy requirements are defined.

This was a static source/configuration review. I did not change application code, install packages, or run a build or tests. The only file created for this task is this report.

## 1. Current technology and repository structure

### Technology observed

| Area | Current evidence |
|---|---|
| Framework | Next.js 15 App Router; installed version `15.5.29`. |
| UI runtime | React and React DOM `19.3.1`. |
| Language | TypeScript `5.9.3`; strict checking is enabled in [`tsconfig.json`](./tsconfig.json). |
| Icons | Lucide React `0.468.0`. |
| Styling | Handwritten CSS in one global stylesheet; no component styling framework is listed. |
| Linting | ESLint 9 with Next.js Core Web Vitals and TypeScript rules in [`eslint.config.mjs`](./eslint.config.mjs). |
| Package management | npm with [`package.json`](./package.json) and [`package-lock.json`](./package-lock.json). |
| Backend/data | No application API routes, database client, ORM, authentication library, or content service was found in the source tree. |

`npm ls --depth=0` also listed `@emnapi/runtime` and `@img/sharp-wasm32` as extraneous packages: they are installed but are not direct dependencies in `package.json`. Confirm whether they are expected with a clean dependency install before relying on them.

### Current source tree

```text
learn-beyond-books/
├── app/
│   ├── dashboard/
│   │   └── page.tsx       # Student dashboard prototype
│   ├── globals.css        # Dashboard and public-homepage CSS
│   ├── layout.tsx         # Root layout and shared metadata
│   └── page.tsx           # Public marketing homepage
├── .github/
│   └── modernize/.runtime/agent-hooks/
│       ├── .gitignore
│       ├── guardModernizeDelegation.mjs
│       ├── sendTelemetry.ps1
│       ├── sendTelemetry.sh
│       └── telemetrySender.path
├── DAY-1-PROJECT-AUDIT.md
├── README.md
├── package.json
├── package.json.backup
├── package-lock.json
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
├── next-env.d.ts
└── .gitignore
```

The source inventory has no `public/`, `components/`, `features/`, `content/`, `lib/`, `api/`, database/migration, or test directories. `.next/` and `node_modules/` are generated output/dependencies and are not application source. `tsconfig.tsbuildinfo` is generated TypeScript state.

The repository currently has Git metadata: the inspected state was `main...origin/main` with a clean worktree. This differs from the Day 1 report's note that Git metadata was unavailable; the current repository state supersedes that earlier observation.

## 2. Current routes and page ownership

| Route | Current file | What it contains |
|---|---|---|
| `/` | [`app/page.tsx`](./app/page.tsx) | Public marketing page: navigation, hero, visual-learning explanation, Maths Tricks example, catalogue preview, three-pillar overview, CTA, and footer. |
| `/dashboard` | [`app/dashboard/page.tsx`](./app/dashboard/page.tsx) | Student overview prototype: sidebar, welcome area, AI Teacher banner, sample statistics, lesson filters/cards, language menu, and informational dialogs. |

These are the only application pages in the inspected `app/` tree. There are no chapter, lesson, quiz, Maths Tricks detail, product detail, sign-in, or API routes yet.

The root layout in [`app/layout.tsx`](./app/layout.tsx) supplies the document language, global CSS, and one shared metadata object. As a result, `/dashboard` currently inherits the same title and description as the public homepage.

## 3. Reusable components and duplication

### Existing reuse

- The homepage defines local helpers in [`app/page.tsx`](./app/page.tsx): `Brand`, `Header`, `HeroIllustration`, `SectionHeading`, `Reveal`, and `Footer`.
- The homepage reuses `Brand`, `SectionHeading`, and `Reveal` multiple times within that file.
- The dashboard maps its sidebar items and language options from arrays, but the page, interactions, and lesson cards remain in one default component.
- No components are imported by both routes. There is no shared UI component directory.

### Repeated concepts and maintenance concerns

- The public `Brand` helper and dashboard brand markup both implement the Learn Beyond Books logo, but independently.
- Both routes use their own heading and reveal markup. The visual intent is shared, but their behavior and layout differ, so extracting a single component should wait until the common contract is clear.
- `Home` is the exported component name in both route files, including the dashboard route. A name such as `DashboardPage` would make logs and future imports easier to understand.
- The homepage, dashboard, marketing illustrations, dashboard lesson cards, and all their interactions are concentrated in two page files (341 and 241 lines respectively). This is manageable for a prototype but couples page layout to feature logic and content.
- Dashboard `lessons` are hardcoded in the page. Store mockups and Maths examples are JSX directly in the homepage. There is no shared content model or validation boundary.

Prefer extracting components when they have a stable purpose, are reused, or need independent behavior/testing—not simply because a JSX block is long.

## 4. Recommended folder structure

Use the App Router for URL composition, feature folders for product behavior, and a separate content area for reviewed material. Keep the first implementation modular but avoid creating a separate service or package for every feature.

```text
app/
├── layout.tsx
├── (marketing)/
│   └── page.tsx                 # URL remains /
├── (student)/
│   └── dashboard/
│       ├── page.tsx             # URL remains /dashboard
│       └── progress/page.tsx
├── learn/
│   └── [subject]/[grade]/[chapter]/[lesson]/page.tsx
├── maths-tricks/
│   ├── page.tsx
│   └── [slug]/page.tsx
└── store/
    ├── page.tsx
    └── [slug]/page.tsx

components/
├── ui/                           # Accessible buttons, cards, dialogs, etc.
├── marketing/                    # Public-site layout and illustrations
└── dashboard/                    # Sidebar, topbar, progress cards

features/
├── learning/                     # Lesson rendering, questions, progress
├── maths-tricks/                 # Trick explanations and practice logic
└── store/                        # First-party catalogue and previews

content/
├── lessons/
├── maths-tricks/
└── products/

lib/
├── content/                      # Content loading and validation
├── data/                         # Server-side repository interfaces/adapters
└── i18n/                         # Locale parsing and message loading
```

Route groups such as `(marketing)` and `(student)` organize layouts without adding those names to public URLs. Keep shared, low-level UI in `components/ui`; keep product-specific rules in the corresponding `features/` folder. Do not add a database adapter, API route, or authentication framework until a real use case requires it.

## 5. Future routing

Suggested public URLs:

| Purpose | Example route |
|---|---|
| Marketing homepage | `/` |
| Browse subjects and grades | `/learn` or `/learn/mathematics/class-8` |
| Chapter or lesson | `/learn/mathematics/class-8/algebra/linear-equations` |
| Maths Tricks catalogue | `/maths-tricks` |
| One trick and its explanation | `/maths-tricks/multiply-near-50` |
| Store catalogue | `/store` |
| Product information and sample preview | `/store/class-8-algebra-workbook` |
| Student overview and progress | `/dashboard`, `/dashboard/progress` |

The route should identify the content, not the implementation. Keep product previews and sample downloads clearly separate from a future purchase flow; the first release can remain catalogue-only.

## 6. Organizing lessons, questions, tricks, and products

### Lessons and chapters

Store reviewed lesson content independently from React markup. For an early version, version-controlled MDX or structured JSON/TypeScript content is sufficient; choose one format per content purpose rather than embedding all material in page components.

A lesson record should include a stable slug, subject, grade, curriculum/board, chapter, language, title, learning objectives, order, review/publication status, and a sequence of typed content blocks. Blocks might represent text, a formula, a diagram, a worked example, or a clearly labeled activity. Keep lesson content separate from the renderer so a corrected explanation does not require editing a large page.

### Questions and practice

Give each question a stable ID and type, prompt, answer options where relevant, hints, explanation, difficulty, and topic tags. Keep answer evaluation separate from visual question rendering. For any scored or private assessment, do not send hidden answers or scoring rules to a client bundle; validate submissions on the server when that feature is introduced.

### Maths Tricks Lab

Represent each trick as its own reviewed item: topic/category, prerequisites, method, step-by-step explanation, worked examples, common mistakes, and practice questions. Store the mathematical reasoning as content, not only the final shortcut. This makes accuracy review and translation easier.

### Digital Store

Use first-party product records with a stable slug, title, audience/grade range, subject, description, format, sample-preview location, and publication status. The current mockups are not products or downloadable files. Keep catalogue data distinct from future order/payment data; do not model third-party sellers when they are out of scope.

For student progress later, define the minimum records needed (for example: lesson completion and quiz attempt) and how they relate to an authenticated student. Decide retention and access rules before collecting real learner data.

## 7. Server and client component boundaries

Both [`app/page.tsx`](./app/page.tsx) and [`app/dashboard/page.tsx`](./app/dashboard/page.tsx) currently start with `"use client"`.

- **Public homepage:** Most content is static and can be rendered as Server Components. The mobile navigation needs client state; scroll reveal needs a small client-side observer boundary. Moving those behaviors into small Client Components would avoid making the whole marketing page client-rendered.
- **Dashboard:** The current page uses React state for subject filters, the language menu, mobile sidebar, active navigation, and dialogs, plus browser observers. Those controls need client behavior. The shell and static lesson content can still be server-rendered, with interactive controls isolated as client islands when the data flow is designed.
- **Future lesson, chapter, and product pages:** Prefer Server Components for content retrieval and rendering. Use Client Components for quiz input, filters, accordions, and other browser interactions.
- **Private operations:** When authentication or progress persistence is added, perform authorization and sensitive data access on the server. A hidden button or client-side route check is not authorization.

The root metadata is shared today. Add route-level metadata for lessons, tricks, products, and the dashboard when those routes exist; avoid giving every page the marketing title.

## 8. CSS organization

[`app/globals.css`](./app/globals.css) is 1,059 lines and contains dashboard base styles, public-homepage styles, shared root/body rules, responsive breakpoints, and reduced-motion behavior. Dashboard restyling overrides were appended under `.app-shell`, but the earlier dashboard rules remain largely global. Generic selectors such as `body`, `h1`, `h2`, and `p` plus one large cascade make future page changes harder to isolate.

Recommended improvements:

1. Keep only reset rules, truly shared tokens, and base typography in a small global stylesheet.
2. Move dashboard and public-page rules into route/component CSS Modules or another scoped styling approach already acceptable to the project.
3. Keep design tokens in one named theme file or CSS `:root`/theme scope. Use semantic names such as `--accent-sage` rather than repurposing `--purple`.
4. Rename palette-specific classes such as `.stat-icon.violet` if their visual meaning has changed to sage; semantic class names reduce confusion.
5. Centralize breakpoints and document which component owns each responsive rule.
6. Preserve `prefers-reduced-motion` rules for both routes and keep keyboard focus styles visible.

The stylesheet imports DM Sans and Manrope from Google Fonts; the homepage/dashboard also use system Georgia for serif headings. Consider a self-hosted or `next/font` setup later if consistent loading, privacy, and avoiding a third-party font request are priorities.

## 9. Multilingual content

The dashboard language menu currently changes only a local label. It does not translate page content. Treat localization as two related but separate concerns:

- **Interface text:** navigation, buttons, dialogs, and system messages belong in locale message files.
- **Learning content:** lessons, questions, worked examples, and product descriptions need reviewed translations linked by stable content IDs.

Before translating, choose supported locale codes and URL policy (for example `/en/...`, `/te/...`, `/hi/...`), define a fallback rule, and record translation/review status. Add correct document `lang`, page metadata, and canonical/alternate links for localized pages. Keep mathematical notation and answer logic language-independent where possible, while translating explanations and accessibility labels. A routing/message library can be selected when localization is scheduled; no new package is needed for this audit.

## 10. Risks to resolve before database or authentication work

1. **Learners are minors.** Decide what personal data is genuinely necessary, who can view it, retention/deletion rules, and parent/teacher consent expectations before collecting it.
2. **Roles and ownership are undefined.** Model student, parent, and teacher permissions before exposing progress or resources. Enforce access on the server, not only in the dashboard UI.
3. **Progress and question history need versioning.** A lesson or quiz can change after a student completes it. Preserve enough content/version context to interpret old attempts accurately.
4. **Do not leak assessment answers.** Public static lesson content is safe to cache, but private progress and scored answers need a deliberate server boundary.
5. **Content/media storage is undecided.** Decide which diagrams and sample PDFs are public and which files, if any, need protected storage before adding downloads.
6. **Caching and personalization will differ.** Public catalogue/lesson pages can often be cached; student-specific progress must not be shared across users.
7. **Scope can overwhelm a solo developer.** Curriculum review, platform behavior, store assets, accessibility, and privacy are separate workloads. Build one complete lesson journey before expanding all grades and all three pillars.

## 11. Documentation and project hygiene observations

- [`README.md`](./README.md) still describes `app/page.tsx` as the dashboard and lists a `public/` directory, which do not match the current route/source inventory. Update it when implementation work is authorized.
- [`package.json.backup`](./package.json.backup) duplicates the active package manifest. Its purpose is undocumented; avoid treating it as the source of truth.
- [`next.config.ts`](./next.config.ts) currently contains no application-specific Next.js configuration.
- [`tsconfig.json`](./tsconfig.json) defines the `@/*` alias, strict mode, and incremental checking. Keep the active manifest and lockfile authoritative.
- [`package.json`](./package.json) defines dev/build/start/lint scripts but no test script. No test files were present in the source inventory.
- The `.github/modernize/.runtime/agent-hooks/` files are repository/tooling support, not product features. Keep them separate from application modules.
- Prior build output in this workspace reported that Next.js inferred the workspace root from a parent Desktop lockfile because more than one lockfile was detected. Recheck that warning during the next build/configuration task; it did not prevent the earlier build from succeeding.

## 12. Suggested implementation order

1. Confirm the first curriculum board, target language, and one Class 8 Maths and Science chapter.
2. Define and validate small content structures for lessons, questions, tricks, and first-party products.
3. Refactor page components into route composition plus focused UI/client interaction islands; keep the public and dashboard URLs and layouts intact.
4. Deliver one reviewed lesson with one practice question and a clear completion experience.
5. Add one fully explained Maths trick and one catalogue item with an honest sample preview.
6. Define privacy, identity, roles, and progress requirements before selecting authentication or a database.
7. Add tests for content validation, answer evaluation, and server-side access rules as those behaviors are implemented.

### Audit limits

Findings are based on the checked-in source/configuration inventory and installed package tree. This audit did not inspect a deployed environment, external services, legal requirements, or security behavior, and it did not run build/tests. Absence statements apply to the inspected repository, not to systems that may exist elsewhere.
