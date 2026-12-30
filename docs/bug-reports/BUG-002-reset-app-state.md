# BUG-002: "Reset App State" empties the cart but the button still says "Remove"

| Severity | Priority | Status | How often |
| -------- | -------- | ------ | --------- |
| Minor    | Low      | Open   | Always    |

**Environment:** Shop version 3.0.0 (Sauce Labs public source code, run locally), Chromium, desktop 1100 x 700

**Account:** `standard_user`

**Precondition:** The user is logged in and is on the product page.

## Steps to reproduce

1. Click **Add to cart** on "Sauce Labs Backpack".
2. Open the menu and click **Reset App State**.
3. Close the menu and look at the backpack.

## Expected result

The cart is empty and the button says **Add to cart** again.

## Actual result

The cart badge disappears, but the button still says **Remove**. It is correct again after the page is reloaded.

![Screenshot of BUG-002](images/BUG-002.png)

## Impact

The customer thinks the product is still in the cart. Reloading the page is a way around it.

**Automated test:** `BUG-002` in `tests/known-bugs.spec.js`
