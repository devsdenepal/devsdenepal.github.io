# Task 6 — Organizations & Community Architecture

**Status:** COMPLETED  
**Priority:** High  
**Scope:** 6  
**Commit:** `scope(Task6): establish organizations and community architecture`

## Objective

Represent professional organizations, community leadership, mentorship, volunteering, workshops and event involvement as structured, interconnected content.

## Organizations

Initial organizations to evaluate:

- NepTech Tribe
- Graphilla Technology Private Limited
- Krimson Squad
- Code To Earn
- DEV Community Nepal
- American Corner Bhairahawa
- i-CES

Do not imply employment or ownership where only participation or collaboration is established.

## Data architecture

Create:

`src/data/organizations.json`

Each organization should support:

- Name
- Slug
- Description
- Organization type
- Website and verified social links
- Logo, if available
- Location
- Relationship with Dev
- Related roles
- Related events
- Related projects
- Verification status

## Community involvement

Represent:

- Technical workshops
- Mentorship
- Hackathons
- Open-source initiatives
- Community administration
- Technical education
- Event organization

Keep involvement distinct from formal employment.

## UI/UX

Use the Task 3 design system.

Provide meaningful organization profiles and a clear presentation of the user's involvement.

Where relevant, connect organizations to experience records and projects instead of duplicating role information.

## Out of scope

- Social media ingestion.
- Automated event collection.
- Full knowledge graph.
- External organization management systems.

## Acceptance criteria

- [ ] Organization data structured.
- [ ] Employment and volunteer relationships distinguished.
- [ ] Existing experience records reused.
- [ ] Related projects and events linked where available.
- [ ] Organization profiles presented consistently.
- [ ] No invented affiliations.
- [ ] Responsive layouts.
- [ ] Build and relevant lint checks pass.
- [ ] Changes committed.

## Commit

`scope(Task6): establish organizations and community architecture`

Do not start Task 7.

## Completion report

Report organizations, relationships, evidence, data architecture, UI changes, testing and commit hash.