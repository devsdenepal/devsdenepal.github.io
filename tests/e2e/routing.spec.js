import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '../..');
const projectsData = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src/data/projects.json'), 'utf8')
);

function attachErrorListeners(page) {
  const errors = [];
  const ignoredThirdParty = [];
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text();
      const locUrl = msg.location()?.url || '';
      const isThirdPartyOffline =
        locUrl.includes('fonts.googleapis.com') ||
        locUrl.includes('fonts.gstatic.com') ||
        locUrl.includes('googletagmanager.com') ||
        text.includes('fonts.googleapis.com') ||
        text.includes('googletagmanager.com');
      if (isThirdPartyOffline) {
        ignoredThirdParty.push(`${text} (${locUrl})`);
        return;
      }
      errors.push(`console.error: ${text} (${locUrl})`);
    }
  });
  return errors;
}

test.describe('Routing and navigation', () => {
  test('every nav link lands on the correct section or page with visible content', async ({ page }) => {
    const errors = attachErrorListeners(page);
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(400);

    // Breakpoint md is 768px in index.css, so 768 shows desktop nav, 390 shows mobile hamburger
    const isHamburger = (page.viewportSize()?.width || 1440) < 768;

    const navTargets = [
      { name: 'Work', expectedPath: '/', sectionId: 'work' },
      { name: 'About', expectedPath: '/', sectionId: 'about' },
      { name: 'Contact', expectedPath: '/', sectionId: 'contact' },
      { name: 'Writing', expectedPath: '/writing', sectionId: 'writing' },
    ];

    for (const target of navTargets) {
      if (isHamburger) {
        const menuBtn = page.getByRole('button', { name: /open menu/i });
        await menuBtn.click();
        const link = page.locator('[role="dialog"], .fixed').getByRole('link', { name: target.name });
        await link.click();
      } else {
        const nav = page.locator('nav').first();
        await nav.getByRole('link', { name: target.name }).click();
      }

      if (target.expectedPath === '/writing') {
        await expect(page).toHaveURL(/\/writing$/);
        const section = page.locator(`#${target.sectionId}`);
        await expect(section).toBeVisible();
        const text = (await section.innerText()).trim();
        expect(text.length).toBeGreaterThan(20);
      } else {
        await expect(page).toHaveURL(/\/(#.*)?$/);
        await page.waitForTimeout(800);
        const section = page.locator(`#${target.sectionId}`);
        await expect(section).toBeVisible();
        await expect(section).toBeInViewport({ ratio: 0.05 });
      }
    }

    expect(errors).toEqual([]);
  });

  test('legacy URLs redirect to the correct sections or pages', async ({ page }) => {
    const errors = attachErrorListeners(page);
    const legacyRoutes = [
      { path: '/about', expectedUrl: /\/#about/, selector: '#about' },
      { path: '/work', expectedUrl: /\/#work/, selector: '#work' },
      { path: '/projects', expectedUrl: /\/#work/, selector: '#work' },
      { path: '/contact', expectedUrl: /\/#contact/, selector: '#contact' },
      { path: '/tech-stack', expectedUrl: /\/#skills/, selector: '#skills' },
      { path: '/organizations', expectedUrl: /\/#experience/, selector: '#experience' },
      { path: '/achievements-events', expectedUrl: /\/#experience/, selector: '#experience' },
      { path: '/publications', expectedUrl: /\/writing/, selector: '#writing' },
    ];

    for (const route of legacyRoutes) {
      await page.goto(route.path, { waitUntil: 'domcontentloaded' });
      await expect(page).toHaveURL(route.expectedUrl);
      const targetEl = page.locator(route.selector);
      await expect(targetEl).toBeVisible();
      const mainText = (await targetEl.innerText()).trim();
      expect(mainText.length).toBeGreaterThan(20);
    }

    expect(errors).toEqual([]);
  });

  test('navigating from scrolled home page to /work/:slug starts at top and browser back works', async ({ page }) => {
    const errors = attachErrorListeners(page);
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => window.scrollTo(0, 1500));
    await page.waitForTimeout(200);

    const slug = projectsData.projects[0].slug;
    const caseStudyLink = page.locator(`a[href="/work/${slug}"]`).first();
    await caseStudyLink.scrollIntoViewIfNeeded();
    await caseStudyLink.click();

    await expect(page).toHaveURL(new RegExp(`/work/${slug}$`));
    await page.waitForTimeout(300);
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeLessThan(10);

    const heading = page.locator('h1');
    await expect(heading).toBeVisible();

    await page.goBack({ waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(/\/(#.*)?$/);
    await page.waitForTimeout(300);
    await expect(page.locator('#home-heading')).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('every /work/:slug in projects.json renders and unknown slug shows friendly not-found with link home', async ({ page }) => {
    const errors = attachErrorListeners(page);

    for (const project of projectsData.projects) {
      await page.goto(`/work/${project.slug}`, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('h1')).toContainText(project.name);
      const bodyText = (await page.locator('main, section').first().innerText()).trim();
      expect(bodyText.length).toBeGreaterThan(50);
    }

    await page.goto('/work/does-not-exist-slug-123', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('h1')).toBeVisible({ timeout: 5000 });
    const notFoundText = await page.locator('body').innerText();
    expect(notFoundText).toMatch(/not found/i);
    const homeLink = page.locator('main a[href="/"], section a[href="/"]').first();
    await expect(homeLink).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('each route has its own document.title and meta description', async ({ page }) => {
    const routes = [
      '/',
      '/writing',
      `/work/${projectsData.projects[0].slug}`,
      '/work/non-existent-slug',
    ];

    const titles = new Set();
    const descriptions = new Set();

    for (const r of routes) {
      await page.goto(r, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('h1')).toBeVisible({ timeout: 5000 });
      await page.waitForTimeout(100);
      const title = await page.title();
      const desc = await page.locator('meta[name="description"]').getAttribute('content');
      expect(title.trim().length).toBeGreaterThan(5);
      expect((desc || '').trim().length).toBeGreaterThan(15);
      titles.add(title);
      descriptions.add(desc);
    }

    expect(titles.size).toBe(routes.length);
    expect(descriptions.size).toBe(routes.length);
  });

  test('Routes receive location and pathname key inside AnimatePresence', async () => {
    const appSource = fs.readFileSync(path.join(rootDir, 'src/App.jsx'), 'utf8');
    expect(appSource).toMatch(/<AnimatePresence[\s\S]*?<Routes\s+location=\{location\}\s+key=\{location\.pathname\}/);
  });

  test('sitemap.xml contains only canonical HTML/PDF routes and matches self-referencing canonical tags', async ({ page }) => {
    const sitemap = fs.readFileSync(path.join(rootDir, 'public/sitemap.xml'), 'utf8');
    const distSitemap = fs.readFileSync(path.join(rootDir, 'dist/sitemap.xml'), 'utf8');
    expect(sitemap).toBe(distSitemap);

    const locs = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1]);
    expect(locs).toContain('https://devsdenepal.xyz/');
    expect(locs).toContain('https://devsdenepal.xyz/writing');
    for (const p of projectsData.projects) {
      expect(locs).toContain(`https://devsdenepal.xyz/work/${p.slug}`);
    }
    // Redirecting legacy paths must not be in sitemap
    for (const legacy of ['/about', '/work', '/contact', '/projects', '/publications']) {
      expect(locs).not.toContain(`https://devsdenepal.xyz${legacy}`);
    }

    // Verify canonical links, og:url, robots, and JSON-LD for HTML routes in sitemap
    for (const loc of locs) {
      if (loc.endsWith('.pdf')) continue;
      const u = new URL(loc);
      await page.goto(u.pathname, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('h1')).toBeVisible({ timeout: 5000 });
      const canonicalHref = await page.locator('link[rel="canonical"]').getAttribute('href');
      const ogUrl = await page.locator('meta[property="og:url"]').getAttribute('content');
      const robots = await page.locator('meta[name="robots"]').getAttribute('content');
      const expected = u.pathname === '/' ? 'https://devsdenepal.xyz' : `https://devsdenepal.xyz${u.pathname}`;
      expect(canonicalHref).toBe(expected);
      expect(ogUrl).toBe(expected);
      expect(robots).toBe('index, follow');

      const ldJsonCount = await page.locator('script[type="application/ld+json"]').count();
      expect(ldJsonCount).toBeGreaterThanOrEqual(1);
    }

    // Verify unknown route sets noindex
    await page.goto('/work/non-existent-seo-check', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('h1')).toBeVisible({ timeout: 5000 });
    expect(await page.locator('meta[name="robots"]').getAttribute('content')).toBe('noindex, nofollow');
  });
});
