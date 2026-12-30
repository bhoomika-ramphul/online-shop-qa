# BUG-001: An order can be placed with an empty cart

| Severity | Priority | Status | How often |
| -------- | -------- | ------ | --------- |
| Major    | High     | Open   | Always    |

**Environment:** Shop version 3.0.0 (Sauce Labs public source code, run locally), Chromium, desktop 1100 x 700

**Account:** `standard_user`

**Precondition:** The user is logged in and the cart is empty.

## Steps to reproduce

1. Click the cart icon.
2. Click **Checkout**.
3. Enter a first name, a last name and a postal code, then click **Continue**.
4. Click **Finish**.

## Expected result

Checkout is not possible with an empty cart: the button is disabled, or a message asks the customer to add a product.

## Actual result

The overview shows no product and a total of **$0.00**. After **Finish**, the shop shows "Thank you for your order!".

![Screenshot of BUG-001](images/BUG-001.png)

## Impact

The shop records orders with nothing to deliver, and the customer believes an order is on its way.

**Automated test:** `BUG-001` in `tests/known-bugs.spec.js`
