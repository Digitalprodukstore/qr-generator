#!/usr/bin/env node
/**
 * QRnode buyer-package preflight.
 *
 * Verifies the candidate explicit allowlist and buyer-only runtime manifest.
 * It intentionally does NOT create a ZIP or approve a release.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const files = [
  ['index.html', 'index.html'],
  ['en/index.html', 'en/index.html'],
  ['about.html', 'about.html'],
  ['contact.html', 'contact.html'],
  ['disclaimer.html', 'disclaimer.html'],
  ['faq.html', 'faq.html'],
  ['privacy.html', 'privacy.html'],
  ['terms.html', 'terms.html'],
  ['tutorial.html', 'tutorial.html'],
  ['use-cases.html', 'use-cases.html'],
  ['robots.txt', 'robots.txt'],
  ['sitemap.xml', 'sitemap.xml'],
  ['admin-settings.js', 'admin-settings.js'],
  ['qrnode-upgrade.js', 'qrnode-upgrade.js'],
  ['api/_adminAuth.js', 'api/_adminAuth.js'],
  ['api/_adminRateLimit.js', 'api/_adminRateLimit.js'],
  ['api/_redisFetch.js', 'api/_redisFetch.js'],
  ['api/_sameOrigin.js', 'api/_sameOrigin.js'],
  ['api/admin/database-health.js', 'api/admin/database-health.js'],
  ['api/admin/login.js', 'api/admin/login.js'],
  ['api/admin/logout.js', 'api/admin/logout.js'],
  ['api/admin/session.js', 'api/admin/session.js'],
  ['api/admin/settings.js', 'api/admin/settings.js'],
  ['distribution-staging/package.json', 'package.json'],
  ['distribution-staging/package-lock.json', 'package-lock.json'],
  ['assets/tailwind.generated.css', 'assets/tailwind.generated.css'],
  ['APPLICATION-LICENSE.md', 'APPLICATION-LICENSE.md'],
  ['vercel.json', 'vercel.json'],
  ['.gitignore', '.gitignore'],
  ['docs/BUYER_README.md', 'README.md'],
  ['docs/BUYER_INSTALLATION_GUIDE.md', 'docs/BUYER_INSTALLATION_GUIDE.md'],
  ['docs/BUYER_HANDOVER_CHECKLIST.md', 'docs/BUYER_HANDOVER_CHECKLIST.md'],
  ['docs/AS_IS_FEATURE_MATRIX.md', 'docs/AS_IS_FEATURE_MATRIX.md'],
  ['docs/GLOBAL_ADMIN_SETTINGS_SETUP.md', 'docs/GLOBAL_ADMIN_SETTINGS_SETUP.md'],
  ['docs/THIRD_PARTY_ASSET_NOTICES.md', 'docs/THIRD_PARTY_ASSET_NOTICES.md'],
];

const forbiddenPath = /(^|\/)(?:\.git|\.vercel|node_modules|\.env(?:\..*)?|\.npm|coverage|playwright-report|test-results)(?:\/|$)/i;
const failures = [];
const pass = message => console.log('PASS:', message);
const fail = message => failures.push(message);

for (const [source] of files) {
  if (path.isAbsolute(source) || source.split('/').includes('..') || forbiddenPath.test(source)) {
    fail('Unsafe candidate path: ' + source);
    continue;
  }
  const fullPath = path.join(root, source);
  try {
    const stat = fs.lstatSync(fullPath);
    if (!stat.isFile() || stat.isSymbolicLink()) fail('Candidate is not a regular file: ' + source);
    else if (stat.size === 0) fail('Candidate file is empty: ' + source);
  } catch {
    fail('Missing candidate file: ' + source);
  }
}
if (!failures.length) pass('all ' + files.length + ' explicit candidate files exist and are regular non-empty files');

const pkg = JSON.parse(fs.readFileSync(path.join(root, 'distribution-staging/package.json'), 'utf8'));
const lock = JSON.parse(fs.readFileSync(path.join(root, 'distribution-staging/package-lock.json'), 'utf8'));
if (pkg.dependencies?.['@neondatabase/serverless'] !== '1.2.1') fail('Buyer package must pin @neondatabase/serverless@1.2.1');
if (pkg.devDependencies || pkg.scripts) fail('Buyer package must not include seller build tooling or build scripts');
if (pkg.engines?.node !== '>=20') fail('Buyer package must require Node.js >=20');
const lockNames = Object.keys(lock.packages || {});
if (lockNames.some(name => /node_modules\/(?:dlv|tailwindcss)(?:\/|$)/.test(name))) {
  fail('Buyer lockfile unexpectedly includes dlv or Tailwind tooling');
}
if (lockNames.length !== 2 || !lock.packages?.['node_modules/@neondatabase/serverless']) {
  fail('Buyer lockfile package set differs from the expected root + pinned Neon runtime dependency');
}
if (lock.packages?.['node_modules/@neondatabase/serverless']?.version !== '1.2.1') {
  fail('Buyer lockfile Neon version does not match package.json');
}
if (!failures.some(item => item.includes('Buyer package') || item.includes('Buyer lockfile'))) {
  pass('buyer-only manifest/lockfile pins Neon 1.2.1 and excludes seller Tailwind/dlv dependencies');
}

const readme = fs.readFileSync(path.join(root, 'docs/BUYER_README.md'), 'utf8');
const links = [...readme.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)].map(match => match[1]);
for (const target of links) {
  if (/^[a-z]+:\/\//i.test(target) || target.startsWith('#')) continue;
  const cleanTarget = target.split('#')[0];
  if (!cleanTarget) continue;
  const mapped = cleanTarget === 'APPLICATION-LICENSE.md' ? 'APPLICATION-LICENSE.md' : cleanTarget;
  if (!files.some(([, destination]) => destination === mapped)) {
    fail('Buyer README links to a file outside the candidate allowlist: ' + target);
  }
}
if (!failures.some(item => item.includes('Buyer README'))) pass('buyer README local links resolve within the candidate allowlist');


const privacy = fs.readFileSync(path.join(root, 'privacy.html'), 'utf8');
if (!/Google Fonts/i.test(privacy) || !/cdnjs/i.test(privacy) || !/qrcode-generator/i.test(privacy)) {
  fail('Buyer privacy page must disclose remote Google Fonts and cdnjs QR encoder requests');
} else {
  pass('buyer privacy page discloses remote font and QR encoder providers');
}
for (const excluded of ['package.json', 'package-lock.json', 'docs/PRE_SALE_AUDIT.md', 'docs/THIRD_PARTY_RUNTIME_ASSET_REVIEW.md', 'db/migrations', 'api/_dynamicQrValidation.js']) {
  if (files.some(([source]) => source === excluded || source.startsWith(excluded + '/'))) {
    fail('Seller-only or out-of-scope path entered buyer allowlist: ' + excluded);
  }
}
if (!failures.some(item => item.includes('Seller-only'))) pass('seller development manifests, internal audits, and Dynamic QR groundwork are excluded');


const notices = fs.readFileSync(path.join(root, 'docs/THIRD_PARTY_ASSET_NOTICES.md'), 'utf8');
for (const required of ['Kazuhiko Arase', 'SIL Open Font License', 'Apache License, Version 2.0', 'Tailwind Labs, Inc.', 'Permission is hereby granted']) {
  if (!notices.includes(required)) fail('Third-party notices are missing required attribution/licence text: ' + required);
}
if (!failures.some(item => item.includes('Third-party notices'))) pass('buyer package includes the required third-party attribution inventory and Tailwind MIT notice text');

const destinations = new Set();
for (const [, destination] of files) {
  if (destinations.has(destination)) fail('Duplicate archive destination: ' + destination);
  destinations.add(destination);
}
if (!failures.some(item => item.includes('Duplicate'))) pass('archive destination paths are unique');

if (failures.length) {
  for (const message of failures) console.error('FAIL:', message);
  process.exit(1);
}

console.log('CANDIDATE ONLY — no ZIP was created; no release approval is implied.');
console.log('Candidate archive files:');
for (const [, destination] of files) console.log(' - ' + destination);
