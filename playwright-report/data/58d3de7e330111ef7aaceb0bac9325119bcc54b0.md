# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: known-bugs.spec.js >> Known bugs >> BUG-002 "Reset App State" also resets the product buttons
- Location: tests\known-bugs.spec.js:25:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  getByTestId('inventory-item').filter({ has: getByText('Sauce Labs Backpack', { exact: true }) }).getByRole('button').last()
Expected: "Add to cart"
Received: "Remove"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" getByTestId('inventory-item').filter({ has: getByText('Sauce Labs Backpack', { exact: true }) }).getByRole('button').last() with timeout 5000ms
  - waiting for getByTestId('inventory-item').filter({ has: getByText('Sauce Labs Backpack', { exact: true }) }).getByRole('button').last()
    14 × locator resolved to <button id="remove-sauce-labs-backpack" name="remove-sauce-labs-backpack" data-test="remove-sauce-labs-backpack" class="btn btn_secondary btn_small btn_inventory ">Remove</button>
       - unexpected value "Remove"

```

```yaml
- button "Remove"
```

# Test source

```ts
  1  | import { test, expect } from '../fixtures/test.js';
  2  | import { users } from '../data/users.js';
  3  | import { products } from '../data/products.js';
  4  | import { customer } from '../data/customers.js';
  5  | 
  6  | // Each test describes the CORRECT behaviour, which the shop does not have today.
  7  | // test.fail() tells Playwright that the failure is expected. When a bug is fixed,
  8  | // its test starts passing and Playwright reports it: then remove test.fail().
  9  | test.describe('Known bugs', () => {
  10 |   // With an empty cart, the Checkout button should be disabled.
  11 |   test('BUG-001 an empty cart cannot be ordered', async ({
  12 |     loginPage,
  13 |     inventoryPage,
  14 |     cartPage,
  15 |   }) => {
  16 |     test.fail();
  17 |     await loginPage.open();
  18 |     await loginPage.login(users.standard);
  19 |     await inventoryPage.openCart();
  20 |     await expect(cartPage.items).toHaveCount(0);
  21 |     await expect(cartPage.checkoutButton).toBeDisabled();
  22 |   });
  23 | 
  24 |   // After "Reset App State", the product button should say "Add to cart" again.
  25 |   test('BUG-002 "Reset App State" also resets the product buttons', async ({
  26 |     loginPage,
  27 |     inventoryPage,
  28 |   }) => {
  29 |     test.fail();
  30 |     await loginPage.open();
  31 |     await loginPage.login(users.standard);
  32 |     await inventoryPage.addToCart(products[0].name);
  33 |     await inventoryPage.resetAppState();
  34 |     await expect(inventoryPage.cartBadge).toBeHidden();
> 35 |     await expect(inventoryPage.item(products[0].name).getByRole('button').last()).toHaveText(
     |                                                                                   ^ Error: expect(locator).toHaveText(expected) failed
  36 |       'Add to cart',
  37 |     );
  38 |   });
  39 | 
  40 |   // Each name should go into its own field (today the last name goes into the first name).
  41 |   test('BUG-003 last name can be typed at checkout (problem_user)', async ({
  42 |     loginPage,
  43 |     inventoryPage,
  44 |     cartPage,
  45 |     checkoutPage,
  46 |   }) => {
  47 |     test.fail();
  48 |     await loginPage.open();
  49 |     await loginPage.login(users.problem);
  50 |     await inventoryPage.openCart();
  51 |     await cartPage.checkout();
  52 |     // Type in each field directly: fillCustomer() would retype and hide the bug.
  53 |     await checkoutPage.firstName.fill(customer.firstName);
  54 |     await checkoutPage.lastName.fill(customer.lastName);
  55 |     await expect(checkoutPage.firstName).toHaveValue(customer.firstName);
  56 |     await expect(checkoutPage.lastName).toHaveValue(customer.lastName);
  57 |   });
  58 | 
  59 |   // Z to A should put the last product first (today the order does not change).
  60 |   test('BUG-004 products can be sorted (problem_user)', async ({ loginPage, inventoryPage }) => {
  61 |     test.fail();
  62 |     await loginPage.open();
  63 |     await loginPage.login(users.problem);
  64 |     await inventoryPage.sortBy('Name (Z to A)');
  65 |     await expect(inventoryPage.itemNames.first()).toHaveText(products.at(-1).name);
  66 |   });
  67 | });
  68 | 
```