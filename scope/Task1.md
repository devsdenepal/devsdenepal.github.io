# Task 1 — Repository Audit & Personal Identity Foundation

**Status:** COMPLETED  
**Priority:** Critical  
**Scope:** 1  
**Commit:** `scope(Task1): establish personal identity foundation`

## Objective

Inspect the existing website and establish a consistent personal identity foundation for Dev Gautam Kumar.

This task is the starting point for all subsequent website development.

The goal is not to build the entire portfolio. Establish the canonical identity, understand the existing implementation, and make the homepage accurately communicate who the website represents.

## 1. Repository Audit

Before implementing anything, inspect:

- Existing project structure.
- Framework and dependencies.
- Routing architecture.
- Homepage implementation.
- Existing pages and components.
- Styling system.
- Existing content sources.
- SEO metadata.
- Existing structured data.
- Current Git status and recent commits.

Do not replace the existing architecture simply because another stack or approach seems preferable.

Record the findings in:

`docs/REPOSITORY_AUDIT.md`

Include:

- Current stack.
- Project structure.
- Existing functionality.
- Existing SEO implementation.
- Existing content architecture.
- Technical limitations.
- Recommended implementation direction.

## 2. Canonical Identity

Establish the following identity as the website's source of truth.

**Full name:** Dev Gautam Kumar

**Public username:** devsdenepal

**Canonical domain:** https://devsdenepal.xyz

**Public positioning:** Software Developer | OSINT | Applied AI

**Location:** Lumbini, Nepal

### Identity Restrictions

- Do not publish Nikhil Anand as an alias.
- Do not expose private identity associations.
- Do not use generic LinkedIn or Facebook homepage URLs as profile links.
- Only include verified external profile URLs.
- Do not invent contact information.

## 3. Homepage Identity

Review the existing homepage and improve its identity presentation.

The homepage should clearly communicate:

- Who Dev Gautam Kumar is.
- What kind of work he does.
- His main technical interests.
- His professional and community involvement.
- Where visitors can explore his work.

Suggested introduction:

"Software developer building practical products, exploring security and intelligence problems, and experimenting with applied AI."

The introduction may be refined to fit the existing design.

Do not turn the homepage into a long biography.

Keep the presentation concise and provide navigation to future sections.

## 4. Initial Profile Data

Create or consolidate a reusable identity data source compatible with the existing stack.

It should support:

- Full name.
- Public username.
- Short biography.
- Professional headline.
- Public location.
- Canonical website URL.
- Verified profile links.
- Profile image, if already available and authorized.

Avoid duplicating the same identity information across multiple components.

Do not introduce a database solely for this task if the existing architecture supports structured local content.

## 5. Basic SEO Foundation

Establish accurate homepage metadata.

Requirements:

- Page title.
- Meta description.
- Canonical URL.
- Open Graph title.
- Open Graph description.
- Open Graph URL.
- Appropriate social preview image, if available.

Use the canonical domain consistently.

Do not implement the complete SEO architecture in this task. Sitemap, robots.txt, advanced structured data, search integrations and content-level SEO belong to future scopes.

## 6. Out of Scope

Do not implement:

- Complete project portfolio.
- Professional experience timeline.
- Education pages.
- Organization pages.
- Knowledge graph.
- Database migrations.
- Social media ingestion.
- Article publishing system.
- Research archive.
- Event archive.
- Subdomains.
- Search functionality.
- Automated content generation.
- New analytics integrations.

Record useful observations for future scopes without implementing them.

## 7. Expected Deliverables

1. `docs/REPOSITORY_AUDIT.md`
2. Consolidated identity data source.
3. Improved homepage identity presentation.
4. Accurate homepage metadata.
5. Updated relevant documentation if required.

Preserve existing working pages and functionality.

## 8. Acceptance Criteria

The task is complete only when:

- [ ] Existing architecture has been inspected.
- [ ] Repository audit has been documented.
- [ ] Dev Gautam Kumar is the primary public identity.
- [ ] Nikhil Anand is not exposed publicly.
- [ ] Canonical domain is consistent.
- [ ] Homepage clearly communicates professional positioning.
- [ ] Identity information is reusable rather than duplicated.
- [ ] Homepage metadata is accurate.
- [ ] No fabricated profile links or personal details have been introduced.
- [ ] Existing functionality remains intact.
- [ ] Relevant tests pass.
- [ ] Production build succeeds, where supported.
- [ ] Git diff has been reviewed.
- [ ] Changes have been committed.

## 9. Git Instructions

Before committing:

1. Inspect all modified files.
2. Ensure unrelated user changes are excluded.
3. Run available tests.
4. Run the production build.
5. Review the final diff.

Commit message:

`scope(Task1): establish personal identity foundation`

Do not begin Task 2 in this execution.

## 10. Completion Report

Provide:

- Repository audit summary.
- Existing architecture discovered.
- Files created.
- Files modified.
- Homepage improvements.
- SEO changes.
- Tests and build results.
- Remaining limitations.
- Git commit hash.
- Suggested next scope.

Update this task's status to `COMPLETED` only after all acceptance criteria are satisfied.

If blocked, document the exact reason and leave the task as `BLOCKED` or `IN_PROGRESS`.