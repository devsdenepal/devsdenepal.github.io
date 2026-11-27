# Task 4 — Education & Credentials Architecture

**Status:** COMPLETED  
**Priority:** High  
**Scope:** 4  
**Commit:** `scope(Task4): establish education and credentials architecture`

## Objective

Establish structured education and certification records connected to the existing personal identity architecture.

## Requirements

### Education

Represent:

- Institution
- Qualification
- Program
- Academic stage
- Start and end dates when verified
- Current or completed status
- Location
- Description
- Source and verification status

Initial known information:

- Bhairahawa Multiple Campus — BSc. CSIT, first semester, according to the latest supplied profile.
- Bhairahawa Model Higher Secondary School — previous institution, with +2 period listed as 2024–2026 in research material.

Resolve differences between supplied sources without inventing dates or completion status.

### Credentials

Support:

- Credential name
- Issuing organization
- Issue date
- Expiry date, if applicable
- Verification URL
- Credential identifier, if public
- Verification status
- Related skills or topics

Initial records to evaluate:

- Top 5 Contributor — i-CES Hacktoberfest 2025.
- API Security Fundamentals — APIsec University.
- OSINT — Cybrary.
- Cloud Foundations — Great Learning.

Distinguish independently verified credentials from self-reported records.

### UI

Use the design system established in Task 3.

Provide appropriate education and credential layouts. Avoid presenting unverified certificates as independently authenticated.

### Data architecture

Create reusable data sources, preferably:

- `src/data/education.json`
- `src/data/credentials.json`

Reuse identity data and established components.

### Out of scope

- Full project pages.
- New knowledge graph engine.
- Automated credential scraping.
- Social ingestion.
- Routing migration.

### Acceptance criteria

- [ ] Education data structured.
- [ ] Credentials data structured.
- [ ] Conflicting information reviewed.
- [ ] Verification status represented.
- [ ] No invented completion dates.
- [ ] UI follows Task 3 design system.
- [ ] Responsive presentation.
- [ ] Existing routes preserved.
- [ ] Build and relevant lint checks pass.
- [ ] Changes committed.

### Commit

`scope(Task4): establish education and credentials architecture`

Do not start Task 5.

### Completion report

Report data sources, verification decisions, files, UI changes, tests, limitations and commit hash.