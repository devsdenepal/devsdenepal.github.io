import { test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const phase = process.env.SCREENSHOT_PHASE || 'baseline';
const outDir = path.join(__dirname, '__screenshots__', phase);

test.describe('Section screenshots', () => {
  test('capture all sections on home, writing, and case study', async ({ page }, testInfo) => {
    test.setTimeout(30000);
    fs.mkdirSync(outDir, { recursive: true });
    const proj = testInfo.project.name;

    await page.route(/fonts\.(googleapis|gstatic)\.com|googletagmanager\.com/, (route) => route.abort());

    console.log(`[${proj}] goto /`);
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1600);

    // Always capture initial viewport even if app crashed/blank
    await page.screenshot({
      path: path.join(outDir, `${proj}-initial-home.png`),
      fullPage: false,
      animations: 'disabled',
      timeout: 15000,
    });

    const sections = ['home', 'about', 'skills', 'focus', 'work', 'experience', 'writing', 'contact'];
    for (const id of sections) {
      const el = page.locator(`#${id}`);
      if (await el.count()) {
        await page.evaluate((secId) => document.getElementById(secId)?.scrollIntoView({ behavior: 'instant' }), id);
        await page.waitForTimeout(200);
        await page.screenshot({
          path: path.join(outDir, `${proj}-section-${id}.png`),
          fullPage: false,
          animations: 'disabled',
          timeout: 15000,
        });
      }
    }

    // Footer
    const footer = page.locator('footer');
    if (await footer.count()) {
      await footer.scrollIntoViewIfNeeded();
      await page.waitForTimeout(200);
      await page.screenshot({
        path: path.join(outDir, `${proj}-footer.png`),
        fullPage: false,
        animations: 'disabled',
        timeout: 15000,
      });
    }

    // Full page screenshot
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);
    await page.screenshot({
      path: path.join(outDir, `${proj}-full-home.png`),
      fullPage: true,
      animations: 'disabled',
      timeout: 15000,
    });

    // Writing page
    await page.goto('/writing', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(600);
    await page.screenshot({
      path: path.join(outDir, `${proj}-page-writing.png`),
      fullPage: true,
      animations: 'disabled',
      timeout: 15000,
    });

    // Case study page
    await page.goto('/work/oovi', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(600);
    await page.screenshot({
      path: path.join(outDir, `${proj}-page-work-oovi.png`),
      fullPage: true,
      animations: 'disabled',
      timeout: 15000,
    });
  });
});
