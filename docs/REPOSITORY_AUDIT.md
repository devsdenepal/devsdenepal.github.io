# Repository Audit — devsdenepal.github.io

**Audited for:** Task 1 — Repository Audit & Personal Identity Foundation  
**Canonical domain:** https://devsdenepal.xyz  
**Primary identity:** Dev Gautam Kumar (`devsdenepal`) — Software Developer | OSINT | Applied AI

## 1. Current Stack

| Layer | Technology | Version / Source |
|---|---|---|
| Build tool | Vite | `^7.0.0` (`vite.config.js`) |
| UI framework | React | `^19.1.0` (JSX, not TypeScript) |
| Routing | react-router-dom | `^7.6.3` — `HashRouter`, 4 routes |
| Styling | Bootstrap | `^5.3.7` (CDN in `index.html`) + `react-bootstrap` + custom SCSS (`src/styles/App.scss`) |
| Component kits | mdb-react-ui-kit, react-slick, slick-carousel | Installed, usage limited |
| Icons | react-icons | `^5.5.0` |
| Animation | AOS (Animate On Scroll) | `^2.3.4` |
| Linting | ESLint | `^9.29.0` (recommended + React hooks + refresh) |
| TypeScript | Not used | — |
| Tests | None configured | No test script in `package.json` |

`package.json` name is `callmedev`. Scripts: `dev`, `build`, `lint`, `preview`.

## 2. Project Structure

```
├── index.html                # App entry, HTML metadata, gtag, Bootstrap CDN
├── vite.config.js            # Vite config (React plugin only)
├── package.json / package-lock.json
├── eslint.config.js
├── .gitignore
├── AGENT.md                  # Project governance (this audit's parent)
├── scope/                    # Task scopes (source of truth for work)
│   └── Task1.md
├── data/
│   └── data.json             # Source content: techStack, projects, workexperience
├── public/
│   ├── assets/               # logo.png, img.png, pr1-3.png, tech SVG icons
│   └── googlea914d3b65b5b3ee5.html   # Google site verification
└── src/
    ├── main.jsx              # React root (StrictMode)
    ├── App.jsx               # HashRouter + NavBar + Cursor + Routes + Footer
    ├── pages/                # Home, About, ProjectList, TechStack
    ├── components/           # Navbar, Footer, Cursor, TitleBox, TechStack, ProjectList, Workxperience
    └── styles/               # App.css (compiled) + App.scss (source: Abstract/Base/Components/Pages)
```

## 3. Routing Architecture

`HashRouter` with four client-side routes:

| Path | Page | Notes |
|---|---|---|
| `/` | `Home` | Hero, tech stack, projects |
| `/about` | `About` | Bio + work experience |
| `/projects` | `ProjectList` | Projects listing (duplicate of Home section) |
| `/tech-stack` | `TechStack` | Tech stack listing (duplicate of Home section) |

The `/projects` and `/tech-stack` pages duplicate content already rendered on the homepage — a candidate for consolidation in a future scope.

## 4. Existing Functionality

- Responsive navbar with mobile offcanvas menu (Home, About, Tech Stack, Projects; Contact commented out).
- Custom animated cursor component.
- AOS reveal animations on sections/components.
- Footer with site brand (`{403}` / `devsdenepal`), contact (masked phone + email), GitHub and LinkedIn links, scroll-to-top button.
- Google Analytics (gtag `G-T7FF1VVNJY`) and Google Search Console verification file.
- Projects and tech stack driven from `data/data.json`.

## 5. Existing SEO Implementation

- Page title: `"403 - Dev Gautam Kumar"` (inaccurate — should not read as an error status).
- Meta charset, viewport.
- Favicon: `/assets/logo.png`.
- Bootstrap CSS and Poppins font loaded from CDNs.
- `googlea914d3b65b5b3ee5.html` for Google Search Console verification.

**Missing:**
- Meta description, canonical URL.
- Open Graph (`og:title`, `og:description`, `og:url`, `og:type`, `og:image`).
- Twitter card tags.
- `robots.txt`, `sitemap.xml` (deferred to future SEO scope per AGENT.md §10).

## 6. Existing Content Architecture

Content lives in `data/data.json`:

- `techStack[]`: bootstrap, javascript, css, html, react, git, github, vscode, vite (name + image).
- `projects[]`: CourseKrimson, GitHub Profile Analyzer, Medium Reads Logger Extension (name, description, thumb).
- `workexperience[]`: 4 roles (Graphilla Technology, NepTech Tribe, Code to Earn, Technology Media) with position/company/duration/responsibilities.

No dedicated identity data source exists — name, headline, bio, and location are duplicated across `Home.jsx`, `About.jsx`, and `Footer.jsx`.

## 7. Technical Limitations

- No TypeScript; plain JSX.
- No test suite; no test script.
- Hash-based routing (`HashRouter`) rather than history/BrowserRouter — less SEO-friendly for direct URL sharing.
- Identity and SEO metadata are not centralized.
- Bootstrap CSS loaded via CDN (single point of external dependency, no SRI concerns beyond the existing tag).
- No `robots.txt` / `sitemap.xml`.

## 8. Identity Observations (for Task 1)

- Public identity already in use on the site: `devsdenepal` (footer brand), `Dev Gautam Kumar` (home/hero/about).
- The alias **Nikhil Anand** does not appear in the codebase — consistent with the identity restriction.
- Existing external profile links already present (footer): `github.com/devsdenepal`, `linkedin.com/in/devsdenepal`. These are specific profile URLs, not generic homepages — acceptable to retain.
- Footer contains a partially masked phone number (`+977 98093892xx`) and an email (`gautamn7822@gmail.com`) — pre-existing; not invented by this task. Retain as-is; no new contact info added.

## 9. Recommended Implementation Direction

1. Create `docs/REPOSITORY_AUDIT.md` (this document).
2. Create a single reusable identity data source (`src/data/identity.json`): full name, username, headline, bio, location, canonical URL, verified profile links.
3. Use `identity.json` in the homepage to present canonical identity; avoid duplicating identity strings in components.
4. Fix `index.html` metadata: accurate title, meta description, canonical URL, Open Graph tags.
5. Preserve all existing pages, routes, components, and functionality.
6. Defer projects/experience/education/knowledge-graph/robots/sitemap to future scopes.
