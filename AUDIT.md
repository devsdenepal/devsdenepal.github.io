# Portfolio Baseline Audit (`AUDIT.md`)

**Date:** 2026-11-28  
**Commands executed:** `npm run lint`, `npm run build`, `npx playwright test --config=tests/e2e/playwright.config.js`

## 1. Build, Lint, and Baseline Test Summary

- `npm run lint`: exited 0 (no errors). Note: `eslint.config.js` did not catch the unimported `<Navigate>` JSX reference in `src/App.jsx`.
- `npm run build`: exited 0, produced:
  - `dist/index.html`: 2.38 kB (gzip 0.92 kB)
  - `dist/assets/index-*.css`: 27.88 kB (gzip 5.83 kB)
  - `dist/assets/WorkCaseStudy-*.js`: 6.34 kB (gzip 2.09 kB)
  - `dist/assets/index-*.js`: 574.50 kB (gzip 192.74 kB, under 250 KB gzip threshold; Vite warns chunk > 500 kB raw)
- Baseline Playwright run (`tests/e2e/test-results.json`): **32 passed, 87 failed, 13 skipped** across `desktop` (1440x900), `tablet` (768x1024), `mobile` (iPhone 13), and `desktop-reduced-motion`.
- Baseline screenshots (`tests/e2e/__screenshots__/baseline/`): **All 16 screenshots show a completely blank dark screen (`#root` empty)** because the app crashes on boot.

## 2. Critical & High-Severity Failures

1. **Fatal boot crash (`src/App.jsx:48`)**: `<Navigate to="/writing" replace />` is used without importing `Navigate` from `react-router-dom`. This throws `ReferenceError: Navigate is not defined` on initial mount, leaving every route blank.
2. **Render-blocking Google Fonts (`index.html:26-29`)**: `<link rel="stylesheet" href="https://fonts.googleapis.com/...">` blocks HTML parsing / `DOMContentLoaded` for >10s when the network is offline or slow, failing the 1.5s hero visibility requirement.
3. **Broken CSS custom properties (`src/styles/index.css`)**: `@theme` defines `--color-bg`, `--color-text`, `--color-accent`, `--color-accent-2`, etc., while `@layer base` and `Cursor.jsx` reference undefined `var(--bg)`, `var(--text)`, `var(--accent)`, `var(--accent-2)`. This breaks body background/foreground, link colors, `:focus-visible` outlines (invisible focus rings), and `::selection`.
4. **Light section `#focus` contrast failures (`src/sections/FocusSection.jsx`)**: Uses `backgroundColor: 'var(--color-text)'` (light) while `<h2>` inherits light `--color-text-heading` (~1:1 contrast), `.section-label` uses lime accent on near-white (< 2:1 contrast), and cards use dark `bg-surface-2` with dark `color: var(--color-bg)` inherited from the section (~1.2:1 contrast).
5. **SkipLink & `<main>` missing (`src/App.jsx`, `src/components/SkipLink.jsx`)**: `SkipLink` is never mounted and `#main-content` landmark does not exist; `SkipLink` also uses `text-primary-dark` on `bg-primary` (low contrast).
6. **Routing & navigation defects (`src/App.jsx`, `src/components/Navbar.jsx`, `src/pages/WorkCaseStudy.jsx`)**:
   - `Navbar.jsx` `handleNavClick` prevents default on `/writing` and tries to `scrollTo('/writing')` instead of navigating to `/writing`; cross-route anchor clicks construct `#/#work` instead of `#work`.
   - `App.jsx` has duplicate `/contact` routes (second is unreachable `<RedirectToHash to="#contact" />`); legacy `RedirectToHash` triggers full-page `window.location.href` reloads instead of SPA navigation + section scroll.
   - Scroll-to-top effect in `App.jsx` has `[]` dependencies and never fires on route change.
   - `useDocumentMeta` only sets `document.title`, leaving `<meta name="description">` identical across all routes; additionally, `WritingSection` calls `useDocumentMeta('Writing - Dev Gautam Kumar')` even when rendered inside `HomePage`, overwriting the homepage title.
   - `/writing` only displays `otherArticles.slice(0, 5)` instead of the full article list.
   - `WorkCaseStudy.jsx` not-found view has no heading, layout wrapper, or link back home; TOC uses invalid `lg:ml-1/6` and `NavLink` to `#cs-*` instead of smooth section links.
7. **Hero & alignment defects (`src/sections/HomeSection.jsx`)**:
   - `HomeSection` puts `px-6` on `<section>` and `max-w-6xl mx-auto` inside, shifting hero content 24px inward compared to `Navbar`'s `max-w-6xl mx-auto px-6` container.
   - Hero `SplitText` and `ScrollTrigger` run without `useGSAP` scope; cleanup calls `ScrollTrigger.getAll().forEach(t => t.kill())`, wiping other sections' triggers. Hero image uses `loading="lazy"`.
8. **Work section layout & pinning defects (`src/sections/WorkSection.jsx`)**:
   - `.work-card` has `min-w-[480px]`, overflowing 390px mobile viewports.
   - `featuredRef` applies `height: calc(100vh - 112px)` on all viewports, creating clipping/empty space when stacked; desktop pin tweens `container` (the trigger itself) instead of `trackRef`, cards are not vertically centered, and cleanup kills all global ScrollTriggers.
   - Filter buttons lack `type="button"` and `aria-pressed`.
9. **Content & anti-slop violations**:
   - `src/sections/AboutSection.jsx` omits `identity.location` (`Lumbini, Nepal`), uses filler word `"clearly"`, and repeats the hero sentence verbatim.
   - `src/sections/WorkSection.jsx` uses `"Explore project"` (`~/.content.rule` section 8).
   - `src/pages/Contact.jsx` contains a `TODO` comment and redundant `/contact` page.
   - `src/components/fx/GradientBackground.jsx` renders blurred radial mesh circles (`blur(100px)`), violating anti-slop visual rules.
   - Redundant `.section-label` eyebrows above headings (`~/.rule` / `~/.rule.code`).
   - `Marquee.jsx` duplicates `innerHTML` imperatively (breaks under React StrictMode) and `@keyframes marquee` is missing from `index.css`.
10. **Motion, pointer, and accessibility gaps**:
    - `Cursor.jsx` and `Magnetic.jsx` do not gate exclusively on `(pointer: fine)` (Magnetic runs on touch; Cursor checks `!pointer: coarse` and leaks `requestAnimationFrame`).
    - `smoothScroll.js` does not unregister its `gsap.ticker` callback on destroy and uses `behavior: 'smooth'` under reduced motion.
    - Mobile menu in `Navbar.jsx` lacks `role="dialog"`, `aria-modal="true"`, focus trap, and `Escape` close + focus restoration.
    - `WorkSection`, `HomeSection`, `ExperienceSection`, and `ScrollProgress` do not use `useGSAP({ scope })` cleanup.
    - Lighthouse could not run in the offline sandbox (`lighthouse` CLI not installed; no outbound npm access in sandbox).
