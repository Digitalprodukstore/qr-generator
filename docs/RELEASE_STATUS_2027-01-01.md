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
