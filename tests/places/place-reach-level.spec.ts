import { test, expect } from '@playwright/test';
import { PlaceFormPage } from '../../pages/PlaceFormPage';
import { trackWrites } from '../../utils/network';

// KF-3021 | Admin - Feature Set Reach Level for Unverified Places
// Note: A new place starts as Unverified, so Reach Level is visible when the form opens.
// On Edit, Reach Level is required only when a Verified place is changed to Unverified.
test.describe('KF-3021 Reach Level (Add Place form, admin)', () => {
  let place: PlaceFormPage;

  test.beforeEach(async ({ page }) => {
    place = new PlaceFormPage(page);
    await place.gotoAdd();
  });

  test('TC-PLACE-01 | KF-3021 | Reach Level shows for Unverified with High, Medium, Low @regression', async () => {
    await place.setVerified(false);
    await expect(place.reachLevel).toBeVisible();

    const options = await place.reachLevel
      .locator('option:not([disabled])')
      .allTextContents();

    expect(options.map((o) => o.trim())).toEqual(['High', 'Medium', 'Low']);
  });

  test('TC-PLACE-02 | KF-3021 | Reach Level is empty until the admin chooses one @regression', async () => {
    await place.setVerified(false);
    await expect(place.reachLevel).toHaveValue('');
  });

  test('TC-PLACE-03 | KF-3021 | Reach Level is hidden when the place is Verified @regression', async () => {
    await place.setVerified(true);
    await expect(place.reachLevel).toBeHidden();
    await expect(place.planType).toBeVisible();
  });

  test('TC-PLACE-04 | KF-3021 | Reach Level comes back when changing Verified to Unverified @regression', async () => {
    await place.setVerified(true);
    await expect(place.reachLevel).toBeHidden();

    await place.setVerified(false);
    await expect(place.reachLevel).toBeVisible();
  });

  test('TC-PLACE-05 | KF-3021 | Unverified place cannot be saved without a Reach Level @regression', async ({
    page,
  }) => {
    const writes = trackWrites(page);
    await place.setVerified(false);
    await place.trySubmit();

    await expect(place.reachLevelError).toBeVisible();
    await expect(place.reachLevelError).toHaveText('Reach Level is a required field');
    expect(writes).toHaveLength(0);
  });

  test('TC-PLACE-06 | KF-3021 | Choosing a Reach Level clears the required message @regression', async () => {
    await place.setVerified(false);
    await place.trySubmit();
    await expect(place.reachLevelError).toHaveText('Reach Level is a required field');

    await place.selectReachLevelByLabel('High');
    await expect(place.reachLevelError).toHaveCount(0);
  });

  test('TC-PLACE-07 | KF-3021 | Reach Level is not required for a Verified place @regression', async () => {
    await place.setVerified(true);
    await place.trySubmit();

    await expect(place.reachLevel).toBeHidden();
    await expect(place.reachLevelError).toHaveCount(0);
  });
});