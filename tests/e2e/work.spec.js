import { test, expect } from '@playwright/test';

test.describe('Work section', () => {
  test('desktop pinned horizontal scroll keeps last card inside viewport and vertically centered', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'Desktop non-reduced-motion only');

    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(600);

    const workSection = page.locator('#work');
    await workSection.scrollIntoViewIfNeeded();

    // Check that GSAP pin spacer was created around featured work
    const pinSpacers = await page.locator('#work .pin-spacer').count();
    expect(pinSpacers).toBeGreaterThan(0);

    // Check card vertical centering inside pinned container
    const cardGeometry = await page.evaluate(() => {
      const container = document.querySelector('#work .pin-spacer > div');
      const card = document.querySelector('#work .work-card');
      if (!container || !card) return null;
      const cRect = container.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const topSpace = cardRect.top - cRect.top;
      const bottomSpace = cRect.bottom - cardRect.bottom;
      return {
        containerHeight: cRect.height,
        cardHeight: cardRect.height,
        topSpace,
        bottomSpace,
        diff: Math.abs(topSpace - bottomSpace),
      };
    });

    expect(cardGeometry).toBeTruthy();
    // Card content should be reasonably centered vertically (not pinned to top with huge empty area below)
    expect(cardGeometry.diff).toBeLessThan(120);

    // Scroll to the end of the pin spacer
    const endScrollY = await page.evaluate(() => {
      const spacer = document.querySelector('#work .pin-spacer');
      const rect = spacer.getBoundingClientRect();
      return window.scrollY + rect.bottom - window.innerHeight;
    });

    await page.evaluate((y) => window.scrollTo(0, y), endScrollY);
    await page.waitForTimeout(500);

    const lastCardBox = await page.locator('#work .work-card').last().boundingBox();
    expect(lastCardBox).toBeTruthy();
    const vw = page.viewportSize().width;
    expect(lastCardBox.x).toBeGreaterThanOrEqual(0);
    expect(lastCardBox.x + lastCardBox.width).toBeLessThanOrEqual(vw);
  });

  test('mobile, tablet, and reduced motion stack cards vertically without pinning', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name === 'desktop', 'Non-desktop or reduced motion only');

    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(600);

    const pinSpacers = await page.locator('#work .pin-spacer').count();
    expect(pinSpacers).toBe(0);

    const cards = page.locator('#work .work-card');
    const count = await cards.count();
    expect(count).toBeGreaterThanOrEqual(3);

    // Verify vertical stacking (each card's top >= previous card's bottom) and within viewport width
    const vw = page.viewportSize().width;
    const boxes = [];
    for (let i = 0; i < count; i++) {
      const box = await cards.nth(i).boundingBox();
      expect(box).toBeTruthy();
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(vw + 1);
      boxes.push(box);
    }
    for (let i = 1; i < boxes.length; i++) {
      expect(boxes[i].y).toBeGreaterThanOrEqual(boxes[i - 1].y + boxes[i - 1].height - 5);
    }
  });

  test('filter tabs change visible cards and are keyboard operable', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(400);

    const initialFeatured = await page.locator('#work .work-card').count();
    expect(initialFeatured).toBe(3);

    const osintTab = page.locator('#work').getByRole('button', { name: 'OSINT' });
    await osintTab.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(200);

    const filteredFeatured = await page.locator('#work .work-card').count();
    expect(filteredFeatured).toBe(1);

    const allTab = page.locator('#work').getByRole('button', { name: 'all' });
    await allTab.focus();
    await page.keyboard.press('Space');
    await page.waitForTimeout(200);
    expect(await page.locator('#work .work-card').count()).toBe(3);
  });
});
