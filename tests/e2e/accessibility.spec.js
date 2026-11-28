import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility', () => {
  for (const route of ['/', '/work/oovi', '/writing']) {
    test(`axe has zero serious or critical violations on ${route}`, async ({ page }) => {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(800);

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      // Ensure the page actually rendered main content (not a blank crash screen)
      const bodyLen = await page.evaluate(() => document.body.innerText.trim().length);
      expect(bodyLen, `Page ${route} rendered empty body!`).toBeGreaterThan(20);

      const seriousOrCritical = results.violations.filter(
        (v) => v.impact === 'serious' || v.impact === 'critical'
      );

      expect(
        seriousOrCritical,
        `Axe serious/critical violations on ${route}: ${JSON.stringify(
          seriousOrCritical.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })),
          null,
          2
        )}`
      ).toEqual([]);
    });
  }

  test('skip link works and moves focus to main content', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.keyboard.press('Tab');
    const skipLink = page.getByRole('link', { name: /skip to content/i });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();
    await page.keyboard.press('Enter');
    const main = page.locator('#main-content');
    await expect(main).toBeVisible();
  });

  test('mobile menu traps focus while open and closes on Escape', async ({ page }) => {
    const vw = page.viewportSize()?.width || 1440;
    test.skip(vw >= 768, 'Mobile menu only exists below md (768px)');

    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const openBtn = page.getByRole('button', { name: /open menu/i });
    await openBtn.click();

    const closeBtn = page.getByRole('button', { name: /close menu/i });
    await expect(closeBtn).toBeVisible();

    // Tab several times and ensure focus stays within the mobile menu dialog
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press('Tab');
      const insideMenu = await page.evaluate(() => {
        const active = document.activeElement;
        const menu = document.querySelector('[role="dialog"], [data-mobile-menu]');
        return menu ? menu.contains(active) : false;
      });
      expect(insideMenu).toBe(true);
    }

    await page.keyboard.press('Escape');
    await expect(closeBtn).not.toBeVisible();
    await expect(openBtn).toBeFocused();
  });

  test('all icon-only links have accessible names', async ({ page }) => {
    for (const route of ['/', '/writing', '/work/oovi']) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(300);
      const unnamedLinks = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('a'))
          .filter((a) => {
            const text = a.textContent.trim();
            const aria = a.getAttribute('aria-label') || a.getAttribute('aria-labelledby');
            const title = a.getAttribute('title');
            const imgAlt = Array.from(a.querySelectorAll('img')).some((img) => img.alt && img.alt.trim());
            return !text && !aria && !title && !imgAlt;
          })
          .map((a) => a.outerHTML);
      });
      expect(unnamedLinks, `Unnamed links on ${route}: ${JSON.stringify(unnamedLinks)}`).toEqual([]);
    }
  });

  test('visible focus ring on interactive elements', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(300);

    // Tab through first several interactive elements and verify outline/boxShadow is visible
    let checked = 0;
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press('Tab');
      const focusStyle = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return null;
        const s = getComputedStyle(el);
        return {
          tag: el.tagName,
          outlineStyle: s.outlineStyle,
          outlineWidth: parseFloat(s.outlineWidth) || 0,
          boxShadow: s.boxShadow,
        };
      });
      if (focusStyle) {
        checked++;
        const hasRing =
          (focusStyle.outlineStyle !== 'none' && focusStyle.outlineWidth > 0) ||
          (focusStyle.boxShadow && focusStyle.boxShadow !== 'none');
        expect(hasRing, `No visible focus ring on ${focusStyle.tag}`).toBe(true);
      }
    }
    expect(checked).toBeGreaterThan(2);
  });

  test('light section (#focus) text meets 4.5:1 contrast', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(400);

    const pairs = await page.evaluate(() => {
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
      function effectiveBg(el) {
        let cur = el;
        while (cur) {
          const bg = getComputedStyle(cur).backgroundColor;
          if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
            return bg;
          }
          cur = cur.parentElement;
        }
        return 'rgb(255,255,255)';
      }

      const focus = document.querySelector('#focus');
      if (!focus) return [];
      const textEls = Array.from(focus.querySelectorAll('h2, h3, p, span'));
      return textEls.map((el) => {
        const fgRaw = getComputedStyle(el).color;
        const bgRaw = effectiveBg(el);
        return {
          text: el.textContent.trim().slice(0, 40),
          tag: el.tagName,
          fontSize: parseFloat(getComputedStyle(el).fontSize),
          fg: toRgb(fgRaw),
          bg: toRgb(bgRaw),
          fgRaw,
          bgRaw,
        };
      });
    });

    function relLum([r, g, b]) {
      const [rs, gs, bs] = [r, g, b].map((c) => {
        const s = c / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
    }
    function ratio(c1, c2) {
      const l1 = relLum(c1);
      const l2 = relLum(c2);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    }

    expect(pairs.length).toBeGreaterThan(0);
    for (const p of pairs) {
      const r = ratio(p.fg, p.bg);
      expect(
        r,
        `#focus ${p.tag} "${p.text}" contrast ${r.toFixed(2)} (${p.fgRaw} on ${p.bgRaw}) < 4.5`
      ).toBeGreaterThanOrEqual(4.5);
    }
  });
});
