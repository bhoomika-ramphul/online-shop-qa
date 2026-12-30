# Test cases

All these cases are automated. The ID is in the test name, so each case can be found in the code and in the report.

**Common precondition (shop):** except for the login cases, the user is logged in as `standard_user`.

## Login (`tests/login.spec.js`)

| ID        | Steps                                  | Expected result                                        | Priority |
| --------- | -------------------------------------- | ------------------------------------------------------ | -------- |
| TC-LOG-01 | Log in with a valid user               | The product page opens with 6 products                 | High     |
| TC-LOG-02 | Log in with `locked_out_user`          | Message "Sorry, this user has been locked out."        | High     |
| TC-LOG-03 | Log in with a wrong password           | Message "Username and password do not match any user…" | High     |
| TC-LOG-04 | Log in with no username                | Message "Username is required"                         | Medium   |
| TC-LOG-05 | Log in with no password                | Message "Password is required"                         | Medium   |
| TC-LOG-06 | Open `/inventory.html` without a login | Back to the login page with a message                  | High     |
| TC-LOG-07 | Log out, then open `/inventory.html`   | The session is closed, access is refused               | High     |

## Products (`tests/inventory.spec.js`)

| ID        | Steps                         | Expected result                                | Priority |
| --------- | ----------------------------- | ---------------------------------------------- | -------- |
| TC-INV-01 | Open the product page         | 6 products, each with the right name and price | High     |
| TC-INV-02 | Sort by "Name (Z to A)"       | Names are in reverse order                     | Medium   |
| TC-INV-03 | Sort by "Price (low to high)" | Cheapest product first                         | Medium   |
| TC-INV-04 | Sort by "Price (high to low)" | Most expensive product first                   | Medium   |
| TC-INV-05 | Click a product name          | Same name and price as in the list             | Medium   |

## Cart (`tests/cart.spec.js`)

**Precondition:** the backpack and the bike light are in the cart.

| ID        | Steps                               | Expected result                            | Priority |
| --------- | ----------------------------------- | ------------------------------------------ | -------- |
| TC-CRT-01 | Open the cart                       | Both products are there, the badge shows 2 | High     |
| TC-CRT-02 | Remove a product from the list      | The badge shows 1                          | Medium   |
| TC-CRT-03 | Remove a product from the cart      | Only the other product is left             | Medium   |
| TC-CRT-04 | Open the cart, then reload the page | Both products are still there              | Medium   |

## Checkout (`tests/checkout.spec.js`)

**Precondition:** same two products, and the checkout form is open.

| ID        | Steps                              | Expected result                                   | Priority |
| --------- | ---------------------------------- | ------------------------------------------------- | -------- |
| TC-CHK-01 | Fill in the form, continue, finish | "Thank you for your order!" and the cart is empty | High     |
| TC-CHK-02 | Fill in the form, continue         | Item total $39.98, tax (8%) $3.20, total $43.18   | High     |
| TC-CHK-03 | Leave the first name empty         | Message "First Name is required"                  | Medium   |
| TC-CHK-04 | Leave the last name empty          | Message "Last Name is required"                   | Medium   |
| TC-CHK-05 | Leave the postal code empty        | Message "Postal Code is required"                 | Medium   |
| TC-CHK-06 | Click "Cancel"                     | Back to the cart, the products are still there    | Low      |

## API (`api/online-shop.postman_collection.json`)

**API under test:** [DummyJSON](https://dummyjson.com), with its public demo user `emilys`. Write requests are only simulated: nothing is saved.

| ID        | Request                                  | Expected result                                       | Priority |
| --------- | ---------------------------------------- | ----------------------------------------------------- | -------- |
| TC-API-01 | `POST /auth/login` with a valid user     | 200, a token and the right user                       | High     |
| TC-API-02 | `POST /auth/login` with a wrong password | 400, "Invalid credentials", no token                  | High     |
| TC-API-03 | `POST /auth/login` with an empty body    | 400, "Username and password required"                 | Medium   |
| TC-API-04 | `GET /auth/me` with the token            | 200, the user who logged in                           | High     |
| TC-API-05 | `GET /auth/me` without a token           | 401, "Access Token is required"                       | High     |
| TC-API-06 | `GET /products?limit=5`                  | 200, 5 products, each with an id, a title and a price | High     |
| TC-API-07 | `GET /products/{id}` (id from TC-API-06) | 200, the same product                                 | Medium   |
| TC-API-08 | `GET /products/99999`                    | 404, "Product with id '99999' not found"              | Medium   |
| TC-API-09 | `GET /products/search?q=phone`           | 200, each result has "phone" in its title or text     | Medium   |
| TC-API-10 | `GET /products/search?q=zzzzzz`          | 200, an empty list                                    | Low      |
| TC-API-11 | `GET /products/category/smartphones`     | 200, only smartphones                                 | Medium   |
| TC-API-12 | `GET /products?sortBy=price&order=asc`   | 200, prices from low to high                          | Medium   |
| TC-API-13 | `POST /carts/add` with 2 products        | 201, each line total and the cart total are right     | High     |
| TC-API-14 | `POST /carts/add` with no user           | 400, "User id is required"                            | Medium   |

Every request also checks that the response is JSON and arrives in less than 2 seconds.
