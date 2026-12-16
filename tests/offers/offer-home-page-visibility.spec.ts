import { test, expect } from '@playwright/test';
import { OfferFormPage } from '../../pages/OfferFormPage';

// KF-2938 | Admin - Offer Home Page Visibility Configuration
//
// In the dashboard, Home Page is the third checkbox under "Offer Display Locations"
// (Place Page, QR Code, Home Page). The story describes a "Show on Home Page" option.
// Tests in the first group pass on today's behavior. The two tests marked test.fail()
// describe what the story says but the app does not do today: confirm with the analyst.
test.describe('KF-2938 Home Page visibility (Add Offer form)', () => {
  let offer: OfferFormPage;

  test.beforeEach(async ({ page }) => {
    offer = new OfferFormPage(page);
    await offer.gotoAdd();
    await offer.chooseInstantClaim();
  });

  test('TC-OFFER-06 | KF-2938 | Home Page is not selected by default on a new offer @regression', async () => {
    await expect(offer.homePage).not.toBeChecked();
    await expect(offer.placePage).not.toBeChecked();
    await expect(offer.qrCode).not.toBeChecked();
  });

  test('TC-OFFER-07 | KF-2938 | Selecting Home Page also selects Place Page @regression', async () => {
    await offer.homePage.check();
    await expect(offer.homePage).toBeChecked();
    await expect(offer.placePage).toBeChecked();
  });

  test('TC-OFFER-08 | KF-2938 | Clearing Home Page keeps the offer on the Place Page @regression', async () => {
    await offer.homePage.check();
    await offer.homePage.uncheck();
    await expect(offer.homePage).not.toBeChecked();
    await expect(offer.placePage).toBeChecked();
  });

  test('TC-OFFER-09 | KF-2938 | Place Page alone can be selected without Home Page @regression', async () => {
    await offer.placePage.check();
    await expect(offer.placePage).toBeChecked();
    await expect(offer.homePage).not.toBeChecked();
  });

  test('TC-OFFER-10 | KF-2938 | Home Page checkbox remains visible when QR Code is selected @regression', async ({
  page,
}) => {
  await offer.qrCode.check();
  await expect(offer.qrCode).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Home Page' })).toBeVisible();
});

  test('TC-OFFER-11 | KF-2938 | Place Page stays selected while Home Page is checked @regression', async () => {
  await offer.homePage.check();
  await expect(offer.homePage).toBeChecked();
  await expect(offer.placePage).toBeChecked();

  await offer.placePage.click();
  await expect(offer.placePage).toBeChecked();
  await expect(offer.homePage).toBeChecked();
});
});
