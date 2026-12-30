# BUG-004: Sorting the products does nothing

| Severity | Priority | Status | How often |
| -------- | -------- | ------ | --------- |
| Major    | Medium   | Open   | Always    |

**Environment:** Shop version 3.0.0 (Sauce Labs public source code, run locally), Chromium, desktop 1100 x 700

**Account:** `problem_user`

**Precondition:** The user is logged in and is on the product page.

## Steps to reproduce

1. Open the sort menu.
2. Choose **Name (Z to A)**.

## Expected result

The products are sorted from Z to A, and the menu shows "Name (Z to A)".

## Actual result

The order does not change, and the menu still shows "Name (A to Z)".

![Screenshot of BUG-004](images/BUG-004.png)

## Impact

The customer has to look through the whole list. Seen on the same page: every product shows the same wrong picture, to be reported separately.

**Automated test:** `BUG-004` in `tests/known-bugs.spec.js`
