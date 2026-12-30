# BUG-003: The last name is typed into the first name field

| Severity | Priority | Status | How often |
| -------- | -------- | ------ | --------- |
| Critical | High     | Open   | Always    |

**Environment:** Shop version 3.0.0 (Sauce Labs public source code, run locally), Chromium, desktop 1100 x 700

**Account:** `problem_user`

**Precondition:** The user is logged in.

## Steps to reproduce

1. Click the cart icon, then **Checkout**.
2. Type `Marie` in **First Name**.
3. Type `Test` in **Last Name**.
4. Type `33000` in **Zip/Postal Code**, then click **Continue**.

## Expected result

First Name shows `Marie`, Last Name shows `Test`, and the overview page opens.

## Actual result

Each letter typed in Last Name replaces the content of First Name, which ends with `t`. Last Name stays empty and the message "Last Name is required" appears.

![Screenshot of BUG-003](images/BUG-003.png)

## Impact

This customer cannot place any order, and there is no way around it.

**Automated test:** `BUG-003` in `tests/known-bugs.spec.js`
