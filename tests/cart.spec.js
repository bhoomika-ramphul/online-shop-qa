import { test, expect } from '../fixtures/test.js';
import { users } from '../data/users.js';
import { products } from '../data/products.js';

// The first two products of the shop are used in every test.
const [backpack, bikeLight] = products;

test.describe('Cart', () => {
  // Before each test: log in and put 2 products in the cart.
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(users.standard);
    await inventoryPage.addToCart(backpack.name);
    await inventoryPage.addToCart(bikeLight.name);
  });

  // The cart icon shows 2, and the cart page lists both products.
  test('TC-CRT-01 added products are in the cart @smoke', async ({ inventoryPage, cartPage }) => {
    await expect(inventoryPage.cartBadge).toHaveText('2');
    await inventoryPage.openCart();
    await expect(cartPage.itemNames).toHaveText([backpack.name, bikeLight.name]);
  });

  // Removing a product from the product list makes the cart icon go down to 1.
  test('TC-CRT-02 a product can be removed from the product list', async ({ inventoryPage }) => {
    await inventoryPage.removeFromCart(backpack.name);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  // Removing a product from the cart page leaves only the other product.
  test('TC-CRT-03 a product can be removed from the cart', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.openCart();
    await cartPage.removeItem(backpack.name);
    await expect(cartPage.itemNames).toHaveText([bikeLight.name]);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  // Reloading the page must not empty the cart.
  test('TC-CRT-04 the cart is kept after a page reload', async ({
    page,
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.openCart();
    await page.reload();
    await expect(cartPage.itemNames).toHaveText([backpack.name, bikeLight.name]);
  });
});
