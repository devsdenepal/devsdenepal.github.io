import { test, expect } from '@playwright/test';

function relativeLuminance(r, g, b) {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrastRatio(rgb1, rgb2) {
  const l1 = relativeLuminance(...rgb1);
  const l2 = relativeLuminance(...rgb2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

test.describe('Hero section', () => {
  test('name never breaks inside a word and respects line count limits', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1600);

    const heading = page.locator('#home-heading');
    await expect(heading).toBeVisible();

    const width = page.viewportSize()?.width || 1440;
    const analysis = await heading.evaluate((el) => {
      const words = el.textContent.trim().split(/\s+/);
      const spans = Array.from(el.querySelectorAll('span, div'));

      // Walk word elements or check text nodes
      const range = document.createRange();
      const rectsByLine = new Set();
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let node;
      const wordRects = [];

      while ((node = walker.nextNode())) {
        const text = node.textContent;
        if (!text.trim()) continue;
        // Split by whitespace
        const regex = /\S+/g;
        let match;
        while ((match = regex.exec(text)) !== null) {
          range.setStart(node, match.index);
          range.setEnd(node, match.index + match[0].length);
          const clientRects = Array.from(range.getClientRects()).filter((r) => r.width > 0 && r.height > 0);
          const tops = new Set(clientRects.map((r) => Math.round(r.top)));
          wordRects.push({
            word: match[0],
            lineCount: tops.size,
            tops: Array.from(tops),
          });
          clientRects.forEach((r) => rectsByLine.add(Math.round(r.top)));
        }
      }

      // Also check computed line boxes of the heading itself
      const totalRects = new Set();
      for (const wr of wordRects) {
        wr.tops.forEach((t) => totalRects.add(t));
      }

      return {
        words,
        wordRects,
        totalLines: totalRects.size,
        spanCount: spans.length,
      };
    });

    // Each word should sit on a single line (never break mid-word)
    for (const wr of analysis.wordRects) {
      expect(wr.lineCount, `Word "${wr.word}" broke across lines: ${JSON.stringify(wr)}`).toBe(1);
    }

    if (width >= 1440) {
      expect(analysis.totalLines).toBeLessThanOrEqual(2);
    } else if (width <= 430) {
      expect(analysis.totalLines).toBeLessThanOrEqual(3);
    }
  });

  test('hero content left edge aligns with nav container left edge at 1440 and 768', async ({ page }) => {
    const width = page.viewportSize()?.width || 1440;
    test.skip(width < 768, 'Alignment check is for 768 and 1440 viewports');

    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);

    const navContainer = page.locator('nav > div').first();
    const navBox = await navContainer.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const padLeft = parseFloat(getComputedStyle(el).paddingLeft) || 0;
      return { outerLeft: r.left, innerLeft: r.left + padLeft };
    });
    const heroOuterLeft = await page.locator('#home > div').first().evaluate((el) => el.getBoundingClientRect().left);
    const headingLeft = await page.locator('#home-heading').evaluate((el) => el.getBoundingClientRect().left);

    expect(Math.abs(heroOuterLeft - navBox.outerLeft)).toBeLessThanOrEqual(2);
    expect(Math.abs(headingLeft - navBox.innerLeft)).toBeLessThanOrEqual(2);
  });

  test('stat row sits below hero text and photo without overlap at any viewport', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1000);

    const boxes = await page.evaluate(() => {
      const heading = document.querySelector('#home-heading')?.getBoundingClientRect();
      const buttons = document.querySelector('#home .btn-primary')?.parentElement?.parentElement?.getBoundingClientRect();
      const photo = document.querySelector('#home img')?.getBoundingClientRect();
      const statRow = document.querySelector('#home [data-stat]')?.closest('div.border-t')?.getBoundingClientRect();
      const scrollHint = document.querySelector('#home')?.lastElementChild?.getBoundingClientRect();
      return { heading, buttons, photo, statRow, scrollHint };
    });

    expect(boxes.statRow).toBeTruthy();
    expect(boxes.photo).toBeTruthy();
    expect(boxes.buttons).toBeTruthy();

    expect(boxes.statRow.top).toBeGreaterThanOrEqual(boxes.buttons.bottom - 2);
    expect(boxes.statRow.top).toBeGreaterThanOrEqual(boxes.photo.bottom - 2);
    if (boxes.scrollHint) {
      expect(boxes.scrollHint.top).toBeGreaterThanOrEqual(boxes.statRow.bottom - 2);
    }
  });

  test('primary buttons have at least 4.5:1 text contrast', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);

    const colors = await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('.btn-primary'));
      return btns.map((btn) => {
        const style = getComputedStyle(btn);
        // Walk up to find non-transparent bg if needed
        let bg = style.backgroundColor;
        let el = btn;
        while (el && (bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent')) {
          el = el.parentElement;
          if (el) bg = getComputedStyle(el).backgroundColor;
        }
        return { text: btn.textContent.trim(), color: style.color, bg };
      });
    });

    expect(colors.length).toBeGreaterThan(0);

    // Parse rgb(...) or color(srgb ...) or oklch(...) using canvas 2d context
    const ratios = await page.evaluate((items) => {
      function toRgb(cssColor) {
        const canvas = document.createElement('canvas');
        canvas.width = 1;
        canvas.height = 1;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = cssColor;
        ctx.fillRect(0, 0, 1, 1);
        const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
        return [r, g, b];
      }
      return items.map((item) => ({
        text: item.text,
        fg: toRgb(item.color),
        bg: toRgb(item.bg),
        rawFg: item.color,
        rawBg: item.bg,
      }));
    }, colors);

    for (const r of ratios) {
      const ratio = contrastRatio(r.fg, r.bg);
      expect(
        ratio,
        `Button "${r.text}" contrast ${ratio.toFixed(2)} (${r.rawFg} on ${r.rawBg}) is < 4.5`
      ).toBeGreaterThanOrEqual(4.5);
    }
  });

  test('hero text is visible within 1.5s even if Google Fonts fail to load', async ({ page }) => {
    await page.route(/fonts\.(googleapis|gstatic)\.com|googletagmanager\.com/, (route) => route.abort());

    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const heading = page.locator('#home-heading');
    await expect(heading).toBeVisible({ timeout: 1500 });
    const metrics = await heading.evaluate((el) => ({
      opacity: parseFloat(getComputedStyle(el).opacity),
      navToVisibleMs: performance.now(),
    }));
    expect(metrics.opacity).toBeGreaterThan(0.9);
    expect(metrics.navToVisibleMs).toBeLessThan(1500);
  });
});
