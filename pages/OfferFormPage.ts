import { expect, Locator, Page } from '@playwright/test';

/** Add / Edit Offer form  (routes: /#/offers/add and /#/offers/:id/edit). */
export class OfferFormPage {
  // Choose Offer Type
  readonly offerType: Locator;
  readonly eligibleSection: Locator;
  readonly eligibleSwitch: Locator;
  readonly eligibleReadOnlyNote: Locator;
  // Sections that Lucky Wheel eligibility hides
  readonly publishDateLabel: Locator;
  readonly brandDetailsHeading: Locator;
  readonly displayLocationsLabel: Locator;
  readonly qrCodeHeading: Locator;
  // Display locations
  readonly placePage: Locator;
  readonly qrCode: Locator;
  readonly homePage: Locator;
  // Custom discount
  readonly addTierButton: Locator;
  readonly singleDiscountNote: Locator;
  readonly tiers: Locator;

  constructor(private readonly page: Page) {
    this.offerType = page.getByTestId('offer-type');
    this.eligibleSection = page.getByTestId('eligible-for-lucky-wheel');
    this.eligibleSwitch = page.locator('#eligible_for_lucky_wheel');
    this.eligibleReadOnlyNote = page.getByText('This value cannot be changed after the offer is created.');

    this.publishDateLabel = page.getByText('Publish Date', { exact: true });
    this.brandDetailsHeading = page.getByRole('heading', { name: 'Brand Details' });
    this.displayLocationsLabel = page.getByText('Offer Display Locations', { exact: true });
    this.qrCodeHeading = page.getByRole('heading', { name: 'QR Code', exact: true });

    this.placePage = page.locator('#display_location_place_page');
    this.qrCode = page.locator('#display_location_qr_code');
    this.homePage = page.locator('#display_location_home_page');

    this.addTierButton = page.getByTestId('add-discount-tier');
    this.singleDiscountNote = page.getByText('Offers eligible for Lucky Wheel support a single custom discount.');
    this.tiers = page.getByTestId('discount-tier');
  }

  async gotoAdd() {
    await this.page.goto('/#/offers/add');
    await expect(this.offerType).toBeVisible();
  }

  async chooseInstantClaim() {
    await this.offerType.selectOption({ label: 'Instant Claim' });
  }

  async chooseLuckyDraw() {
    await this.offerType.selectOption({ label: 'Lucky Draw' });
  }

  async setEligibleForLuckyWheel(on: boolean) {
    await this.eligibleSwitch.setChecked(on);
  }
}
