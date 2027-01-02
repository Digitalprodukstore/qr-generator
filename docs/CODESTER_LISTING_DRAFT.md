# QRnode — Codester Listing Draft (Seller Internal)

**Status:** DRAFT — NOT READY FOR SUBMISSION  
**Checkpoint:** 2 January 2027 — refreshed after exact-SHA GitHub/Vercel verification  
**Seller / author display name:** Digital Produk Store  
**Temporary support email:** Namachanel89@gmail.com — temporary; confirm permanent public contact before submission  
**WhatsApp:** 0881022062137  
**Working branch:** `fix/qrnode-phase1-adoption-2026-11-02`  
**Latest verified Preview before this listing refresh:** https://qr-generator-qnd405ly9-risakil.vercel.app (READY; exact branch HEAD `73044c6a10d1251ed7c59aaef9e8dbd3eeb54d78`; Preview only)  
**Production:** `https://qrnode.boothpro.my.id/` — LOCKED; do not alter or promote.

This document is seller-internal preparation material and must not be included in the buyer download package.

## 1. Marketplace fields — proposed

- **Item name:** QRnode — Static QR Code Generator with PNG/SVG Export
- **Category:** Scripts & Code; choose the closest available subcategory in the live author upload form. Do not describe this as a PHP script.
- **Short description (under 130 characters):** Create 18 types of static QR codes, customize designs, and export crisp PNG or SVG files in your browser.
- **Tags:** qr code, qr generator, static qr, png export, svg export, javascript, web app, qr design
- **Demo URL:** PENDING final demo-access and reviewer-access review. The current Preview may be used only if public access is intentionally approved; do not use or promote Production.
- **Video URL:** Optional; not provided.
- **Price:** PENDING seller decision.
- **Development time:** PENDING; enter a truthful estimate of actual development hours, not installation time.
- **Support period / updates:** PENDING seller decision. Do not promise an unapproved duration.
- **Public support email:** Current email is temporary; confirm before publication.

## 2. Full description draft (English)

### Create and customize static QR codes in your browser

QRnode is a browser-first static QR code generator for individuals, creators, and businesses that need a straightforward way to create, customize, and export QR codes. It includes 18 static QR data categories, a responsive Indonesian/English interface, and PNG/SVG export.

Choose a QR category, enter and validate the required information, customize the visual style, review the result, and export the generated code. QR generation for the public generator flow runs in the browser.

### Key features

- 18 static QR categories across common personal, communication, business, and marketing/event use cases.
- Category-specific input and payload validation.
- PNG and SVG export.
- Custom colors, gradients, logo placement, and design presets.
- Premium Design Studio with contrast controls.
- Indonesian and English interfaces.
- Responsive layouts for mobile, tablet, and desktop browsers.
- Up to eight recent projects stored locally in the same browser.
- Optional protected Admin area for shared QR-type settings when the buyer configures their own Vercel and Upstash Redis services.
- Buyer installation documentation and third-party notices.

### Important scope notes

This is the Static QR Edition, supplied on an AS-IS basis. It does not provide Dynamic QR management, editable redirects, redirect resolution, campaign analytics, cloud-synchronized projects, or active Google AdSense integration. A static QR code cannot have its destination edited after creation; create a new code if its content changes. Recent projects are stored locally in the current browser/device and are not automatically synchronized.

The optional Admin feature requires the buyer's own Vercel deployment and Upstash Redis configuration. Shared Admin settings are not available until those buyer-owned services and environment variables are configured. The seller's hosting, database, domain, credentials, and subscriptions are not included.

### Technical requirements

- Node.js 20 or newer and npm for installation and local tooling.
- A Vercel account/project for serverless Admin endpoints.
- An Upstash Redis database for Admin sessions, login rate limiting, and shared settings.
- Optional Neon PostgreSQL only if the buyer wants to use the database-health probe; it is not required for static QR generation or Admin settings storage.
- A modern browser with JavaScript enabled.

### Included documentation

The intended buyer package includes an English buyer README, installation guide, Admin settings setup, feature matrix, handover checklist, application licence notice, and third-party asset/runtime notices. Final English proofread and exact archive review are still pending.

### Licence

