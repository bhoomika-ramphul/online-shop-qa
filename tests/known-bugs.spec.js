import { test, expect } from '../fixtures/test.js';
import { users } from '../data/users.js';
import { products } from '../data/products.js';
import { customer } from '../data/customers.js';

// Each test describes the CORRECT behaviour, which the shop does not have today.
// test.fail() tells Playwright that the failure is expected. When a bug is fixed,
// its test starts passing and Playwright reports it: then remove test.fail().
test.describe('Known bugs', () => {
  // With an empty cart, the Checkout button should be disabled.
  test('BUG-001 an empty cart cannot be ordered', async ({
    loginPage,
    inventoryPage,
    cartPage,
  }) => {
    test.fail();
    await loginPage.open();
    await loginPage.login(users.standard);
    await inventoryPage.openCart();
    await expect(cartPage.items).toHaveCount(0);
    await expect(cartPage.checkoutButton).toBeDisabled();
  });

  // After "Reset App State", the product button should say "Add to cart" again.
  test('BUG-002 "Reset App State" also resets the product buttons', async ({
    loginPage,
    inventoryPage,
  }) => {
    test.fail();
    await loginPage.open();
    await loginPage.login(users.standard);
    await inventoryPage.addToCart(products[0].name);
    await inventoryPage.resetAppState();
    await expect(inventoryPage.cartBadge).toBeHidden();
    await expect(inventoryPage.item(products[0].name).getByRole('button').last()).toHaveText(
      'Add to cart',
    );
  });

  // Each name should go into its own field (today the last name goes into the first name).
  test('BUG-003 last name can be typed at checkout (problem_user)', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    test.fail();
    await loginPage.open();
    await loginPage.login(users.problem);
    await inventoryPage.openCart();
    await cartPage.checkout();
    // Type in each field directly: fillCustomer() would retype and hide the bug.
    await checkoutPage.firstName.fill(customer.firstName);
    await checkoutPage.lastName.fill(customer.lastName);
    await expect(checkoutPage.firstName).toHaveValue(customer.firstName);
    await expect(checkoutPage.lastName).toHaveValue(customer.lastName);
  });

  // Z to A should put the last product first (today the order does not change).
  test('BUG-004 products can be sorted (problem_user)', async ({ loginPage, inventoryPage }) => {
    test.fail();
    await loginPage.open();
    await loginPage.login(users.problem);
    await inventoryPage.sortBy('Name (Z to A)');
    await expect(inventoryPage.itemNames.first()).toHaveText(products.at(-1).name);
  });
});
