import { test, expect } from '@playwright/test';

test('TC-SMOKE-01 | Kayef app loads and shows the sign-in page @smoke', async ({ browser }) => {
  // Fresh browser context with no saved session.
  const context = await browser.newContext({ storageState: { cookies: [], origins: [] } });
  const page = await context.newPage();
  await page.goto('/#/sign-in');
  await expect(page).toHaveTitle(/Sign In/);
  await expect(page.locator('#splash-screen')).toBeHidden({ timeout: 15_000 });
  await expect(page.locator('#kt_login_signin_form')).toBeVisible();
  await context.close();
});
