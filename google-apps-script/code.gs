/**
 * Pushpika & Isuri – Engagement Night
 * Google Apps Script backend for RSVP + Wishes.
 *
 * Sheets "RSVP" and "Wishes" are created automatically (with styled headers)
 * the first time data arrives – or run setupSheets() once manually.
 */

const SPREADSHEET_ID = '1D1iSxycEf7g-HuWkfdCotiXfzkpKL4AuG2hzQhriW_Q';

const SHEETS = {
  RSVP: {
    name: 'RSVP',
    headers: ['Timestamp', 'Name', 'Phone', 'Attendance', 'Guests', 'Invited As'],
    row: function (p) {
      return [new Date(), p.name, p.phone, p.attendance, p.guests, p.invitedAs];
    },
    widths: [170, 220, 140, 130, 80, 220],
  },
  WISHES: {
    name: 'Wishes',
    headers: ['Timestamp', 'Name', 'Message', 'Invited As'],
    row: function (p) {
      return [new Date(), p.name, p.message, p.invitedAs];
    },
    widths: [170, 220, 500, 220],
  },
};

// ---------- Web app entry points ----------

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const payload = parsePayload_(e);
    let key = String(payload.sheet || '').toUpperCase();
    if (key === 'WISH') key = 'WISHES'; // backward compatibility

    const config = SHEETS[key];
    if (!config) {
      return jsonResponse_({ ok: false, error: 'Invalid sheet. Use RSVP or WISHES.' });
    }

    const clean = {};
    Object.keys(payload).forEach(function (k) {
      clean[k] = sanitize_(payload[k]);
    });

    const sheet = getOrCreateSheet_(config);
    sheet.appendRow(config.row(clean).map(function (v) { return v === undefined ? '' : v; }));

    return jsonResponse_({ ok: true });
  } catch (error) {
    return jsonResponse_({ ok: false, error: String(error && error.message ? error.message : error) });
  } finally {
    try { lock.releaseLock(); } catch (_e) {}
  }
}

function doGet() {
  return jsonResponse_({ ok: true, message: 'Pushpika & Isuri invitation endpoint is running.' });
}

/** Optional: run once from the Apps Script editor to create both sheets immediately. */
function setupSheets() {
  Object.keys(SHEETS).forEach(function (key) {
    getOrCreateSheet_(SHEETS[key]);
  });
}

// ---------- Helpers ----------

function getOrCreateSheet_(config) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(config.name);
  if (!sheet) {
    sheet = ss.insertSheet(config.name);
  }
  ensureHeaders_(sheet, config);
  return sheet;
}

function ensureHeaders_(sheet, config) {
  const headers = config.headers;
  const range = sheet.getRange(1, 1, 1, headers.length);
  const current = range.getValues()[0];
  const matches = headers.every(function (h, i) { return current[i] === h; });
  if (matches) return;

  if (sheet.getLastRow() > 0 && current.join('') !== '') {
    // Row 1 holds data or different headers: insert a fresh header row above it.
    sheet.insertRowBefore(1);
  }

  sheet.getRange(1, 1, 1, headers.length)
    .setValues([headers])
    .setFontWeight('bold')
    .setFontColor('#FAF4E7')
    .setBackground('#681F2B')
    .setHorizontalAlignment('center');
  sheet.setFrozenRows(1);

  config.widths.forEach(function (w, i) { sheet.setColumnWidth(i + 1, w); });
  sheet.getRange(2, 1, sheet.getMaxRows() - 1, 1).setNumberFormat('yyyy-mm-dd hh:mm:ss');
  if (config.name === 'Wishes') {
    sheet.getRange(2, 3, sheet.getMaxRows() - 1, 1).setWrap(true);
  }
}

/** Prevent spreadsheet formula injection and limit length. */
function sanitize_(value) {
  let s = String(value === undefined || value === null ? '' : value).trim().slice(0, 2000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  else if (/^0\d{6,}$/.test(s.replace(/\s/g, ''))) s = "'" + s; // keep leading zero of phone numbers
  return s;
}

function parsePayload_(e) {
  const params = e && e.parameter ? e.parameter : {};
  if (Object.keys(params).length > 0) return params;

  const contents = e && e.postData && e.postData.contents ? e.postData.contents : '';
  if (!contents) return {};

  try {
    return JSON.parse(contents);
  } catch (_err) {
    return parseQueryString_(contents);
  }
}

function parseQueryString_(query) {
  const out = {};
  String(query).split('&').forEach(function (part) {
    if (!part) return;
    const idx = part.indexOf('=');
    const rawKey = idx >= 0 ? part.slice(0, idx) : part;
    const rawValue = idx >= 0 ? part.slice(idx + 1) : '';
    out[decodeURIComponent(rawKey.replace(/\+/g, ' '))] = decodeURIComponent(rawValue.replace(/\+/g, ' '));
  });
  return out;
}

function jsonResponse_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
