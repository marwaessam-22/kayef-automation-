import { test, expect } from '@playwright/test';
import { OfferFormPage } from '../../pages/OfferFormPage';

// KF-2983 | Admin - Mark Instant Claim Offer as Eligible for Lucky Wheel
test.describe('KF-2983 Eligible for Lucky Wheel (Add Offer form)', () => {
  let offer: OfferFormPage;

  test.beforeEach(async ({ page }) => {
    offer = new OfferFormPage(page);
    await offer.gotoAdd();
  });

  test('TC-OFFER-01 | KF-2983 | Option shows only for Instant Claim and is off by default @regression', async () => {
    await offer.chooseInstantClaim();
    await expect(offer.eligibleSection).toBeVisible();
    await expect(offer.eligibleSwitch).not.toBeChecked();

    await offer.chooseLuckyDraw();
    await expect(offer.eligibleSection).toBeHidden();
  });

  test('TC-OFFER-02 | KF-2983 | Admin can switch the option on and off @regression', async () => {
    await offer.chooseInstantClaim();
    await offer.setEligibleForLuckyWheel(true);
    await expect(offer.eligibleSwitch).toBeChecked();
    await offer.setEligibleForLuckyWheel(false);
    await expect(offer.eligibleSwitch).not.toBeChecked();
  });

  test('TC-OFFER-03 | KF-2983 | Switching on hides publish date, brand details, display locations and QR code @regression', async () => {
    await offer.chooseInstantClaim();
    // Select QR Code first so the QR Code section exists and can be seen disappearing.
    await offer.qrCode.check();
    await expect(offer.qrCodeHeading).toBeVisible();
    await expect(offer.publishDateLabel).toBeVisible();
    await expect(offer.brandDetailsHeading).toBeVisible();
    await expect(offer.displayLocationsLabel).toBeVisible();

    await offer.setEligibleForLuckyWheel(true);

    await expect(offer.publishDateLabel).toBeHidden();
    await expect(offer.brandDetailsHeading).toBeHidden();
    await expect(offer.displayLocationsLabel).toBeHidden();
    await expect(offer.qrCodeHeading).toBeHidden();
  });

  test('TC-OFFER-04 | KF-2983 | Switching off brings the hidden sections back @regression', async () => {
    await offer.chooseInstantClaim();
    await offer.setEligibleForLuckyWheel(true);
    await expect(offer.brandDetailsHeading).toBeHidden();

    await offer.setEligibleForLuckyWheel(false);

    await expect(offer.publishDateLabel).toBeVisible();
    await expect(offer.brandDetailsHeading).toBeVisible();
    await expect(offer.displayLocationsLabel).toBeVisible();
  });

  test('TC-OFFER-05 | KF-2983 | Only one custom discount is allowed when eligible @regression', async () => {
    await offer.chooseInstantClaim();
    await expect(offer.addTierButton).toBeVisible();

    await offer.setEligibleForLuckyWheel(true);

    await expect(offer.addTierButton).toBeHidden();
    await expect(offer.singleDiscountNote).toBeVisible();
    await expect(offer.tiers).toHaveCount(1);
  });
});
