# Learn Beyond Books — Day 1 Project Audit

**Audit date:** 10 December 2026  
**Project stage:** Day 1 of the 90-day project

## Executive summary

This repository is a small Next.js frontend prototype, not yet a working learning platform. It has a public marketing homepage and a separate student-dashboard screen. The pages render and build, but lessons, student accounts, progress, quizzes, the Maths Tricks Lab and the store are not connected to real content or data.

The strongest evidence is in the source: the lesson list and dashboard numbers are hardcoded, and lesson, AI Teacher, help-centre and lab actions display “coming soon” messages. There is no backend, database, authentication, payment integration, or automated test suite in the project files inspected.

**Bottom line:** the visual starting point is in place; the first product milestone should make one small Class 8 learning journey genuinely work.

## 1. Existing technology stack

| Area | Evidence |
|---|---|
| Framework | Next.js 15 App Router. The installed version is 15.5.29; `package.json` allows compatible 15.x releases. |
| UI | React 19.3.1 and React DOM 19.3.1. |
| Language | TypeScript 5.9.3. Strict type checking is enabled in [`tsconfig.json`](./tsconfig.json). |
| Icons | Lucide React 0.468.0. |
| Styling | One global CSS file with custom CSS and media queries; no component styling framework is listed. |
| Linting | ESLint 9 with Next.js Core Web Vitals and TypeScript rules. |
| Package manager | npm, with [`package-lock.json`](./package-lock.json). |
| Application data/services | No database, authentication, API, payment, CMS, or product-specific service dependency is declared. |

Installed versions are from `npm ls --depth=0`; requested version ranges are in [`package.json`](./package.json).

## 2. Folder structure

```text
learn-beyond-books/
├── app/
│   ├── dashboard/
│   │   └── page.tsx       # Student dashboard prototype
│   ├── globals.css        # Shared dashboard and public-site styles
│   ├── layout.tsx         # Root layout and shared metadata
│   └── page.tsx           # Public marketing homepage
├── .github/               # Repository workflow/support files
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── package.json.backup
├── README.md
└── tsconfig.json
```

`node_modules/` and `.next/` are dependency/build output, not application source. There is no `public/`, component, feature, content, API, database, or test folder in the source inventory inspected. The README describes a `public/` folder and root dashboard that do not match the current project.

## 3. Current pages and components

- **`/` — public homepage:** [`app/page.tsx`](./app/page.tsx). Contains the navigation, hero, seven marketing sections, CSS-drawn educational and product illustrations, and footer. Small helpers such as `Header`, `SectionHeading`, `HeroIllustration`, `Reveal`, and `Footer` live in the same file.
- **`/dashboard` — student dashboard prototype:** [`app/dashboard/page.tsx`](./app/dashboard/page.tsx). Contains the sidebar, welcome panel, sample lesson cards, filters, language menu, and informational dialog in one page component.
- **Root layout:** [`app/layout.tsx`](./app/layout.tsx). Sets the document language, global stylesheet, title, description, and keywords.
- **Styling:** [`app/globals.css`](./app/globals.css). Defines styles for both the dashboard and the public homepage, including their responsive breakpoints and homepage reveal effects.

There are no separate lesson, chapter, quiz, maths-trick, store-product, account, or teacher-resource routes in the source inventory.

## 4. Features that work (and the evidence)

“Works” here means the page or local UI behavior is implemented. It does not mean there is a real account or saved learning data.

- `npm run build` succeeds and statically generates `/` and `/dashboard`.
- The homepage renders the requested marketing sections, navigation anchors, catalogue preview, and three product-style mockups.
- Homepage navigation links target sections on the same page. Its mobile navigation is controlled by React state.
- The homepage uses `IntersectionObserver` to reveal selected sections, has a fallback when the API is unavailable, and includes reduced-motion CSS.
- The dashboard filters its three hardcoded sample lessons by Maths and Science.
- The language menu changes its displayed language name in local React state.
- Dashboard buttons can scroll to the in-page lesson and progress sections. Informational dialogs can be opened and dismissed.
- The example calculation `48 × 52 = (50 − 2)(50 + 2) = 2500 − 4 = 2496` is mathematically correct.
- CSS includes responsive breakpoints for the homepage and dashboard. The homepage was browser-checked at desktop, tablet, and mobile widths; no horizontal overflow was observed and its mobile menu opened. The dashboard’s responsive behavior was inspected in CSS, but was not separately browser-tested during this audit.

## 5. Placeholder or demo-only features

