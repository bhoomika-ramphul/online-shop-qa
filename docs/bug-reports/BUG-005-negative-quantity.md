# BUG-005: A cart accepts a negative quantity

| Severity | Priority | Status | How often |
| -------- | -------- | ------ | --------- |
| Major    | High     | Open   | Always    |

**Environment:** DummyJSON API (`https://dummyjson.com`), tested with Postman and Newman

**Account:** none needed

**Precondition:** None.

## Steps to reproduce

1. Send `POST https://dummyjson.com/carts/add` with this body:

   ```json
   {
     "userId": 1,
     "products": [{ "id": 1, "quantity": -2 }]
   }
   ```

2. Read the status code and the cart in the response.

## Expected result

The API refuses the request with status **400** and a message such as "Quantity must be at least 1". No cart is created.

## Actual result

The API answers **201 Created** and returns a cart with a quantity of **-2** and a total of **-$19.98**:

```json
{
  "products": [{ "id": 1, "price": 9.99, "quantity": -2, "total": -19.98 }],
  "total": -19.98,
  "totalQuantity": -2
}
```

(Response shortened: only the useful fields are shown.)

## Impact

A customer or a script could create an order with a negative total. The shop would then owe money to the customer, or the stock and the accounts would be wrong.

**Automated test:** `BUG-005` in the "Known bugs" folder of `api/online-shop.postman_collection.json`
