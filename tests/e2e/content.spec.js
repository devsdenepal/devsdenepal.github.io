import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '../..');
const projectsData = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src/data/projects.json'), 'utf8')
);

function walkFiles(dir, exts) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walkFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

test.describe('Content integrity', () => {
  test('no placeholder text or em dashes in rendered pages', async ({ page }) => {
    const routes = [
      '/',
      '/writing',
      ...projectsData.projects.map((p) => `/work/${p.slug}`),
    ];

    for (const route of routes) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(300);
      const text = await page.locator('body').innerText();
      expect(text, `Placeholder text found on ${route}`).not.toMatch(/TODO|image pending|lorem ipsum|\[.*date.*\]/i);
      expect(text, `Em dash (U+2014) found on ${route}`).not.toContain('\u2014');
    }
  });

  test('no em dashes in src/, index.html, README.md', async () => {
    const files = [
      ...walkFiles(path.join(rootDir, 'src'), ['.js', '.jsx', '.css', '.json']),
      path.join(rootDir, 'index.html'),
      path.join(rootDir, 'README.md'),
    ];
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content, `Em dash found in ${path.relative(rootDir, file)}`).not.toContain('\u2014');
    }
  });

  test('no AI slop fonts configured in index.html or styles', async () => {
    const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
    const css = fs.readFileSync(path.join(rootDir, 'src/styles/index.css'), 'utf8');
    for (const banned of ['Inter', 'Geist', 'Space Grotesk', 'Instrument Serif', 'Fraunces']) {
      expect(html).not.toContain(banned);
      expect(css).not.toContain(banned);
    }
  });

  test('experience appears once on home page and about has intro, location, current roles, resume button only', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(300);

    // Experience section appears once
    const expSections = await page.locator('#experience').count();
    expect(expSections).toBe(1);

    // About section should not duplicate full experience history (e.g., historical roles like "DevOps Intern" or "Content Creator")
    const aboutText = await page.locator('#about').innerText();
    expect(aboutText).not.toContain('DevOps Intern');
    expect(aboutText).not.toContain('Content Creator');
    // About must contain location ("Lumbini, Nepal" or "Nepal"), intro, current roles summary, resume button
    expect(aboutText).toMatch(/Lumbini|Nepal/i);
    expect(aboutText).toMatch(/Currently/i);
    await expect(page.locator('#about a[href="/resume.pdf"]')).toBeVisible();
  });

  test('all images load cleanly and projects without images have no empty image box', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(800);

    // Trigger lazy images by scrolling through page
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(500);

    const brokenImages = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('img'))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src'));
    });
    expect(brokenImages, `Broken images on /: ${JSON.stringify(brokenImages)}`).toEqual([]);

    // Check case study pages too
    for (const project of projectsData.projects) {
      await page.goto(`/work/${project.slug}`, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(400);
      const brokenOnCaseStudy = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('img'))
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute('src'));
      });
      expect(brokenOnCaseStudy).toEqual([]);

      if (!project.image) {
        const imgCount = await page.locator('main img, section img').count();
        expect(imgCount).toBe(0);
      }
    }
  });

  test('contact section has mailto link and accessible GitHub and LinkedIn links', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const contact = page.locator('#contact');
    await expect(contact.locator('a[href^="mailto:"]')).toBeVisible();
    await expect(contact.getByRole('link', { name: /github/i })).toBeVisible();
    await expect(contact.getByRole('link', { name: /linkedin/i })).toBeVisible();
  });

  test('hero stats and experience entries are immediately visible (not 0 or opacity:0) before scroll for crawlers', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(300);

    const stats = await page.locator('#home [data-stat]').allInnerTexts();
    expect(stats[0]).toBe('150+');
    for (const s of stats) {
      expect(s.trim()).not.toBe('0');
    }

    const hiddenOrgs = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('#experience .org-group')).filter(
        (el) => parseFloat(getComputedStyle(el).opacity) < 0.9
      ).length;
    });
    expect(hiddenOrgs).toBe(0);
  });
});
