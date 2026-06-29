/**
 * Afritress Google Apps Script — Order webhook (no secret required)
 *
 * Setup:
 * 1. Create a Google Sheet tab named "Sheet1" with this header row (row 1):
 *    Date | orderid | country | name | phone | city | product | quantity | sku | totalprice | currency | status
 * 2. Extensions > Apps Script > paste this file
 * 3. Deploy > New deployment > Web app
 *    - Execute as: Me (owner)
 *    - Who has access: Anyone
 * 4. Copy the deployment URL into backend env: SHEET_WEBHOOK_URL=<url>
 * 5. Set ENABLE_SHEET_WEBHOOK=true on the backend and redeploy
 */

const SHEET_NAME = 'Sheet1';

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: 'empty_body' });
    }

    var payload;
    try {
      payload = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      return jsonResponse({ ok: false, error: 'invalid_json' });
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    if (!sheet) {
      return jsonResponse({ ok: false, error: 'sheet_not_found', sheet: SHEET_NAME });
    }

    sheet.appendRow([
      payload.date || '',
      payload.orderid || payload.order_id || '',
      payload.country || '',
      payload.name || '',
      payload.phone || '',
      payload.city || '',
      payload.product || '',
      payload.quantity || '',
      payload.sku || '',
      payload.totalprice != null ? payload.totalprice : '',
      payload.currency || 'fcfa',
      payload.status != null ? payload.status : ''
    ]);

    return jsonResponse({
      ok: true,
      orderid: payload.orderid || payload.order_id || null
    });
  } catch (error) {
    Logger.log('Webhook error: ' + String(error));
    return jsonResponse({ ok: false, error: String(error) });
  }
}

function jsonResponse(body) {
  return ContentService
    .createTextOutput(JSON.stringify(body))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Run manually to verify the Sheet1 tab exists. */
function testSetup() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  if (sheet) {
    Logger.log('Sheet "' + SHEET_NAME + '" found. Rows: ' + sheet.getLastRow());
  } else {
    Logger.log('ERROR: Rename your tab to "' + SHEET_NAME + '" or update SHEET_NAME in Code.gs');
  }
}

/** Run manually to simulate one order row. */
function testAppendSampleRow() {
  var sample = {
    date: '01/05/2026',
    orderid: 'afritress-20260501-TEST01',
    country: 'Cameroun',
    name: 'Jean Dupont',
    phone: '+237670000000',
    city: 'Douala',
    product: 'Kit 4 Boxers Slip - Culotte en Fibre de Bambou',
    quantity: '2',
    sku: 'AFR-BXB-7842',
    totalprice: 38000,
    currency: 'fcfa',
    status: ''
  };

  var e = {
    postData: {
      contents: JSON.stringify(sample)
    }
  };

  var result = doPost(e);
  Logger.log(result.getContent());
}
