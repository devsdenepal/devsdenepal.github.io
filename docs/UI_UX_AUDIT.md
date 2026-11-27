# UI/UX Audit — devsdenepal.github.io

**Task 3 — UI/UX Architecture & Website Restructuring**  
**Canonical domain:** https://devsdenepal.xyz  
**Primary identity:** Dev Gautam Kumar (`devsdenepal`) — Software Developer | OSINT | Applied AI

## 1. Existing Implementation Summary

| Layer | Technology | Notes |
|---|---|---|
| Build tool | Vite | `vite.config.js`, React plugin only |
| UI framework | React 19 (JSX) | No TypeScript |
| Routing | react-router-dom `HashRouter` | 4 routes: `/`, `/about`, `/projects`, `/tech-stack` |
| Styling | Bootstrap 5 (CDN) + `react-bootstrap` + custom SCSS | `App.scss` source, `App.css` compiled output |
| Icons | react-icons | FaGithub, FaLinkedin, FaArrowUp, RiMenuFill |
| Animation | AOS (Animate On Scroll) | `once: true`, duration 1000ms |
| Custom cursor | `cursor.jsx` | Fixed-position decorative cursor |

**Routes and pages:**

| Path | Component | Notes |
|---|---|---|
| `/` | `Home` | Hero, tech stack, projects sections |
| `/about` | `About` | Bio + work experience |
| `/projects` | `ProjectList` | Duplicates Home's projects section |
| `/tech-stack` | `TechStack` | Duplicates Home's tech stack section |

## 2. UI/UX Findings

### 2.1 Conflicting Style Systems

Two style sources compete:

- `src/styles/App.css` — compiled CSS with hardcoded values, duplicate rule blocks (e.g., `p`, `p[role=large]`, `h1` each declared twice), inline pixel values.
- `src/styles/App.scss` — SCSS source using variables (`color()`, `$font-*`) and mixins (`responsive-for`), but references undefined variables (`$font-title-xl`, `$font-title-lg`, `$font-title-md`, `$font-title-sm`, `$font-title-xs`, `$text-large`) that do not exist in `Abstract/_variables.scss` (which defines `$heading`, `$title`, `$subtitle`, `$text-*`, etc.).

**Impact:** Inconsistent rendering depending on which stylesheet takes precedence; maintenance burden; broken SCSS variable references.

### 2.2 Typography Inconsistency

- `h1`, `h2`, `h3` are defined identically in both `App.css` and `Base/_normalize.scss`, causing competing declarations.
- Font family declared multiple times: `*` selector in `App.css` (twice: Open Sans then Poppins), `App.scss` root, and component-level overrides.
- No unified typographic scale; heading sizes diverge between the two stylesheets.

### 2.3 Invalid ARIA Roles

- `section[role="individual"]` — `individual` is not a valid ARIA role; used on Home, About, ProjectList, TechStack sections.
- `p[role="large"]`, `p[role="medium"]`, `p[role="normal"]` — `role` attributes on `<p>` with non-standard values; used for styling hooks rather than accessibility.

**Impact:** Screen readers may announce meaningless or confusing role information.

### 2.4 Navigation Inconsistency

**Navbar** (`Navbar.jsx`) uses route links: `/`, `/about`, `/tech-stack`, `/projects`.
**Footer** (`Footer.jsx`) uses mixed destinations: `/`, `/#about`, `/#tech-stack`, `/#projects` (anchor links that only work on the homepage).

**Impact:** Footer anchor links break on non-homepage routes; navigation behavior is unpredictable across the site.

### 2.5 Homepage Composition

The homepage stacks three major sections (Hero, Tech Stack, Projects) with equal visual weight, functioning as a content dump rather than an entry point. There is no clear visual hierarchy, no featured work, no writing/research section, and no community contribution highlight.

### 2.6 Duplicate Page Content

`/projects` and `/tech-stack` are dedicated routes that render content already displayed on the homepage. This creates redundant destinations with no unique value.

### 2.7 Decorative Custom Cursor

A fixed-position custom cursor (`cursor.jsx`) tracks mouse movement, changes size on click/hover, and adds event listeners for mousemove, mousedown, mouseover, etc.

**Concerns:**
- Purely decorative; no functional value.
- Accessibility risk for users with motor or visual impairments.
- Interferes with native cursor expectations.
- Contradicts the design direction (avoid unnecessary decorative effects).

