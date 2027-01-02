const crypto = require('node:crypto');
const { fetchRedisJson } = require('../_redisFetch');
const {
  sendJson, secretsConfigured, constantTimeEqual, issueSessionCookie
} = require('../_adminAuth');

const CREDENTIAL_KEY = 'qr-admin:credentials:v1';
const AUTH_VERSION_KEY = 'qr-admin:auth-version:v1';
async function readStoredCredentials() {
  const url = process.env.UPSTASH_REDIS_REST_URL, token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error('STORE_UNAVAILABLE');
  const { response, payload } = await fetchRedisJson(url.replace(new RegExp('/+$'), '') + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }, body: JSON.stringify([['GET', CREDENTIAL_KEY], ['GET', AUTH_VERSION_KEY]]) });
  if (!response.ok || !Array.isArray(payload) || payload.some(item => item && item.error)) throw new Error('STORE_UNAVAILABLE');
  const raw = payload[0] && payload[0].result;
  const version = payload[1] && payload[1].result;
  if (!raw) return { record: null, migrated: Boolean(version) };
  try { return { record: JSON.parse(raw), migrated: Boolean(version) }; } catch { throw new Error('STORE_UNAVAILABLE'); }
}
function verifyHash(value, record) {
  if (!record || typeof record.salt !== 'string' || typeof record.hash !== 'string') return false;
  const actual = crypto.scryptSync(value, record.salt, 64);
  const expected = Buffer.from(record.hash, 'hex');
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
}

const { checkAdminLoginRateLimit } = require('../_adminRateLimit');

const MAX_LOGIN_BODY_BYTES = 4096;

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Method tidak diizinkan.' });
  }
  if (!secretsConfigured()) {
    return sendJson(res, 503, { error: 'Autentikasi Admin belum dikonfigurasi di environment server.' });
  }

  const contentType = String(req.headers['content-type'] || '').toLowerCase();
  if (!/^application\/json(?:\s*;|$)/i.test(contentType)) {
    return sendJson(res, 415, { error: 'Gunakan Content-Type application/json.' });
  }

  const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body)
    ? req.body
    : null;
  if (!body) {
    return sendJson(res, 400, { error: 'Format permintaan login tidak valid.' });
  }

  let bodyBytes;
  try {
    bodyBytes = Buffer.byteLength(JSON.stringify(body), 'utf8');
  } catch {
    return sendJson(res, 400, { error: 'Format permintaan login tidak valid.' });
  }
  if (bodyBytes > MAX_LOGIN_BODY_BYTES) {
    return sendJson(res, 413, { error: 'Permintaan login terlalu besar.' });
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const pin = typeof body.pin === 'string' ? body.pin.trim() : '';

  if (email.length > 254 || password.length > 1024 || pin.length > 128) {
    return sendJson(res, 400, { error: 'Format kredensial tidak valid.' });
  }

  const rateLimit = await checkAdminLoginRateLimit(req);
  if (rateLimit.error) {
    return sendJson(res, 503, { error: 'Perlindungan percobaan login belum tersedia. Coba lagi nanti.' });
  }
  if (rateLimit.limited) {
    res.setHeader('Retry-After', String(10 * 60));
    return sendJson(res, 429, { authenticated: false, error: 'Terlalu banyak percobaan login. Coba lagi dalam 10 menit.' });
  }

  // Evaluate each comparison before combining the results to avoid short-circuiting
  // the credential checks on the first mismatch.
  let stored;
  try { stored = await readStoredCredentials(); } catch { return sendJson(res, 503, { authenticated: false, error: 'Penyimpanan akun Admin tidak tersedia.' }); }
  let valid;
  if (stored.record) {
    stored = stored.record;
    const emailMatches = constantTimeEqual(email, stored.email);
    const passwordMatches = verifyHash(password, stored.password);
    const pinMatches = verifyHash(pin, stored.pin);
    valid = emailMatches & passwordMatches & pinMatches;
  } else {
    if (stored.migrated) return sendJson(res, 503, { authenticated: false, error: 'Data akun Admin tidak ditemukan. Pemulihan melalui pemilik instalasi diperlukan.' });
    const emailMatches = constantTimeEqual(email, process.env.ADMIN_EMAIL.trim().toLowerCase());
    const passwordMatches = constantTimeEqual(password, process.env.ADMIN_PASSWORD);
    const pinMatches = constantTimeEqual(pin, process.env.ADMIN_PIN);
    valid = emailMatches & passwordMatches & pinMatches;
  }

  if (!valid) return sendJson(res, 401, { authenticated: false, error: 'Email, kata sandi, atau PIN tidak sesuai.' });

  try {
    await issueSessionCookie(res);
    return sendJson(res, 200, { authenticated: true });
  } catch {
    return sendJson(res, 503, { authenticated: false, error: 'Penyimpanan sesi Admin tidak tersedia. Login belum dapat dilakukan.' });
  }
};
), '') + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }, body: JSON.stringify([['GET', CREDENTIAL_KEY], ['GET', AUTH_VERSION_KEY]]) });
  if (!response.ok || !Array.isArray(payload) || payload.some(item => item && item.error)) throw new Error('STORE_UNAVAILABLE');
  const raw = payload[0] && payload[0].result;
  const version = payload[1] && payload[1].result;
  if (!raw) return { record: null, migrated: Boolean(version) };
  try { return { record: JSON.parse(raw), migrated: Boolean(version) }; } catch { throw new Error('STORE_UNAVAILABLE'); }
}
function verifyHash(value, record) {
  if (!record || typeof record.salt !== 'string' || typeof record.hash !== 'string') return false;
  const actual = crypto.scryptSync(value, record.salt, 64);
  const expected = Buffer.from(record.hash, 'hex');
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
}

