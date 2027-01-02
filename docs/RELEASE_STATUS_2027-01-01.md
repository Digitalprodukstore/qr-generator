# QRnode Release Status — 1 January 2027

This is a dated operational addendum for the Static QR Generator Commercial Edition. It does not authorize production deployment, PR merge, or distribution.

## Current branch and Preview

- Repository: `Digitalprodukstore/qr-generator`.
- Working branch: `fix/qrnode-phase1-adoption-2026-11-02`.
- Latest verified branch commit: `4526f0325d438dd47be8763e8364012be898bf1d` — `build: compile Tailwind CSS and lock dependencies`.
- Vercel Preview deployment for that exact commit: `dpl_DMPa8rN8QM6g3SErD8auXwqrXWEF`, state **READY**.
- Preview URL: https://qr-generator-gbdofmc1t-risakil.vercel.app
- Production remains locked and untouched. No merge or promotion was performed.

## CI evidence

GitHub Actions run `53152257607` completed with all four jobs successful:

- `qrnode-phase1-static-checks`: PASS.
- `static-checks`: PASS.
- `admin-auth-tests`: PASS.
- `browser-qr-scan`: PASS.

The browser job verified:
- Locked dependency installation and `npm audit --audit-level=high` (zero findings at that run's threshold).
- Local Tailwind CSS compilation and generated stylesheet checks.
- Buyer-only runtime lockfile generation and `npm ci`; the runtime lockfile contains `@neondatabase/serverless@1.2.1` and excludes Tailwind build tooling and `dlv`.
- Chromium QR decoding and 2048×2048 PNG/SVG export for square, rounded, and dots patterns.
- Premium Design Studio presets, manual contrast updates, save/load/delete project round-trip, and sponsor URL validation.
- Responsive viewport checks at 320×740, 375×812, 430×932, 768×1024, and 1024×768, with no horizontal overflow or clipped primary QR controls.
- Generated CSS/lockfile commit step: PASS. It rebased, restored generated files, and pushed commit `4526f0325d438dd47be8763e8364012be898bf1d`.

These are automated CI/browser checks. They do not establish physical-device camera acceptance, buyer-owned installation, or complete legal clearance.

## Release blockers — still open

1. **Third-party rights/notice review:** resolve authoritative notice provenance for `dlv@1.1.3` in seller development dependencies, and finish exact rights/attribution/version review for the remotely loaded QR encoder, Google Fonts, and Material Symbols. Buyer dependency isolation does not clear external runtime asset rights or seller-side SBOM obligations.
2. **Seller details:** buyer-facing legal/contact/business placeholders remain in the template, including `support@example.com`, `Nama Bisnis Anda`, and WhatsApp replacement text. Accurate seller-controlled details must be supplied before seller publication or final listing screenshots. Do not fabricate these values.
3. **Physical-device QA:** real phone-camera scans and physical-device PNG/SVG download/share acceptance are NOT TESTED.
4. **Buyer-owned clean-room deployment:** NOT TESTED. Requires buyer-owned Vercel and Upstash resources and buyer-created credentials.
5. **Final ZIP:** NOT BUILT. The distribution manifest remains a candidate allowlist, not approval. Build only after prior gates close; then inspect paths, scan for secrets, extract cleanly, install, deploy to buyer Preview, and record checksum.
6. **Codester submission:** NOT READY. Final screenshots, demo access, listing/support/update fields, licence wording, and package checksum remain outstanding.

## Decision

**Current engineering CI and Preview deployment: PASS. Commercial release / Codester submission: NOT READY.**

Do not merge PR #5, promote or deploy Production, change Production configuration, run database migrations, or build/deliver the final ZIP while the release blockers above remain open. Production domain `https://qrnode.boothpro.my.id/` remains locked.


## Latest verified release evidence — 1 January 2027, HEAD e02ba7bac5e89a71d8468b6eaa30847752afe7b5

### Engineering checks on exact HEAD

All push and pull-request workflow runs associated with this exact HEAD completed successfully:
- QR Generator checks: all four jobs PASS (static checks, Phase 1 checks, Admin auth tests, browser QR regression).
- Phase 2 premium static checks: PASS.
- Phase 3 schema guard: PASS.
- Full Git History Secret Scan: PASS.
- CycloneDX SBOM generation: PASS.
- Buyer package preflight: PASS.

The browser workflow reported zero npm audit vulnerabilities at the run time and verified:
- 18 QR payload categories independently decode to their expected payloads.
- Square, rounded, and dots QR patterns independently decode.
- PNG and SVG exports work; 2048×2048 exports for all three patterns independently decode and preserve the SVG shape.
- Premium Design Studio five presets, manual contrast changes, save/load/delete project round-trip, and unsafe sponsor URL rejection.
- Five responsive viewports (320×740, 375×812, 430×932, 768×1024, 1024×768) without horizontal overflow or clipped primary QR controls.
- No uncaught browser JavaScript errors in the tested generator/export flows.
- Admin authentication suite passes its 25 assertions, including tampered/expired sessions, logout revocation, rate limiting and same-origin settings validation.

### Buyer package preparation

- New script: `scripts/verify-buyer-package.mjs`.
- New workflow: `.github/workflows/buyer-package-preflight.yml`.
- Preflight verifies 35 explicit candidate files, unique archive paths, local buyer README links, buyer-only runtime manifest/lockfile, seller-only exclusions, privacy disclosures, and third-party notice coverage. All checks PASS.
- New buyer-facing notice inventory: `docs/THIRD_PARTY_ASSET_NOTICES.md`, linked from the buyer README and included in the candidate allowlist.
- The buyer lockfile pins only `@neondatabase/serverless@1.2.1`; it excludes `dlv` and Tailwind build tooling. Seller root package manifests are excluded.
- **No ZIP was created.** Preflight is a dry-run candidate validator, not release approval or archive validation.

### Dependency and asset gate reclassification

The earlier `dlv@1.1.3` notice issue is **not a buyer-package redistribution blocker**: the seller root build manifest/lockfile and Tailwind toolchain are excluded from the candidate archive, and the exact buyer-only lockfile does not contain `dlv`. Keep it in the seller's internal development SBOM and review it if seller build dependencies change; do not invent a copyright notice or add it to buyer notices as though it were shipped.

The buyer notice inventory now records the upstream licensing and runtime status for qrcode-generator 1.4.4 (MIT), Geist (OFL-1.1), Inter (OFL-1.1), Material Symbols (Apache-2.0), compiled Tailwind CSS output (MIT), and the pinned Neon runtime package (MIT). The QR encoder and fonts remain remote, not bundled. Their exact live CDN responses are not pinned; the buyer must retain privacy disclosure and re-check remote references if changing/self-hosting assets. This inventory is not legal advice or a formal legal opinion.

### Current Preview

- Matching Preview deployment for this exact HEAD: **READY**.
- URL: https://qr-generator-lw8dsbuzj-risakil.vercel.app
- Production domain remains locked and untouched.

### Remaining release blockers

1. Physical-device acceptance: scan representative QR codes using real phone cameras and test downloaded PNG/SVG/share behavior on physical iOS and Android devices — **NOT TESTED**.
2. Buyer-owned Admin acceptance: deploy a clean buyer copy with buyer-owned Vercel and Upstash resources, then test Admin login, logout, expiry, rate limiting, shared settings persistence and cross-browser sync. Current seller Preview has no buyer-owned Upstash; its Admin settings endpoint returned 503 and persistence is therefore **NOT TESTED** in that environment.
3. Replace template seller/business/contact values with accurate details before public listing or publication. Do not use `support@example.com`, `Nama Bisnis Anda`, or WhatsApp replacement text as real details.
4. After gates 1–3 close, build the final archive from the approved allowlist, inspect archive paths, scan archive contents for secrets, extract to a clean directory, run buyer install, deploy buyer Preview, and record SHA-256 checksum. Final ZIP remains **NOT BUILT**.
5. Finalize Codester screenshots/demo, support/update/pricing fields and verify listing copy against the current selected Codester Regular/Extended licence terms.

**Decision: Engineering CI and Preview PASS; commercial release/Codester submission NOT READY.** PR #5 remains Draft/open/unmerged. Do not merge, promote, or touch Production `https://qrnode.boothpro.my.id/`.


## Deadline checkpoint — 2 January 2027

This checkpoint supersedes earlier HEAD/Preview references above where they differ. It records the latest verifiable state without changing release permissions.

### Latest exact-HEAD verification

- Working branch: `fix/qrnode-phase1-adoption-2026-11-02`.
- Latest verified code HEAD before this documentation checkpoint: `54c9080d8977f27fba5a34f018cca1a9515e9187`.
- Vercel Preview for that exact HEAD: `https://qr-generator-r3ee10i28-risakil.vercel.app`, state **READY** (per deployment verification recorded in PR #5).
- Push workflows on exact HEAD: **5/5 completed successfully** — QR Generator checks, Phase 2 premium checks, Phase 3 schema guard, Full Git History Secret Scan, CycloneDX SBOM.
- Pull-request workflows on exact HEAD: **4/4 completed successfully** — Phase 2, Phase 3, Full Git History Secret Scan, CycloneDX SBOM.
- QR Generator workflow: **4/4 jobs PASS**, including static checks, Phase 1 checks, Admin authentication tests, and browser QR regression.
- npm audit: **0 vulnerabilities reported at the time of that workflow run**. This is a time-specific result, not a permanent guarantee.

### Buyer-package preflight

- `scripts/verify-buyer-package.mjs` and `.github/workflows/buyer-package-preflight.yml` are present.
- Buyer package preflight run `53155995531` on package-content HEAD `e02ba7bac5e89a71d8468b6eaa30847752afe7b5`: **PASS**.
- Seven preflight checks passed for 35 candidate files, unique archive destinations, buyer README links, buyer-only runtime manifest/lockfile, seller-only exclusions, privacy disclosures, and third-party notice coverage.
- The only later change to package content was none; HEAD `54c9080` changed release-status documentation only. **No final ZIP has been created or approved.**

### Release gate decision as of 2 January 2027

| Gate | Status | What remains |
|---|---|---|
| Engineering CI / browser regression | **PASS** | Continue to rerun on any code change. |
| Vercel Preview deployment | **PASS** | Preview only; Production stays locked. |
| Buyer-package allowlist preflight | **PASS** | This is not an archive build or clean-room install. |
| Physical Android/iPhone camera + download/share acceptance | **NOT TESTED** | Must be tested on real devices; automated Chromium is not a substitute. |
| Buyer-owned Vercel + Upstash Admin acceptance | **NOT TESTED** | Buyer must provision own resources and credentials; seller Preview's missing Upstash causes settings API 503. |
| Seller/business contact placeholders | **BLOCKED** | Owner must provide approved public business name, support email, and WhatsApp contact; do not infer or fabricate. |
| Final ZIP / secret scan / clean extraction / install | **NOT BUILT** | Only after the above gates close; build from allowlist and record SHA-256. |
| Codester listing and handover | **NOT READY** | Requires final package, screenshots/demo, support/update/pricing details, and licence/listing consistency review. |

### Guardrails

PR #5 remains Draft/open/unmerged. Do not merge, promote, deploy Production, change Production configuration, run migrations, or distribute an archive. Production `https://qrnode.boothpro.my.id/` remains locked and untouched. A deadline does not waive real-device, buyer-owned-resource, seller-identity, or distribution-security acceptance.


## Seller contact details supplied — 2 January 2027

The seller supplied the following public-facing identity details for QRnode listing/support preparation:

- Seller / manager display name: **Digital Produk Store**.
- Support email: **Namachanel89@gmail.com** — explicitly temporary; replace with the permanent support address before final public listing if it changes.
- WhatsApp: **0881022062137** (international WhatsApp link format: `https://wa.me/62881022062137`).

Handling rules:
- These details are seller-owned contact information, not buyer deployment identity.
- Keep buyer-distributed `about.html`, `contact.html`, `privacy.html`, `terms.html`, and `disclaimer.html` as buyer-editable templates. Do not hard-code the seller's email or WhatsApp into the buyer package.
- The seller details may be used in seller-controlled Codester listing/support materials and seller-facing demo content after the seller confirms the final public email.
- This closes the missing-name and WhatsApp input items. The support-email item is **PARTIAL / TEMPORARY**, not final-publication approval.