- **Dashboard content and progress:** three lesson cards, a Class 8 student identity, and “4 days”, “12 lessons”, and “76%” statistics are static values in [`app/dashboard/page.tsx`](./app/dashboard/page.tsx). They are not read from a student account or database.
- **Starting or continuing a lesson:** displays a message that lesson content will be connected later; no lesson route or lesson player is present.
- **AI Teacher, help centre, and interactive labs:** the buttons open explanatory dialogs. No AI service, help content, or lab is connected.
- **Language selection:** changes the selected label only; it does not translate page content.
- **Homepage learning examples:** the circle and area diagrams are CSS illustrations. The page labels its lesson preview illustrative and says the diagrams are not interactive simulations. There are no video assets.
- **Maths Tricks Lab:** the correct 48×52 example is static explanatory content; it is not an exercise, challenge, or calculation tool.
- **Store:** the workbook, worksheet, and guide are mockups, not downloadable products. The page clearly says catalogue purchasing is coming soon.
- **Student profile/avatar and dashboard navigation:** represent a sample account; no sign-in or profile management is connected.

## 6. Missing features against the stated product

| Product area | Missing from the current source |
|---|---|
| Visual Learning Platform | Curriculum/board selection, chapter catalogue, real Class 8 lesson content, lesson/video player, interactive activities, practice, quizzes, answer checking, and recorded student progress. |
| Maths Tricks and Calculation Lab | A browsable trick library, requested topic coverage, actual exercises/challenges, answer checking, and clear explanations associated with each trick. Only one static multiplication example is shown. |
| Digital Educational Store | Real owned-product records, descriptions, sample previews/downloads, Maths and Science PDFs, student eBooks, B.Ed lesson plans, teacher resources, PPTs, and concept maps. Catalogue-only/no-payment is appropriate for the first release, but even the catalogue is currently illustrative. |
| Platform foundation | Authentication and roles, data persistence, content authoring/management, APIs or another data source, error/loading states, and a real dashboard linked to an account. |
| Quality controls | Automated tests, documented real-content review, accessibility checks, security/dependency review evidence, and a CI workflow were not found in the project source inventory. |

The absence of payment processing is not a defect for the stated first release; the brief explicitly excludes it.

## 7. Code quality issues

1. **Large page modules:** Both page implementations contain many sections and interactions in one file. This makes later content and feature changes harder to review and test.
2. **One global stylesheet:** [`app/globals.css`](./app/globals.css) includes two distinct site experiences and broad element selectors. Changes for one route can unintentionally affect the other.
3. **Client-rendered static content:** Both pages declare `"use client"` even though much of their content is static. The homepage needs client-side state for its menu and reveal behavior, but the whole page does not need to be one client component.
4. **No automated test script:** [`package.json`](./package.json) defines `dev`, `build`, `start`, and `lint`, but no test command or test framework.
5. **Stale project documentation:** [`README.md`](./README.md) calls the root route the dashboard and documents prototype features without mentioning the current public homepage or separate `/dashboard` route.
6. **Backup manifest:** [`package.json.backup`](./package.json.backup) is a second package manifest whose purpose and freshness are not documented. It may confuse future dependency changes.
7. **Build-root ambiguity:** `next build` warns that it selected the Desktop parent because both the parent and project have lockfiles. The application still builds, but the workspace root should be made explicit or the unrelated parent lockfile situation clarified.
8. **Repository status unavailable:** the project directory has no Git repository metadata. There is no local commit history or working-tree diff to establish a safe baseline or recover previous changes.

## 8. TypeScript and build problems

- **TypeScript:** `strict` is enabled. `npx tsc --noEmit` completed without diagnostics during the audit.
- **Production build:** `npm run build` completed and produced static routes for `/` and `/dashboard`.
- **Lint:** `npm run lint` exits successfully, with four `no-unused-vars` warnings in `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs`. No lint errors were reported.
- **Build warning:** Next.js reports multiple lockfiles and infers the workspace root from `C:\Users\Thaduriomprakash\Desktop\package-lock.json`. This warning is about workspace configuration; it did not fail the build.
- **Tests:** no application tests were found or run, and there is no test script. A clean build does not verify lesson behavior, accessibility, or product requirements.
- **Dependency security:** this audit did not run a vulnerability/advisory scan, so it makes no claim that installed dependencies are free of known vulnerabilities.

## 9. Mobile responsiveness

- The homepage has responsive layouts, a collapsible navigation menu, and explicit breakpoints at 950px, 700px, and 390px.
- The dashboard stylesheet has breakpoints at 1100px, 850px, and 650px, including a collapsible sidebar and single-column lesson cards on narrow screens.
- Browser checks of the homepage at desktop, tablet, and mobile sizes found no horizontal overflow; the mobile menu opened successfully.
- The dashboard layout is designed to respond to smaller screens, but it was not independently exercised in a browser during this audit.
- No automated visual regression, device/browser matrix, or screen-reader test was found.

## 10. Security and privacy concerns

