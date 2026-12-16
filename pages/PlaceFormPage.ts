import { expect, Locator, Page } from '@playwright/test';

/** Add / Edit Place form (routes: /#/places/add and /#/places/:id/edit). Admin view. */
export class PlaceFormPage {
  readonly verified: Locator;
  readonly planType: Locator;
  readonly reachLevel: Locator;
  readonly reachLevelError: Locator;
  readonly submit: Locator;

  constructor(private readonly page: Page) {
    this.verified = page.locator('select[name="verified"]');
    this.planType = page.locator('select[name="plan_type"]');
    this.reachLevel = page.locator('select[name="reach_level"]');
    this.reachLevelError = page
      .locator('.fv-row', { has: this.reachLevel })
      .locator('.invalid-feedback');
    // Scope submit button to the form containing the verified select.
    this.submit = page
      .locator('form', { has: this.verified })
      .locator('button[type="submit"]');
  }

  async gotoAdd() {
    await this.page.goto('/#/places/add');
    await expect(this.verified).toBeVisible();
  }

  async setVerified(verified: boolean) {
    await this.verified.selectOption({ label: verified ? 'Verified' : 'Unverified' });
  }

  async selectReachLevelByLabel(label: 'High' | 'Medium' | 'Low') {
    await this.reachLevel.selectOption({ label });
  }

  async trySubmit() {
    await this.submit.click();
  }
}