# Task 5 — Projects & Open-Source Architecture

**Status:** COMPLETED  
**Priority:** Critical  
**Scope:** 5  
**Commit:** `scope(Task5): establish project portfolio architecture`

## Objective

Transform the existing project information into a curated, structured and interconnected project portfolio.

Projects should demonstrate practical engineering work, technical interests and product development.

## 1. Project Data

Create:

`src/data/projects.json`

Support:

- Project name
- Slug
- Short description
- Detailed description
- Category
- Project status
- Start and update dates when verified
- Role and contribution
- Technologies
- Features
- Repository URL
- Live demo URL
- Screenshots
- Documentation
- Related publications
- Related organizations
- Verification status

## 2. Initial Project Candidates

Evaluate the supplied profile information for:

- Oovi
- psoovi
- Project Arjuna
- GDNS
- AttackGen
- FocusGuard
- CodeIntel
- Local Intel
- Shadow Cipher
- CourseKrimson
- Cloud-Veil
- WebSecProbe
- PureRoute
- Explore-Unexplored-Nepal
- GIT-ANONS
- Aptitude-Learns
- JellyFish

Do not assume all projects are completed or publicly released.

Inspect available repositories and existing project data before publishing.

Keep historical and experimental projects distinguishable from active products.

## 3. Project Curation

Categorize projects appropriately:

- Software Engineering
- AI & Machine Learning
- Cybersecurity
- OSINT
- Developer Tools
- Open Source
- Web Applications
- Experimental Projects

Feature a small selection of strong projects on the homepage.

Do not present every repository with equal importance.

## 4. Project Detail Presentation

Where justified by the existing routing architecture, support individual project pages.

A project page should communicate:

1. Problem.
2. Motivation.
3. Solution.
4. Architecture.
5. Technologies.
6. Key features.
7. Contribution.
8. Current status.
9. Repository or demo.

Use screenshots and diagrams when available.

Do not fabricate metrics, usage figures or adoption claims.

## 5. Relationship Architecture

Connect projects to:

- Technologies.
- Repositories.
- Publications.
- Organizations.
- Contributors.
- Related research.

Reuse the relationship conventions established in previous scopes.

## 6. Security Context

For dual-use security projects, include clear authorized-lab and educational context where appropriate.

Avoid publishing sensitive operational details, credentials or harmful deployment instructions.

## 7. UI/UX

Use Task 3 design tokens and components.

Avoid generic card grids. Choose project layouts that emphasize meaningful descriptions, screenshots and engineering decisions.

## 8. Out of Scope

- Complete knowledge graph implementation.
- Social media ingestion.
- Automated GitHub synchronization.
- Full-text search.
- Database migration.
- Unverified project reconstruction.

## 9. Acceptance Criteria

- [ ] Project data is structured and reusable.
- [ ] Existing repository evidence reviewed.
- [ ] Project status is accurate.
- [ ] Featured projects are curated.
- [ ] Technologies and related entities are connected.
- [ ] Project details are accessible.
- [ ] No fabricated achievements or metrics.
- [ ] Dual-use projects have appropriate context.
- [ ] UI follows the design system.
- [ ] Responsive layouts work.
- [ ] Build and relevant lint checks pass.
- [ ] Changes committed.

## Commit

`scope(Task5): establish project portfolio architecture`

Do not start Task 6.

## Completion report

Include project inventory, curation decisions, data model, routes, UI changes, testing, limitations and commit hash.