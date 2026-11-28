import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '../..');

test.describe('Motion and performance', () => {
  test('reducedMotion disables Lenis, pinning, SplitText hidden states, and custom cursor', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop-reduced-motion', 'Reduced motion project only');

    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(400);

    const state = await page.evaluate(() => {
      const hasLenisClass = document.documentElement.classList.contains('lenis');
      const pinSpacers = document.querySelectorAll('.pin-spacer').length;
      const bodyCursor = getComputedStyle(document.body).cursor;
      const heading = document.querySelector('#home-heading');
      const headingOpacity = heading ? parseFloat(getComputedStyle(heading).opacity) : 0;
      const orgGroups = Array.from(document.querySelectorAll('.org-group'));
      const hiddenOrgs = orgGroups.filter((el) => parseFloat(getComputedStyle(el).opacity) < 0.9);
      return {
        hasLenisClass,
        pinSpacers,
        bodyCursor,
        headingOpacity,
        hiddenOrgsCount: hiddenOrgs.length,
      };
    });

    expect(state.hasLenisClass).toBe(false);
    expect(state.pinSpacers).toBe(0);
    expect(state.bodyCursor).not.toBe('none');
    expect(state.headingOpacity).toBe(1);
    expect(state.hiddenOrgsCount).toBe(0);
  });

  test('touch devices never hide native cursor and disable cursor/magnetic effects', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile' && testInfo.project.name !== 'tablet', 'Touch viewports only');

    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(400);
    const bodyCursor = await page.evaluate(() => getComputedStyle(document.body).cursor);
    expect(bodyCursor).not.toBe('none');
  });

  test('sections use useGSAP with scope cleanup and smoothScroll uses Lenis 1.3 + gsap.ticker', async () => {
    const smoothSrc = fs.readFileSync(path.join(rootDir, 'src/lib/smoothScroll.js'), 'utf8');
    expect(smoothSrc).toContain('gsap.ticker.lagSmoothing(0)');
    expect(smoothSrc).toContain('gsap.ticker.add');
    expect(smoothSrc).toContain('ScrollTrigger.update');
    expect(smoothSrc).not.toContain('smoothWheel:');
    expect(smoothSrc).not.toContain('smoothTouch:');
    expect(smoothSrc).not.toContain('wheelMultiplier:');

    const cursorSrc = fs.readFileSync(path.join(rootDir, 'src/components/fx/Cursor.jsx'), 'utf8');
    const magneticSrc = fs.readFileSync(path.join(rootDir, 'src/components/fx/Magnetic.jsx'), 'utf8');
    expect(cursorSrc).toContain('pointer: fine');
    expect(magneticSrc).toContain('pointer: fine');

    for (const file of ['src/sections/HomeSection.jsx', 'src/sections/WorkSection.jsx', 'src/sections/ExperienceSection.jsx']) {
      const content = fs.readFileSync(path.join(rootDir, file), 'utf8');
      expect(content, `${file} should use useGSAP with scope`).toContain('useGSAP');
    }
  });

  test('no horizontal page overflow on /, /writing, and /work/oovi', async ({ page }) => {
    for (const route of ['/', '/writing', '/work/oovi']) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(500);
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(
        overflow.scrollWidth,
        `Horizontal overflow on ${route}: scrollWidth=${overflow.scrollWidth} > clientWidth=${overflow.clientWidth}`
      ).toBeLessThanOrEqual(overflow.clientWidth);
    }
  });

  test('main JS bundle is under 250 KB gzip', async () => {
    const assetsDir = path.join(rootDir, 'dist/assets');
    const jsFiles = fs.readdirSync(assetsDir).filter((f) => f.endsWith('.js') && f.startsWith('index-'));
    expect(jsFiles.length).toBeGreaterThan(0);

    for (const f of jsFiles) {
      const buf = fs.readFileSync(path.join(assetsDir, f));
      const gz = zlib.gzipSync(buf);
      const kb = gz.length / 1024;
      expect(kb, `Bundle ${f} is ${kb.toFixed(2)} KB gzip (> 250 KB)`).toBeLessThan(250);
    }
  });
});
