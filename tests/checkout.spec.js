import { test, expect } from '../fixtures/test.js';
import { users } from '../data/users.js';
import { products, TAX_RATE } from '../data/products.js';
import { customer } from '../data/customers.js';

// The first two products of the shop are used in every test.
const [backpack, bikeLight] = products;

test.describe('Checkout', () => {
  // Before each test: log in, add 2 products and go to the checkout form.
  test.beforeEach(async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.open();
    await loginPage.login(users.standard);
    await inventoryPage.addToCart(backpack.name);
    await inventoryPage.addToCart(bikeLight.name);
    await inventoryPage.openCart();
    await cartPage.checkout();
  });

  // Fill the form, confirm, and see the thank-you message.
  test('TC-CHK-01 a customer can complete an order @smoke', async ({
    checkoutPage,
    inventoryPage,
  }) => {
    await checkoutPage.fillCustomer(customer);
    await checkoutPage.continue();
    await checkoutPage.finish();
    await expect(checkoutPage.confirmation).toHaveText('Thank you for your order!');
    // The cart must be empty again after the order.
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  // The summary page must show the right amounts.
  test('TC-CHK-02 subtotal, tax and total are correct', async ({ checkoutPage }) => {
    // Work out the expected amounts from the product prices.
    const subtotal = backpack.price + bikeLight.price;
    const tax = Number((subtotal * TAX_RATE).toFixed(2));

    await checkoutPage.fillCustomer(customer);
    await checkoutPage.continue();
    await expect(checkoutPage.subtotal).toHaveText(`Item total: $${subtotal.toFixed(2)}`);
    await expect(checkoutPage.tax).toHaveText(`Tax: $${tax.toFixed(2)}`);
    await expect(checkoutPage.total).toHaveText(`Total: $${(subtotal + tax).toFixed(2)}`);
  });

  // Each field of the form is required, with its own error message.
  const requiredFields = [
    { id: 'TC-CHK-03', field: 'firstName', message: 'First Name is required' },
    { id: 'TC-CHK-04', field: 'lastName', message: 'Last Name is required' },
    { id: 'TC-CHK-05', field: 'postalCode', message: 'Postal Code is required' },
  ];

  // One test for each field: leave it empty and check the error message.
  for (const { id, field, message } of requiredFields) {
    test(`${id} ${field} is required`, async ({ checkoutPage }) => {
      await checkoutPage.fillCustomer({ ...customer, [field]: '' });
      await checkoutPage.continue();
      await expect(checkoutPage.error).toContainText(message);
    });
  }

  // Cancel must go back to the cart without losing the products.
  test('TC-CHK-06 cancel goes back to the cart and keeps the products', async ({
    page,
    checkoutPage,
    cartPage,
  }) => {
    await checkoutPage.cancelButton.click();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.itemNames).toHaveText([backpack.name, bikeLight.name]);
  });
});
