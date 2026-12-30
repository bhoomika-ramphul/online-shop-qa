# Online shop QA

QA project on a demo online shop, from the test plan to automated tests: **36 test cases**, **5 bug reports**, a **Playwright** suite that runs on Chrome, Firefox, Safari (WebKit) and mobile, and **Postman** API tests.

**Shop under test:** [Sauce Demo](https://www.saucedemo.com), a public site made by Sauce Labs for testing practice.

**API under test:** [DummyJSON](https://dummyjson.com), a free fake shop API (login, products, carts). Sauce Demo has no public API.

## What is inside

| Document                         | Content                                        |
| -------------------------------- | ---------------------------------------------- |
| [Test plan](docs/test-plan.md)   | Scope, risks, priorities, entry and exit rules |
| [Test cases](docs/test-cases.md) | 36 cases, all automated, with the same IDs     |
| [Bug reports](docs/bug-reports)  | 5 bugs with steps, evidence and impact         |
| [Automated tests](tests)         | Login, products, cart, checkout and known bugs |
| [API tests](api)                 | Postman collection: login, products, cart      |

## Bugs found

| ID                                                       | Title                                            | Severity |
| -------------------------------------------------------- | ------------------------------------------------ | -------- |
| [BUG-001](docs/bug-reports/BUG-001-empty-cart-order.md)  | An order can be placed with an empty cart        | Major    |
| [BUG-002](docs/bug-reports/BUG-002-reset-app-state.md)   | "Reset App State" does not reset the button      | Minor    |
| [BUG-003](docs/bug-reports/BUG-003-last-name-field.md)   | The last name is typed into the first name field | Critical |
| [BUG-004](docs/bug-reports/BUG-004-sorting.md)           | Sorting the products does nothing                | Major    |
| [BUG-005](docs/bug-reports/BUG-005-negative-quantity.md) | The API accepts a negative quantity in a cart    | Major    |

BUG-003 and BUG-004 appear with `problem_user`, an account that Sauce Labs breaks on purpose for practice. BUG-001 and BUG-002 appear with the normal account. BUG-005 was found by the API tests.

## Run the tests

You need [Node.js](https://nodejs.org) 20 or later.

```bash
npm install
npx playwright install chromium firefox webkit
npm test
```

| Command              | What it does                               |
| -------------------- | ------------------------------------------ |
| `npm test`           | Runs everything, on 3 browsers and mobile  |
| `npm run test:smoke` | Runs only the 4 critical tests             |
| `npm run test:api`   | Runs the Postman API tests with Newman     |
| `npm run test:ui`    | Opens Playwright's window to follow a test |
| `npm run report`     | Opens the last HTML report                 |
| `npm run lint`       | Checks the code quality                    |

To open the API tests in Postman: **Import** the file `api/online-shop.postman_collection.json`, then **Run collection**.

The 4 known shop bugs are marked as expected failures, so the suite passes while they are open. When one is fixed, its test reports it. The API bug test does the same in its own way: it checks that BUG-005 is still there, and fails when it is fixed.

## How the code is organised

```text
data/       test data: users, products, customer
pages/      page objects: one file per page of the shop
fixtures/   gives the page objects to each test
tests/      the tests, one file per feature
api/        the Postman collection for the API tests
docs/       test plan, test cases, bug reports
.github/    runs the tests on GitHub at each push
```

If a button changes in the shop, only its file in `pages/` needs an update, not every test.

## Author

[**Bhoomika Ramphul**](https://www.linkedin.com/in/bhoomika-ramphul/), Software QA engineer
