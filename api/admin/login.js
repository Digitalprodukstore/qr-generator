const crypto = require('node:crypto');
const { fetchRedisJson } = require('../_redisFetch');
const {
  sendJson, secretsConfigured, constantTimeEqual, issueSessionCookie
} = require('../_adminAuth');
const { checkAdminLoginRateLimit } = require('../_adminRateLimit');

const CREDENTIAL_KEY = 'qr-admin:credentials:v1';
const AUTH_VERSION_KEY = 'qr-admin:auth-version:v1';
const MAX_LOGIN_BODY_BYTES = 4096;

async function readStoredCredentials() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error('STORE_UNAVAILABLE');

  const endpoint = url.replace(/\/+$/, '') + '/pipeline';
  const { response, payload } = await fetchRedisJson(endpoint, {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + token,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify([
      ['GET', CREDENTIAL_KEY],
      ['GET', AUTH_VERSION_KEY]
    ])
  });

  if (
    !response.ok ||
    !Array.isArray(payload) ||
    payload.length !== 2 ||
    payload.some(item => !item || item.error)
  ) {
    throw new Error('STORE_UNAVAILABLE');
  }

  const raw = payload[0].result;
  const version = payload[1].result;
  if (!raw) return { record: null, migrated: Boolean(version) };

  try {
    const record = JSON.parse(raw);
    if (!record || typeof record !== 'object' || Array.isArray(record)) {
      throw new Error('INVALID_CREDENTIAL_RECORD');
    }
    return { record, migrated: Boolean(version) };
  } catch {
    throw new Error('STORE_UNAVAILABLE');
  }
}

function verifyHash(value, record) {
  if (
    !record ||
    typeof record.salt !== 'string' ||
    typeof record.hash !== 'string' ||
    !/^[a-f0-9]{32,128}$/i.test(record.salt) ||
    !/^[a-f0-9]{128}$/i.test(record.hash)
  ) {
    return false;
  }

  try {
    const actual = crypto.scryptSync(value, record.salt, 64);
    const expected = Buffer.from(record.hash, 'hex');
    return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Method tidak diizinkan.', code: 'METHOD_NOT_ALLOWED' });
  }

  if (!secretsConfigured()) {
    return sendJson(res, 503, {
      error: 'Autentikasi Admin belum dikonfigurasi di environment server.',
      code: 'AUTH_SECRETS_MISSING'
    });
  }

  const contentType = String(req.headers['content-type'] || '').toLowerCase();
  if (!/^application\/json(?:\s*;|$)/i.test(contentType)) {
    return sendJson(res, 415, {
      error: 'Gunakan Content-Type application/json.',
      code: 'UNSUPPORTED_CONTENT_TYPE'
    });
  }

  const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body)
    ? req.body
    : null;
  if (!body) {
    return sendJson(res, 400, {
      error: 'Format permintaan login tidak valid.',
      code: 'INVALID_REQUEST_BODY'
    });
  }

  let bodyBytes;
  try {
    bodyBytes = Buffer.byteLength(JSON.stringify(body), 'utf8');
  } catch {
    return sendJson(res, 400, {
      error: 'Format permintaan login tidak valid.',
      code: 'INVALID_REQUEST_BODY'
    });
  }
  if (bodyBytes > MAX_LOGIN_BODY_BYTES) {
    return sendJson(res, 413, {
      error: 'Permintaan login terlalu besar.',
      code: 'REQUEST_TOO_LARGE'
    });
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const pin = typeof body.pin === 'string' ? body.pin.trim() : '';

  if (email.length > 254 || password.length > 1024 || pin.length > 128) {
    return sendJson(res, 400, {
      error: 'Format kredensial tidak valid.',
      code: 'INVALID_CREDENTIAL_FORMAT'
    });
  }

  const rateLimit = await checkAdminLoginRateLimit(req);
  if (rateLimit.error) {
    if (rateLimit.configured === false) {
      return sendJson(res, 503, {
        error: 'Perlindungan percobaan login belum dikonfigurasi. Tambahkan UPSTASH_REDIS_REST_URL dan UPSTASH_REDIS_REST_TOKEN di Vercel Preview, lalu deploy ulang Preview.',
        code: 'RATE_LIMIT_NOT_CONFIGURED'
      });
    }
    return sendJson(res, 503, {
      error: 'Perlindungan percobaan login sementara tidak tersedia. Coba lagi beberapa saat. Jika berlanjut, periksa status Upstash Redis.',
      code: 'RATE_LIMIT_UNAVAILABLE'
    });
  }

  if (rateLimit.limited) {
    res.setHeader('Retry-After', String(10 * 60));
    return sendJson(res, 429, {
      authenticated: false,
      error: 'Terlalu banyak percobaan login. Coba lagi dalam 10 menit.',
      code: 'RATE_LIMITED'
    });
  }

  let stored;
  try {
    stored = await readStoredCredentials();
  } catch {
    return sendJson(res, 503, {
      authenticated: false,
      error: 'Penyimpanan akun Admin tidak tersedia. Periksa koneksi Upstash Redis di Vercel Preview.',
      code: 'CREDENTIAL_STORE_UNAVAILABLE'
    });
  }

  let valid = 0;
  if (stored.record) {
    const record = stored.record;
    const emailMatches = constantTimeEqual(email, typeof record.email === 'string' ? record.email : '');
    const passwordMatches = verifyHash(password, record.password);
    const pinMatches = verifyHash(pin, record.pin);
    valid = Number(emailMatches) & Number(passwordMatches) & Number(pinMatches);
  } else {
    if (stored.migrated) {
      return sendJson(res, 503, {
        authenticated: false,
        error: 'Data akun Admin tidak ditemukan. Pemulihan melalui pemilik instalasi diperlukan.',
        code: 'CREDENTIALS_MISSING'
      });
    }
    const emailMatches = constantTimeEqual(email, process.env.ADMIN_EMAIL.trim().toLowerCase());
    const passwordMatches = constantTimeEqual(password, process.env.ADMIN_PASSWORD);
    const pinMatches = constantTimeEqual(pin, process.env.ADMIN_PIN);
    valid = Number(emailMatches) & Number(passwordMatches) & Number(pinMatches);
  }

  if (!valid) {
    return sendJson(res, 401, {
      authenticated: false,
      error: 'Email, kata sandi, atau PIN tidak sesuai.',
      code: 'INVALID_CREDENTIALS'
    });
  }

  try {
    await issueSessionCookie(res);
    return sendJson(res, 200, { authenticated: true });
  } catch {
    return sendJson(res, 503, {
      authenticated: false,
      error: 'Penyimpanan sesi Admin tidak tersedia. Login belum dapat dilakukan. Periksa Upstash Redis.',
      code: 'SESSION_STORE_UNAVAILABLE'
    });
  }
};