The seller-approved model is non-exclusive. The buyer receives only the permissions under the Codester Regular or Extended licence actually purchased and current Codester terms. The seller retains ownership of original application IP to the extent owned/licensable by the seller. Buyers may not resell the item as-is under either licence. The Regular licence covers one project; the Extended licence covers multiple projects and may allow source distribution as part of a larger project. Neither licence permits resale of the item as-is. Verify current marketplace wording at submission.

## 3. Codester upload assets and fields

The current official Codester upload guide specifies:
- Main download: ZIP containing the item and documentation.
- Preview image: **800 × 400 px**.
- Icon: **200 × 200 px**; use a designed icon, not a raw screenshot.
- Screenshot archive: ZIP containing **3–9 JPG/PNG screenshots**.
- Product name, short description (up to 130 characters), full description, truthful development time, category/attributes, tags, and price.
- Live demo URL.
- YouTube video URL is optional.
- Item and documentation should be in English.

None of the final preview/icon/screenshot assets have been created or approved yet. The buyer ZIP is not built.

## 4. Latest engineering and Preview evidence

- Latest verified application-code/tested HEAD remains `54c9080d8977f27fba5a34f018cca1a9515e9187`; subsequent work is release documentation only.
- Documentation HEAD `73044c6a10d1251ed7c59aaef9e8dbd3eeb54d78`: Vercel Preview **READY**, exact branch/SHA match.
- Public Preview route smoke checks: **10/10 HTTP 200** (Indonesian/English generator, About, Contact, Privacy, Terms, Disclaimer, FAQ, Tutorial, Use Cases).
- GitHub Actions for HEAD `73044c6`: **6/6 push workflows PASS** and **4/4 pull-request workflows PASS**. QR Generator checks include locked dependency install, npm high/critical audit gate, local Tailwind compile, buyer-only lockfile install, independent QR decoding, Premium Design Studio, and responsive phone/tablet viewport tests.
- Buyer package preflight: **PASS** for 35 explicit candidate files, buyer-only runtime manifest/lockfile, README links, privacy disclosure, third-party notices, and seller-only exclusions.
- Browser automation tests are not physical-device tests. Real iPhone/Android camera scan, mobile browser export/share, and buyer-owned Vercel + Upstash clean-room acceptance remain NOT TESTED.
- The browser job generated no extra commit because CSS and lockfiles were already in sync.
- Seller-internal listing file is excluded from the buyer ZIP allowlist.

These checks do not substitute for physical-device acceptance, buyer-owned clean-room deployment, final archive validation, legal review, or marketplace approval.

## 5. Release blockers — do not submit yet

1. Physical iPhone and Android device acceptance — **NOT TESTED**.
2. Buyer-owned clean-room install and Preview/Admin acceptance using buyer-owned Vercel + Upstash — **NOT TESTED**.
3. Seller support email remains temporary — confirm permanent public address.
4. Final buyer ZIP — **NOT BUILT**. After release gates close, build from explicit allowlist, extract, install, test, secret-scan, and record SHA-256.
5. Final archive dependency/notice review and remote runtime asset/privacy review — **PENDING**. Buyer runtime package excludes seller Tailwind/dlv build tooling; remote QR encoder and Google Fonts assets remain external and disclosed, not bundled.
6. Demo URL and reviewer access review — **PENDING**.
7. 800×400 preview image, 200×200 icon, and 3–9 professional screenshots — **NOT CREATED**.
8. Price, truthful development hours, support/update commitment, and optional video — **PENDING seller decision**.
9. Final English proofread and buyer package clean-room review — **PENDING**.
10. Codester author profile and submission-field review — **PENDING**.

**Release decision: Engineering CI and package preflight are green on the verified HEAD, and the Preview is READY. The product is NOT YET READY for sale/submission because physical-device, buyer-owned deployment, final archive, listing assets, seller decisions and final legal/third-party review are still open.**

## 6. Guardrails

- This document is seller-internal and excluded from the buyer ZIP allowlist.
- Keep PR #5 Draft/open/unmerged.
- Do not merge, promote, deploy to Production, change Production configuration, run database migrations, or create/deliver a final ZIP without separate explicit seller approval.
- Production domain `https://qrnode.boothpro.my.id/` remains locked and untouched.
