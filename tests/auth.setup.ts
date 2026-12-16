import { test as setup, expect } from '@playwright/test';
import { ADMIN_STATE } from '../playwright.config';
import { LoginPage } from '../pages/LoginPage';
import { admin } from '../utils/env';

// Logs in once through the real UI, then every other test starts already signed in.
setup('authenticate as admin', async ({ page }) => {
  const { user, pass } = admin();
  const login = new LoginPage(page);

  await login.goto();
  await login.login(user, pass);

  // Admins land on the providers list, other roles land on the places list.
  await expect(page).toHaveURL(/#\/(providers|places)\/list/);
  await page.context().storageState({ path: ADMIN_STATE });
});