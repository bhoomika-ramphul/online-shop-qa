# Test plan: online shop

## 1. Goal

Check that a customer can log in, find a product and place an order without a blocking problem.

**Application under test:** [Sauce Demo](https://www.saucedemo.com), a public demo shop made by Sauce Labs for testing practice.

**API under test:** [DummyJSON](https://dummyjson.com), a free fake shop API (login, products, carts). Sauce Demo has no public API, so the API tests use this one.

## 2. Scope

| In scope                   | Out of scope                                    |
| -------------------------- | ----------------------------------------------- |
| Login and logout           | Real payment (the shop has none)                |
| Product list and sorting   | Load and performance tests                      |
| Cart                       | Security tests                                  |
| Checkout and order total   | The "Dynamic Catalog" pages and the PDF receipt |
| Chrome, Firefox and Safari | Safari on iPhone                                |
| Mobile (Chrome)            |                                                 |
| API: login, products, cart | Saving data through the API (it is only faked)  |

## 3. Risks and priorities

| Risk                               | Impact                      | Priority | Covered by           |
| ---------------------------------- | --------------------------- | -------- | -------------------- |
| A customer cannot order            | Lost sales                  | High     | TC-CHK-01, TC-CRT-01 |
| The total is wrong                 | Money and trust             | High     | TC-CHK-02            |
| A customer cannot log in           | No access to the shop       | High     | TC-LOG-01            |
| Pages open without a login         | Access to a private session | High     | TC-LOG-06, TC-LOG-07 |
| Products are badly sorted          | Harder to find a product    | Medium   | TC-INV-02 to 04      |
| The cart is lost after a reload    | Frustration, lost sales     | Medium   | TC-CRT-04            |
| An error message is not clear      | The customer is stuck       | Medium   | TC-LOG-02 to 05      |
| The API gives data without a login | Private data is exposed     | High     | TC-API-05            |
| The API accepts wrong cart data    | Wrong orders and totals     | High     | TC-API-13, 14        |

## 4. Approach

- **Smoke tests** (`@smoke`): 4 tests on the critical path, run first.
- **Regression tests:** all automated tests, on desktop and mobile.
- **API tests:** a Postman collection, run with Newman at each push. It checks status codes, error messages and the data returned.
- **Exploratory tests:** free sessions to find what the test cases do not cover. New defects become a bug report.
- **Known bugs:** each open bug has a test that describes the correct behaviour (`tests/known-bugs.spec.js`). It warns us when the bug is fixed. Postman cannot do this, so the API bug test checks that the bug is still there, and fails when it is fixed.

## 5. Environment and data

- **URL:** `https://www.saucedemo.com`, or another one with the `BASE_URL` variable
- **Browsers:** Chromium, Firefox and WebKit (Safari) on desktop, and Chromium with the Pixel 7 screen size
- **Accounts:** the demo users shown on the login page
- **API:** `https://dummyjson.com`, with its public demo user `emilys`
- **Customer data:** invented, no real person

## 6. Entry and exit criteria

**Start when:** the shop is online and the smoke tests pass.

**Stop when:**

- all high-priority test cases have been run
- no blocking or critical bug is open without a decision
- every failure has a bug report

## 7. Severity scale

| Severity | Meaning                                           |
| -------- | ------------------------------------------------- |
| Blocking | The shop cannot be used                           |
| Critical | A main function is broken, with no way around it  |
| Major    | A function is wrong, but there is a way around it |
| Minor    | Small problem, the customer can still do the task |
