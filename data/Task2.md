# Task 2 — Professional Experience & About Architecture

**Status:** COMPLETED  
**Priority:** High  
**Scope:** 2  
**Commit:** `scope(Task2): establish professional experience architecture`

## 1. Objective

Establish a structured professional identity and experience architecture for Dev Gautam Kumar.

The About page should remain a concise introduction rather than becoming a long CV.

Detailed information about professional experience, organizational involvement, career progression, and community leadership should be represented through dedicated content sections that can eventually become independently accessible pages.

This scope should also establish reusable structured data to support future knowledge graph relationships and SEO improvements.

## 2. Core Principles

- Keep the About page concise.
- Separate identity, biography, and professional history.
- Avoid duplicated information across components.
- Preserve existing application architecture.
- Reuse `src/data/identity.json`.
- Represent historical and current positions accurately.
- Never fabricate employment dates, responsibilities, or achievements.
- Preserve the existing visual design language.
- Build for future internal linking and structured content.

## 3. Initial Repository Inspection

Before implementation:

1. Read `/AGENT.md`.
2. Inspect `scope/Task2.md`.
3. Review `src/data/identity.json`.
4. Inspect `src/pages/About.jsx`.
5. Inspect existing routing and navigation.
6. Review existing styles and reusable components.
7. Inspect `data/profile.txt` and available professional profile JSON documents.
8. Review the Task 1 repository audit.

Do not assume that information from different profile documents is consistent.

Identify conflicting roles, dates, and organizational descriptions before publishing them.

## 4. About Page

Refactor the About page into a concise professional introduction.

### Required content

- Short biography.
- Professional positioning.
- Primary areas of interest.
- Brief introduction to professional experience.
- Brief introduction to community involvement.
- Links to detailed sections where supported.

Suggested positioning:

"Software developer interested in building practical products, exploring security and intelligence problems, and experimenting with applied AI."

The content should communicate the intersection of:

- Software development.
- OSINT and cybersecurity.
- Applied AI.
- Open-source development.
- Technical community leadership.

Do not turn this page into a list of every technology or project.

### Content restrictions

- Do not publicly expose private aliases.
- Do not add unsupported claims of expertise.
- Do not describe learning or experimentation as professional mastery.
- Do not invent employment dates.

## 5. Professional Experience Architecture

Establish a reusable data source for professional experience.

Suggested location:

`src/data/experience.json`

The structure should support:

- Role title.
- Organization.
- Organization description.
- Employment or involvement type.
- Start date, when verified.
- End date, when verified.
- Current or historical status.
- Responsibilities.
- Achievements.
- Related projects.
- External references.
- Verification status.

### Initial known experience

#### Graphilla Technology Private Limited

Professional progression includes:

- Web Content Writer.
- Web Optimization Associate.
- Associate Project Manager.

The available information also mentions frontend development, SEO, and QA responsibilities.

Do not automatically assume these are separate official employment titles. Preserve distinctions between verified job titles and additional responsibilities.

Current role information should reflect the latest user-provided record unless conflicting evidence requires clarification.

#### NepTech Tribe

Professional and community progression includes:

- Executive Board Member.
- Social Media Manager.
- Technical Lead.

Represent these as distinct roles rather than merging them into one generic entry.

#### Code To Earn

Historical involvement:

- DevOps Resident.
- Platform Lab.

#### DEV Community Nepal

Historical involvement:

- Community Expert.
- Period: 2022–2024.

#### Krimson Squad

- Founder / Creator / Analyst, depending on the available evidence.
- Represent founder status separately from operational responsibilities where appropriate.

Do not invent start or end dates for these positions.

## 6. Organization Relationships

The data architecture should support relationships between people and organizations.

Suggested relationship model:

- Dev Gautam Kumar → HELD_ROLE_AT → Graphilla Technology
- Dev Gautam Kumar → HELD_ROLE_AT → NepTech Tribe
- Dev Gautam Kumar → PARTICIPATED_IN → Code To Earn
- Dev Gautam Kumar → PARTICIPATED_IN → DEV Community Nepal
- Dev Gautam Kumar → FOUNDED → Krimson Squad

