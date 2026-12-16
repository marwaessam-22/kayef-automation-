import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { admin } from '../../utils/env';

// These tests exercise the sign-in page itself, so they must start signed out.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  let login: LoginPage;

  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    await login.goto();
  });

  test('TC-LOGIN-01 | Admin logs in with valid credentials @smoke @regression', async ({ page }) => {
    const { user, pass } = admin();
    await login.login(user, pass);
    await expect(page).toHaveURL(/#\/(providers|places)\/list/);
    await expect(login.heading).toBeHidden();
  });

  test('TC-LOGIN-02 | Login fails with a wrong password @regression', async ({ page }) => {
    const { user } = admin();
    await login.login(user, 'Wrong-Password-123');
    await expect(login.errorDialog).toBeVisible();
    await login.dismissError();
    await expect(login.errorDialog).toBeHidden();
    await expect(page).toHaveURL(/#\/sign-in/);
  });

  test('TC-LOGIN-03 | Login fails with an unknown account @regression', async ({ page }) => {
    await login.login('no.such.user@example.com', 'Wrong-Password-123');
    await expect(login.errorDialog).toBeVisible();
    await login.dismissError();
    await expect(login.errorDialog).toBeHidden();
    await expect(page).toHaveURL(/#\/sign-in/);
  });

  test('TC-LOGIN-04 | Empty form shows required-field messages @regression', async ({ page }) => {
    await login.submit.click();
    await expect(login.usernameError).toBeVisible();
    await expect(login.usernameError).not.toBeEmpty();
    await expect(login.passwordError).toBeVisible();
    await expect(login.passwordError).not.toBeEmpty();
    await expect(page).toHaveURL(/#\/sign-in/);
  });

  test('TC-LOGIN-05 | Username that is not an email is rejected @regression', async ({ page }) => {
    await login.login('not-an-email', 'Some-Password-1');
    await expect(login.usernameError).toBeVisible();
    await expect(login.usernameError).not.toBeEmpty();
    await expect(login.errorDialog).toBeHidden();
    await expect(page).toHaveURL(/#\/sign-in/);
  });

  test('TC-LOGIN-06 | Password shorter than 4 characters is rejected @regression', async ({ page }) => {
    await login.login('someone@example.com', 'abc');
    await expect(login.passwordError).toBeVisible();
    await expect(login.passwordError).not.toBeEmpty();
    await expect(login.errorDialog).toBeHidden();
    await expect(page).toHaveURL(/#\/sign-in/);
  });
});