### 2.8 Accessibility Gaps

- No skip-to-content link for keyboard users.
- No visible `:focus-visible` styles on interactive elements (links, buttons).
- No `reduced-motion` media query handling (AOS animations and cursor transitions ignore user motion preferences).
- Image `alt` text: hero uses `alt="Hero"` (generic), project thumbnails use project names (acceptable).
- Color contrast not audited; gradient text (`-webkit-text-fill-color: transparent`) may reduce readability at small sizes.

### 2.9 Footer Inline Styles

`Footer.jsx` applies inline `style` objects for background, font family, font size, positioning, and colors instead of using CSS classes. This bypasses the design system and hurts maintainability.

### 2.10 Responsive Behavior

- Breakpoints are defined in SCSS mixins (`$xs: 480px`, `$sm: 576px`, `$md: 767.98px`, `$lg: 992px`, `$xl: 1200px`, `$xxl: 1440px`) but `App.css` uses hardcoded `992px` / `576px` media queries that diverge from the SCSS system.
- Mobile navigation uses an offcanvas; desktop uses a horizontal list. Reasonable, but transition points are inconsistent between stylesheets.
- `min-height: 80vh` on `section[role="individual"]` may cause excessive whitespace on small screens.

### 2.11 Component Duplication

- `TitleBox` is used with inconsistent prop names (`title`, `heading`, `description` — component accepts all three but callers vary).
- Project cards and tech stack items use inline styles for dimensions (`height: '15rem'`, `width: 80`) instead of CSS classes.

## 3. Recommended Design Direction

Per AGENT.md §9 and Task 3 §5–§7:

- Modern editorial aesthetic; strong typographic hierarchy; clean layouts; intentional whitespace; restrained accent colors; high readability.
- Avoid: generic AI-generated templates, excessive gradients, glassmorphism, decorative blobs, floating elements, rounded card grids, unnecessary animations, oversized empty heroes, excessive badges/chips.
- Prioritize typography, layout, and content hierarchy over decorative effects.

## 4. Recommended Restructuring Approach

1. **Consolidate styles** into `App.scss` as the single source of truth; define complete design tokens (color, typography, spacing, breakpoints, borders, shadows) in `Abstract/_variables.scss`; fix undefined variable references.
2. **Remove or deprecate `App.css`** as the compiled output is not hand-maintained; Vite processes `App.scss` via the existing import chain.
3. **Establish a design system**: color palette, typographic scale, spacing scale, container width, grid, border radius, focus states, interaction states.
4. **Create reusable layout components**: page wrapper, section pattern, container, typography components.
5. **Fix navigation**: consistent route-based links in both Navbar and Footer; no anchor links to sections on non-homepage routes; no empty destinations.
6. **Restructure homepage**: clear entry-point hierarchy (identity → introduction → selected work → current involvement → navigation into archive).
7. **Refine About/experience**: preserve Task 2 work; improve visual hierarchy and spacing.
8. **Accessibility**: skip link, `:focus-visible` styles, `prefers-reduced-motion`, valid ARIA roles, semantic sectioning.
9. **Remove decorative custom cursor** (or gate behind reduced-motion preference).
10. **Preserve existing data sources** (`identity.json`, `experience.json`, `data.json`) and existing routing architecture (HashRouter).

## 5. Out of Scope for Task 3

- New education, project, publication, organization, or research content systems (per Task 3 §11).
- Social media ingestion, search, database migrations, knowledge graph.
- Routing migration away from HashRouter.
- New dependencies.

## 6. Acceptance Criteria Mapping

| Criterion | Status |
|---|---|
| Entire existing UI audited | Documented above |
| Design inconsistencies documented | Documented above (§2) |
| Information architecture established | Navigation plan (§4) |
| Navigation hierarchy improved | To implement |
| Design tokens established | To implement |
| Homepage redesigned/restructured | To implement |
| About and experience presentation refined | To implement |
| Different content types have appropriate layouts | To implement |
| Mobile and desktop layouts work | To implement + build test |
| Keyboard accessibility reviewed | To implement |
| Existing data sources preserved | `identity.json`, `experience.json`, `data.json` untouched |
| Existing functionality preserved | Existing routes/components retained |
| No broken links introduced | Route links only to existing destinations |
| Production build succeeds | To verify |
| Relevant lint checks pass | To verify |
| Git diff reviewed | To verify |
| Changes committed | To do |
