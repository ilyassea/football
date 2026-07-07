# Afritress Google Sheet Webhook

## Sheet headers (row 1)

```
Date | orderid | country | name | phone | city | product | quantity | sku | totalprice | currency | status
```

Tab name must be **`Sheet1`**.

Example row:

| Date | orderid | country | name | phone | city | product | quantity | sku | totalprice | currency | status |
|------|---------|---------|------|-------|------|----------|----------|-----|------------|----------|--------|
| 01/05/2026 | afr-20260501-a1b2c3 | Maroc | أحمد بنعلي | +212612345678 | الدار البيضاء | *(produit)* | 1 | AFR-SKU-0001 | 0 | dh | *(empty)* |

Multiple items: `quantity` = `2/1`, `sku` = `AFR-SKU-0001/AFR-SKU-0002`

## Setup

1. Paste headers in row 1 of tab **Sheet1**.
2. **Extensions → Apps Script** → paste `Code.gs`.
3. **Deploy → New deployment → Web app** (Execute as: Me, Access: Anyone).
4. Backend env:
   ```env
   SHEET_WEBHOOK_URL=https://script.google.com/macros/s/XXXX/exec
   ENABLE_SHEET_WEBHOOK=true
   ```
5. Redeploy backend. Re-deploy Apps Script if you change `Code.gs`.

No webhook secret required.
