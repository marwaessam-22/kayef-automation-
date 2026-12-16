import { test, expect } from '@playwright/test';
import { ProviderFormPage } from '../../pages/ProviderFormPage';
import { trackWrites } from '../../utils/network';

// KF-2793 | Admin - Configure Offers Limitations per Provider
// Note: the form labels the period "Reset Period" with Daily / Weekly / Monthly / Unlimited.
// The story says "Limitation Period" with Per Day / Per Week / Per Month / Unlimited.
// Tests use the option values (daily, weekly, monthly, unlimited) so they do not depend on wording.
test.describe('KF-2793 Offers limitation (Add Provider form)', () => {
  let provider: ProviderFormPage;

  test.beforeEach(async ({ page }) => {
    provider = new ProviderFormPage(page);
    await provider.gotoAdd();
  });

  test('TC-PROV-01 | KF-2793 | Period offers Daily, Weekly, Monthly, Unlimited and defaults to Unlimited @regression', async () => {
    await expect(provider.limitPeriod).toHaveValue('unlimited');
    const values = await provider.limitPeriod.locator('option').evaluateAll((o) => o.map((x) => (x as HTMLOptionElement).value));
    expect(values).toEqual(['unlimited', 'daily', 'weekly', 'monthly']);
  });

  test('TC-PROV-02 | KF-2793 | Max number of offers is hidden when Unlimited @regression', async () => {
    await expect(provider.maxOffers).toBeHidden();
  });

  for (const period of ['daily', 'weekly', 'monthly'] as const) {
    test(`TC-PROV-03 | KF-2793 | Max number of offers appears for ${period} and hides again for Unlimited @regression`, async () => {
      await provider.choosePeriod(period);
      await expect(provider.maxOffers).toBeVisible();
      await provider.choosePeriod('unlimited');
      await expect(provider.maxOffers).toBeHidden();
    });
  }

  test('TC-PROV-04 | KF-2793 | Max number of offers accepts numbers only, 1 to 99999 @regression', async () => {
    await provider.choosePeriod('daily');
    await expect(provider.maxOffers).toHaveAttribute('type', 'number');
    await expect(provider.maxOffers).toHaveAttribute('min', '1');
    await expect(provider.maxOffers).toHaveAttribute('max', '99999');
  });

  test('TC-PROV-05 | KF-2793 | Limited period with an empty maximum cannot be saved @regression', async ({ page }) => {
    const writes = trackWrites(page);
    await provider.choosePeriod('weekly');
    await provider.trySubmit();
    await expect(provider.maxOffersError).toHaveText('Max Number of Offers is required.');
    expect(writes).toHaveLength(0);
  });

  test('TC-PROV-06 | KF-2793 | Zero is rejected @regression', async ({ page }) => {
    const writes = trackWrites(page);
    await provider.choosePeriod('daily');
    await provider.maxOffers.fill('0');
    await provider.trySubmit();
    await expect(provider.maxOffersError).toHaveText('Max Number of Offers must be at least 1.');
    expect(writes).toHaveLength(0);
  });

  test('TC-PROV-07 | KF-2793 | More than 5 digits is rejected @regression', async ({ page }) => {
    const writes = trackWrites(page);
    await provider.choosePeriod('monthly');
    await provider.maxOffers.fill('100000');
    await provider.trySubmit();
    await expect(provider.maxOffersError).toHaveText('Max Number of Offers cannot be more than 5 digits (99999).');
    expect(writes).toHaveLength(0);
  });

  test('TC-PROV-08 | KF-2793 | Decimal numbers are rejected @regression', async ({ page }) => {
    const writes = trackWrites(page);
    await provider.choosePeriod('daily');
    await provider.maxOffers.fill('2.5');
    await provider.trySubmit();
    await expect(provider.maxOffersError).toHaveText('Max Number of Offers must be a whole number.');
    expect(writes).toHaveLength(0);
  });

  test('TC-PROV-09 | KF-2793 | Unlimited does not require a maximum @regression', async () => {
    await provider.trySubmit(); // other required fields are empty, so the form still shows its errors
    await expect(provider.maxOffers).toBeHidden();
    await expect(provider.maxOffersError).toHaveCount(0);
  });
});
