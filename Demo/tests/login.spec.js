import { test, expect } from '@playwright/test';

test('Login', async ({ page }) => {
  await page.goto('https://playwrightlabs.com/');

  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Playwright/);
});