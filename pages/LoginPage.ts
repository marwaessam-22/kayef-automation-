import { expect, Locator, Page } from '@playwright/test';

/**
 * Kayef dashboard sign-in page (route: /#/sign-in, the app uses hash routing).
 *
 * Locators are centralized in this class. Until data-testid attributes are added,
 * it uses #kt_login_signin_form, input[name=...], #kt_sign_in_submit, and .swal2-popup.
 */
export class LoginPage {
  readonly heading: Locator;
  readonly username: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly usernameError: Locator;
  readonly passwordError: Locator;
  readonly errorDialog: Locator;
  readonly errorDialogButton: Locator;

  constructor(private readonly page: Page) {
    const form = page.locator('#kt_login_signin_form');
    this.heading = form.getByRole('heading', { name: /sign in/i });
    this.username = form.locator('input[name="username"]');
    this.password = form.locator('input[name="password"]');
    this.submit = page.locator('#kt_sign_in_submit');
    this.usernameError = form.locator('.fv-row').nth(0).locator('.fv-help-block');
    this.passwordError = form.locator('.fv-row').nth(1).locator('.fv-help-block');
    // Failed-login feedback renders inside a SweetAlert2 modal.
    this.errorDialog = page.locator('.swal2-popup');
    this.errorDialogButton = this.errorDialog.getByRole('button', { name: /try again/i });
  }

  async goto() {
    await this.page.goto('/#/sign-in');
    await expect(this.heading).toBeVisible();
  }

  async fillCredentials(user: string, pass: string) {
    await this.username.fill(user);
    await this.password.fill(pass);
  }

  async login(user: string, pass: string) {
    await this.fillCredentials(user, pass);
    await this.submit.click();
  }

  async dismissError() {
    await this.errorDialogButton.click();
    await expect(this.errorDialog).toBeHidden();
  }
}