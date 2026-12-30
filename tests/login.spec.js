import { test, expect } from '../fixtures/test.js';
import { users } from '../data/users.js';

test.describe('Login', () => {
  // Before each test: open the login page.
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  // A good user and password must open the product page with the 6 products.
  test('TC-LOG-01 valid user reaches the product page @smoke', async ({
    page,
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.login(users.standard);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.items).toHaveCount(6);
  });

  // Bad logins: each one must show its error message and stay on the login page.
  const refusedLogins = [
    {
      id: 'TC-LOG-02',
      name: 'locked-out user',
      user: users.lockedOut,
      message: 'Sorry, this user has been locked out.',
    },
    {
      id: 'TC-LOG-03',
      name: 'wrong password',
      user: { ...users.standard, password: 'wrong_password' },
      message: 'Username and password do not match any user in this service',
    },
    {
      id: 'TC-LOG-04',
      name: 'empty username',
      user: { ...users.standard, username: '' },
      message: 'Username is required',
    },
    {
      id: 'TC-LOG-05',
      name: 'empty password',
      user: { ...users.standard, password: '' },
      message: 'Password is required',
    },
  ];

  // One test is created for each bad login in the list above.
  for (const { id, name, user, message } of refusedLogins) {
    test(`${id} ${name} is refused with a clear message`, async ({ page, loginPage }) => {
      await loginPage.login(user);
      await expect(loginPage.error).toContainText(message);
      await expect(page).not.toHaveURL(/inventory/);
    });
  }

  // Going straight to the product page without logging in must be blocked.
  test('TC-LOG-06 product page is protected when logged out', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');
    await expect(loginPage.error).toContainText('when you are logged in');
    await expect(loginPage.loginButton).toBeVisible();
  });

  // After logout, the user is back on the login page and cannot come back in.
  test('TC-LOG-07 logout closes the session', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(users.standard);
    await inventoryPage.logout();
    await expect(loginPage.loginButton).toBeVisible();

    // Try to open the product page again: it must be refused.
    await page.goto('/inventory.html');
    await expect(loginPage.error).toBeVisible();
  });
});
