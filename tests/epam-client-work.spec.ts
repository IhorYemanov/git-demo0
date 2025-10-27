import { test, expect } from '@playwright/test';

// Test scenario:
// 1. Navigate to https://www.epam.com/
// 2. Select "Services" from the header menu
// 3. Click the "Explore Our Client Work" link.
// 4. Verify that the "Client Work" text is visible on the page.

test('EPAM - Explore Our Client Work link leads to Client Work page', async ({ page }) => {
  // 1. Navigate to the EPAM homepage
  await page.goto('https://www.epam.com/');

  // 2. Select/hover the "Services" item in the header menu
  // Try both hover and click to ensure the menu is opened on different viewports
  const services = page.locator('text=Services');
  await services.scrollIntoViewIfNeeded();
  await services.hover();
  // Give the menu a moment to appear if it's a hover-activated menu
  await page.waitForTimeout(500);

  // 3. Click the "Explore Our Client Work" link.
  // Use a text selector which should work in most layouts.
  const exploreLink = page.locator('text=Explore Our Client Work');
  await expect(exploreLink).toBeVisible({ timeout: 5000 });
  await exploreLink.click();

  // 4. Verify that the "Client Work" text is visible on the page.
  const clientWorkText = page.locator('text=Client Work');
  await expect(clientWorkText).toBeVisible({ timeout: 10000 });
});
