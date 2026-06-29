# Afritress Google Sheet Webhook

## Sheet headers (row 1)

```
Date | orderid | country | name | phone | city | product | quantity | sku | totalprice | currency | status
```

Tab name must be **`Sheet1`**.

Example row:

| Date | orderid | country | name | phone | city | product | quantity | sku | totalprice | currency | status |
|------|---------|---------|------|-------|------|----------|-----|------------|----------|--------|
| 01/05/2026 | afritress-20260501-a1b2c3 | Cameroun | Jean Dupont | +237670000000 | Douala | Kit 4 Boxers | 2 | AFR-BXB-7842 | 38000 | fcfa | *(empty)* |

Multiple items: `quantity` = `2/1`, `sku` = `AFR-BXB-7842/AFR-SRM-3917`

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
