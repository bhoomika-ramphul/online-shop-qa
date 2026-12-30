import { expect } from '@playwright/test';

export class CheckoutPage {
  constructor(page) {
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.cancelButton = page.getByTestId('cancel');
    this.finishButton = page.getByTestId('finish');
    this.error = page.getByTestId('error');
    this.subtotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');
    this.confirmation = page.getByTestId('complete-header');
  }

  // The shop clears the form just after it opens. A fast browser (seen in WebKit) can
  // type before that and lose the text, so the values are checked and typed again if needed.
  async fillCustomer({ firstName, lastName, postalCode }) {
    await expect(async () => {
      await this.firstName.fill(firstName);
      await this.lastName.fill(lastName);
      await this.postalCode.fill(postalCode);
      await expect(this.firstName).toHaveValue(firstName, { timeout: 1000 });
      await expect(this.lastName).toHaveValue(lastName, { timeout: 1000 });
      await expect(this.postalCode).toHaveValue(postalCode, { timeout: 1000 });
    }).toPass({ timeout: 10_000 });
  }

  async continue() {
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }
}
