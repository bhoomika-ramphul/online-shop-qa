import { test, expect } from '../fixtures/test.js';
import { users } from '../data/users.js';
import { products } from '../data/products.js';

// The expected names and prices, in the shop's default order.
const names = products.map((product) => product.name);
const prices = products.map((product) => product.price);
// Turns prices into the text shown on the page, for example 29.99 -> "$29.99".
const asText = (list) => list.map((price) => `$${price}`);

test.describe('Products', () => {
  // Before each test: log in with the normal user.
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.standard);
  });

  // Every product is on the page, with its right price.
  test('TC-INV-01 all products are shown with the right price @smoke', async ({
    inventoryPage,
  }) => {
    await expect(inventoryPage.itemNames).toHaveText(names);
    await expect(inventoryPage.itemPrices).toHaveText(asText(prices));
  });

  // Z to A must show the names in the reverse order.
  test('TC-INV-02 sort by name, Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('Name (Z to A)');
    await expect(inventoryPage.itemNames).toHaveText([...names].reverse());
  });

  // Low to high must show the cheapest product first.
  test('TC-INV-03 sort by price, low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('Price (low to high)');
    await expect(inventoryPage.itemPrices).toHaveText(asText([...prices].sort((a, b) => a - b)));
  });

  // High to low must show the most expensive product first.
  test('TC-INV-04 sort by price, high to low', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('Price (high to low)');
    await expect(inventoryPage.itemPrices).toHaveText(asText([...prices].sort((a, b) => b - a)));
  });

  // Opening a product shows the same name and price as in the list.
  test('TC-INV-05 product page shows the same name and price as the list', async ({
    page,
    inventoryPage,
  }) => {
    const [product] = products;
    await inventoryPage.openProduct(product.name);
    await expect(page).toHaveURL(/inventory-item\.html/);
    // Wait until the list is gone and only this product is shown.
    await expect(inventoryPage.itemNames).toHaveCount(1);
    await expect(inventoryPage.itemNames).toHaveText(product.name);
    await expect(inventoryPage.itemPrices).toHaveText(`$${product.price}`);
  });
});
