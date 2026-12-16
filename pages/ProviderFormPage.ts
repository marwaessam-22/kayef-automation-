import { expect, Locator, Page } from '@playwright/test';

/** Add / Edit Provider form  (routes: /#/providers/add and /#/providers/:id/edit). */
export class ProviderFormPage {
  readonly limitPeriod: Locator;
  readonly maxOffers: Locator;
  readonly maxOffersError: Locator;
  readonly submit: Locator;

  constructor(private readonly page: Page) {
    this.limitPeriod = page.locator('select[name="offer_claim_limit_period"]');
    this.maxOffers = page.locator('input[name="offer_claim_limit"]');
    this.maxOffersError = page.locator('.fv-row', { has: this.maxOffers }).locator('.invalid-feedback');
    // The layout has other submit buttons on the page, so look only inside this form.
    this.submit = page.locator('form', { has: this.limitPeriod }).locator('button[type="submit"]');
  }

  async gotoAdd() {
    await this.page.goto('/#/providers/add');
    await expect(this.limitPeriod).toBeVisible();
  }

  /** value is the option value: unlimited, daily, weekly or monthly. */
  async choosePeriod(value: 'unlimited' | 'daily' | 'weekly' | 'monthly') {
    await this.limitPeriod.selectOption(value);
  }

  async trySubmit() {
    await this.submit.click();
  }
}