These relationships should eventually connect to dedicated organization and project pages.

For this scope, establish the data relationships without implementing a complete knowledge graph.

Avoid creating a database or graph engine unnecessarily.

## 7. Experience Presentation

Introduce an experience section using the existing design system.

Presentation should prioritize:

1. Organization.
2. Role.
3. Current or historical status.
4. Responsibilities and contributions.
5. Verified dates, where available.

Career progression within the same organization should be visually understandable.

Avoid repetitive cards if a timeline or grouped organization layout communicates the information better.

The implementation must remain responsive.

## 8. Dedicated Page Architecture

Prepare the routing and content structure for future expansion.

Potential future pages:

- `/about`
- `/experience`
- `/community`
- `/education`
- `/organizations`

Important: The existing application uses HashRouter according to Task 1's audit.

Do not migrate the routing system in this scope.

Use the existing routing conventions and avoid introducing incompatible URLs.

If implementing dedicated routes is not justified by the current architecture, keep the experience content reusable and accessible through the existing About page.

Do not implement future pages simply to populate empty navigation links.

## 9. Internal Linking

Introduce meaningful connections wherever corresponding pages already exist.

Examples:

- Organization names should link to existing organization pages.
- Project references should link to existing project pages.
- Professional roles should link to relevant organization pages when available.
- Publications should link to existing publication pages when available.

Do not create broken links or placeholder destinations.

Record missing destinations for future scopes.

## 10. SEO and Semantic Structure

Improve the About and Experience content structure using:

- Semantic headings.
- Descriptive page titles.
- Appropriate meta descriptions.
- Meaningful internal links.
- Accessible navigation.
- Consistent canonical identity.

Do not introduce speculative structured data or claim unverified employment relationships through Schema.org.

A complete structured-data implementation belongs to a future SEO scope.

## 11. Out of Scope

Do not implement:

- Education and certification pages.
- Project portfolio redesign.
- Complete organization profiles.
- Full knowledge graph.
- Social media ingestion.
- Article publishing.
- Automated career-history generation.
- Sitemap and robots.txt.
- Search functionality.
- New analytics integrations.
- Routing migration.
- Unrelated lint cleanup.

Record relevant dependencies and observations for future tasks.

## 12. Expected Deliverables

1. Refined `src/pages/About.jsx`.
2. Reusable `src/data/experience.json`.
3. Reusable experience components where appropriate.
4. Updated styles if necessary.
5. Updated routing only if required by the existing architecture.
6. Updated documentation describing the experience data structure.

Reuse `src/data/identity.json` instead of introducing another identity source.

## 13. Acceptance Criteria

- [ ] Existing architecture inspected.
- [ ] About page remains concise.
- [ ] About page uses the centralized identity source.
- [ ] Professional experience has a reusable data structure.
- [ ] Graphilla Technology progression is represented accurately.
- [ ] NepTech Tribe progression is represented accurately.
- [ ] Historical roles are distinguished from current roles.
- [ ] Unverified dates are omitted.
- [ ] Organization relationships are represented explicitly.
- [ ] Existing design conventions are preserved.
- [ ] Internal links point only to existing valid destinations.
- [ ] Responsive presentation is maintained.
- [ ] No private aliases are exposed.
- [ ] No unsupported achievements or responsibilities are introduced.
- [ ] Existing functionality remains intact.
- [ ] Relevant lint checks pass for modified files.
- [ ] Production build succeeds.
- [ ] Git diff reviewed.
- [ ] Changes committed.

## 14. Git Instructions

Commit only the changes belonging to this scope.

Commit message:

`scope(Task2): establish professional experience architecture`

Do not modify unrelated uncommitted user files.

Do not start Task 3.

## 15. Completion Report

Report:

- Final task status.
- About page changes.
- Experience architecture.
- Organizations and roles represented.
- Files created.
- Files modified.
- Data verification decisions.
- Tests and build results.
- Known limitations.
- Git commit hash.
- Recommended next scope.

Only mark this task `COMPLETED` after all acceptance criteria are satisfied.

If blocked by conflicting information or missing implementation dependencies, document the issue and preserve the repository's recoverable state.