const { checkAdminLoginRateLimit } = require('../_adminRateLimit');

const MAX_LOGIN_BODY_BYTES = 4096;

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Method tidak diizinkan.' });
  }
  if (!secretsConfigured()) {
    return sendJson(res, 503, { error: 'Autentikasi Admin belum dikonfigurasi di environment server.' });
  }

  const contentType = String(req.headers['content-type'] || '').toLowerCase();
  if (!/^application\/json(?:\s*;|$)/i.test(contentType)) {
    return sendJson(res, 415, { error: 'Gunakan Content-Type application/json.' });
  }

  const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body)
    ? req.body
    : null;
  if (!body) {
    return sendJson(res, 400, { error: 'Format permintaan login tidak valid.' });
  }

  let bodyBytes;
  try {
    bodyBytes = Buffer.byteLength(JSON.stringify(body), 'utf8');
  } catch {
    return sendJson(res, 400, { error: 'Format permintaan login tidak valid.' });
  }
  if (bodyBytes > MAX_LOGIN_BODY_BYTES) {
    return sendJson(res, 413, { error: 'Permintaan login terlalu besar.' });
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const pin = typeof body.pin === 'string' ? body.pin.trim() : '';

  if (email.length > 254 || password.length > 1024 || pin.length > 128) {
    return sendJson(res, 400, { error: 'Format kredensial tidak valid.' });
  }

  const rateLimit = await checkAdminLoginRateLimit(req);
  if (rateLimit.error) {
    return sendJson(res, 503, { error: 'Perlindungan percobaan login belum tersedia. Coba lagi nanti.' });
  }
  if (rateLimit.limited) {
    res.setHeader('Retry-After', String(10 * 60));
    return sendJson(res, 429, { authenticated: false, error: 'Terlalu banyak percobaan login. Coba lagi dalam 10 menit.' });
  }

  // Evaluate each comparison before combining the results to avoid short-circuiting
  // the credential checks on the first mismatch.
  let stored;
  try { stored = await readStoredCredentials(); } catch { return sendJson(res, 503, { authenticated: false, error: 'Penyimpanan akun Admin tidak tersedia.' }); }
  let valid;
  if (stored.record) {
    stored = stored.record;
    const emailMatches = constantTimeEqual(email, stored.email);
    const passwordMatches = verifyHash(password, stored.password);
    const pinMatches = verifyHash(pin, stored.pin);
    valid = emailMatches & passwordMatches & pinMatches;
  } else {
    if (stored.migrated) return sendJson(res, 503, { authenticated: false, error: 'Data akun Admin tidak ditemukan. Pemulihan melalui pemilik instalasi diperlukan.' });
    const emailMatches = constantTimeEqual(email, process.env.ADMIN_EMAIL.trim().toLowerCase());
    const passwordMatches = constantTimeEqual(password, process.env.ADMIN_PASSWORD);
    const pinMatches = constantTimeEqual(pin, process.env.ADMIN_PIN);
    valid = emailMatches & passwordMatches & pinMatches;
  }

  if (!valid) return sendJson(res, 401, { authenticated: false, error: 'Email, kata sandi, atau PIN tidak sesuai.' });

  try {
    await issueSessionCookie(res);
    return sendJson(res, 200, { authenticated: true });
  } catch {
    return sendJson(res, 503, { authenticated: false, error: 'Penyimpanan sesi Admin tidak tersedia. Login belum dapat dilakukan.' });
  }
};
