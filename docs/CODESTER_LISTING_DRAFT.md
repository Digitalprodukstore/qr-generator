# QRnode — Codester Listing Draft (Seller Internal)

**Status:** DRAFT — NOT READY FOR SUBMISSION  
**Checkpoint:** 2 January 2027 — refreshed after live GitHub/Vercel verification  
**Seller / author display name:** Digital Produk Store  
**Temporary support email:** Namachanel89@gmail.com — confirm before publication if it changes  
**WhatsApp:** 0881022062137  
**Working branch:** `fix/qrnode-phase1-adoption-2026-11-02`  
**Current Preview:** https://qr-generator-2pylhsf4p-risakil.vercel.app (READY; exact documentation HEAD `d6476e106815fbd90ec088e4ff021f10cabd1fb3`; Preview only)  
**Production:** `https://qrnode.boothpro.my.id/` — LOCKED; do not alter or promote.

This document is seller-internal preparation material and must not be included in the buyer download package.

## 1. Marketplace fields — proposed

- **Item name:** QRnode — Static QR Code Generator with PNG/SVG Export
- **Category:** Scripts & Code (select the closest currently available subcategory in the live author upload form; do not label this as a PHP script).
- **Short description (under 130 characters):** Create 18 types of static QR codes, customize designs, and export crisp PNG or SVG files in your browser.
- **Tags:** qr code, qr generator, static qr, png export, svg export, javascript, web app, qr design
- **Demo URL:** PENDING final demo-access review. The current Preview may be used only if it is publicly accessible and approved for reviewer/buyer demo use. Do not change or promote Production as part of this step.
- **Video URL:** Optional; not provided yet.
- **Price:** PENDING seller decision.
- **Development time:** PENDING; enter a truthful estimate of actual development hours, not installation time.
- **Support period / updates:** PENDING seller decision. Do not promise an unapproved duration.
- **Public support email:** Temporary email supplied above; confirm final publication address before submission.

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
- Optional protected Admin area for shared QR-type settings when the buyer configures their own Upstash Redis service.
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

The buyer package is intended to include the buyer README, installation guide, Admin settings setup, feature matrix, handover checklist, application licence notice, and third-party asset/runtime notices.

### Licence

The item is licensed under the buyer's selected Codester Regular or Extended licence. The seller retains ownership. Buyers may not resell the item as-is under either licence. Refer to Codester's current licence terms for permitted project use and source-file distribution.

## 3. Required listing assets and fields

Codester's current upload guide specifies:
- Main download as a ZIP containing the item and documentation.
- Preview image: **800 × 400 px**.
- Icon: **200 × 200 px**; use a designed icon rather than a raw screenshot.
- Screenshot archive: ZIP containing **3–9 JPG/PNG screenshots**.
- Product name, short description (up to 130 characters), full description, development time, category/attributes, tags, and price.
- Live demo URL.
- YouTube video URL is optional.

The upload guide states that the item and documentation should be in English. The buyer package must therefore have a complete English-facing documentation experience before submission; do not assume that Indonesian-only docs are sufficient.

## 4. Current engineering and Preview evidence

- Latest verified branch HEAD at this checkpoint: `d6476e106815fbd90ec088e4ff021f10cabd1fb3` (`docs: clean up AS-IS matrix status note`).
- Vercel Preview for the exact latest branch HEAD: **READY** — deployment `dpl_Cr4umMdk5mxLZ9aZuyZuXxyq4oT2`.
- Preview root, `/contact.html`, and `/privacy.html` returned HTTP 200 in smoke checks.
- Contact and legal pages intentionally retain buyer-editable business placeholders; seller details are not embedded into buyer templates.
- Application-code/tested HEAD: `54c9080d8977f27fba5a34f018cca1a9515e9187`.
- Latest push workflows associated with branch HEAD `d6476e1`: **6/6 completed successfully**, including QR Generator checks, Phase 2, Phase 3 schema guard, Full Git History Secret Scan, CycloneDX SBOM, and QRnode buyer package preflight. The exact application-code/tested HEAD remains `54c9080d8977f27fba5a34f018cca1a9515e9187`; later changes are release/listing documentation only.
- Buyer package preflight on package-content HEAD `e02ba7bac5e89a71d8468b6eaa30847752afe7b5`: PASS for 35 explicit candidate files. Latest branch run #6 also completed successfully.
- These checks do not substitute for physical-device acceptance, buyer-owned clean-room deployment, final archive validation, or marketplace approval.

## 5. Release blockers — do not submit yet

1. Physical iOS and Android device acceptance — **NOT TESTED**.
2. Buyer-owned clean-room installation and Admin acceptance with buyer-owned Vercel + Upstash — **NOT TESTED**.
3. Seller support email remains temporary — confirm final public address before publication.
4. Final buyer ZIP — **NOT BUILT**; build only after release gates close.
5. Archive extraction, secret scan, clean install, buyer Preview deployment, and SHA-256 checksum — **NOT TESTED**.
6. Demo URL selection and public reviewer access review — **PENDING**.
7. 800×400 preview image, 200×200 icon, and 3–9 clean product screenshots — **NOT CREATED / NOT ACCEPTED**.
8. Price, truthful development hours, support/update commitment, and optional video — **PENDING seller decision**.
9. Complete English buyer documentation review — **PENDING**.
10. Final third-party rights/notice and current Codester listing-field review — **PENDING**.

## 6. Guardrails

- This document is seller-internal and excluded from the buyer ZIP allowlist.
- Keep PR #5 Draft/open/unmerged.
- Do not merge, promote, deploy to Production, change Production configuration, run migrations, or create/deliver a final ZIP without separate explicit seller approval.
- Production domain `https://qrnode.boothpro.my.id/` remains locked and untouched.