- **Student data is not implemented yet.** The current profile, class, lesson progress, and statistics are mock data. Do not present them as real account data.
- **Minor learners require deliberate privacy design.** Before collecting real names, ages, school information, quiz results, or progress, define data minimization, access controls, retention/deletion, and appropriate parent/teacher consent and operational policies.
- **No authentication or authorization exists in the inspected application.** That is acceptable for a static prototype, but a dashboard URL is not access-controlled. Add server-side authorization before putting real student data behind it.
- **No server/API/database boundary exists yet.** There is no server-side secret handling or data-access layer in the inspected source. Keep future credentials out of browser code and define authorization at the server boundary.
- **External font request:** [`app/globals.css`](./app/globals.css) imports Google Fonts. This creates a third-party network dependency for font loading; assess privacy, availability, and self-hosting needs before production.
- **Security headers are not configured** in [`next.config.ts`](./next.config.ts); no CSP or other explicit response-header policy was found in the inspected app configuration.
- **Payments are absent by design.** Keep first-release product cards informational and do not imply that checkout or purchasing is available.
- This was a source/configuration review, not a penetration test, legal review, secret scan, or dependency vulnerability scan.

## 11. Recommended architecture

Keep the first version deliberately small. Build around real learning content rather than adding infrastructure before the first lesson flow is clear.

```text
app/
  (public)/                 # Public homepage and catalogue
  dashboard/                # Student overview
  lessons/[subject]/...     # Chapter/lesson reading and activities
  maths-tricks/              # Trick catalogue and individual explanations
  store/[product]/           # Owned-product details and sample preview
components/
  ui/                        # Small reusable accessible UI pieces
features/
  learning/                  # Lesson content, progress, practice
  maths-tricks/              # Trick explanations and exercises
  store/                     # Owned product catalogue
content/                     # Reviewed, versioned curriculum content
lib/
  validation/                # Runtime validation for content and inputs
  data/                      # Data-access boundary, once persistence is chosen
```

- Keep static page content in server components by default; use client components only for interactions that need browser state.
- Define a lesson as structured content: subject, class, curriculum reference, chapter, learning goals, explanation, media/diagram, activity, questions, answers, and review status.
- Make the Maths Tricks Lab store each technique with prerequisites, accurate step-by-step reasoning, worked examples, and practice—not just a shortcut answer.
- Model store items as first-party products with description, format, sample preview, and publication status. Do not add checkout or seller functionality in the first release.
- Decide the identity and persistence approach before building student progress. Keep access checks and future secrets on the server.
- Add focused tests for content validation, answer checking, access rules, and the student learning path; run them alongside build and lint checks.

## 12. Risks for a solo developer

1. **Scope overload:** three substantial products—learning platform, maths lab, and store—can each become a project on their own. A broad but shallow launch risks leaving all three as demos.
2. **Content production and review:** curriculum-aligned mathematics and science explanations need authoring and subject review, not only frontend work.
3. **Student privacy and access control:** designing authentication, progress storage, permissions, and minor-appropriate data handling adds work that is not represented in the current UI.
4. **Unclear curriculum target:** “Class 8” alone does not identify a board, syllabus, language, or chapter order.
5. **One-person bottlenecks:** design, development, content writing, accuracy checks, accessibility, deployment, support, and operations compete for the same time.
6. **No Git history:** without a repository baseline, changes are harder to safely review, back up, and roll back.
7. **Unverified dependencies and runtime environment:** a build pass is useful but does not replace dependency advisories, production configuration, backups, monitoring, or testing on deployed infrastructure.

## 13. Recommended Week 1 priorities

1. **Establish a safe project baseline.** Create or connect the Git repository, make an initial commit, and add a basic CI check for install, lint, type-check, and build.
2. **Freeze the smallest curriculum scope.** Select the Class 8 curriculum/board, language, and one Mathematics chapter plus one Science chapter. Confirm who reviews subject accuracy.
3. **Specify one complete student journey.** Define how a learner reaches a chapter, studies an explanation, completes one activity or quiz, sees feedback, and—if persistence is in scope—returns to saved progress.
4. **Agree on data and privacy before accounts.** Choose what student information is necessary, who can see it, how it is stored/deleted, and which parent/teacher permissions apply. Do not collect real student data until these decisions are made.
5. **Build one real vertical slice before broad catalogues.** Implement and review one Class 8 lesson end to end; then add one Maths trick with a full explanation and practice question.
6. **Represent the store honestly as a catalogue.** Decide the first few products and required descriptions/sample previews. Keep buying and payment flows out of the first release.
7. **Add a small quality baseline.** Test the lesson and answer flow, check keyboard and reduced-motion behavior, run responsive checks on both routes, and record a dependency/security review separately from the build result.

### Audit limitations

Findings are based on the source, package/configuration files, available README, build/type-check/lint results, and homepage browser checks described above. No Git history was available. No backend or deployed service was supplied for inspection. Absence statements refer to the project files inventoried for this audit, not to systems that may exist outside this workspace.
