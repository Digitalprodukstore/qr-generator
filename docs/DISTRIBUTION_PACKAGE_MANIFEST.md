# Codester Distribution Package Manifest — QRnode

Status: preparation manifest only — NOT APPROVED FOR DISTRIBUTION. Seller approved the non-exclusive application-licence model on 20 November 2026; the notice is recorded in `APPLICATION-LICENSE.md`. This does not close third-party rights, Codester listing, or QA gates. Do not publish or deliver the archive until every release gate in `PRE_SALE_AUDIT.md` is closed.

## Package identity

- Product: QRnode — Static QR Generator Commercial Edition
- Sale model: non-exclusive application-use licence through Codester; seller retains rights in original application IP to the extent owned or lawfully licensable. Buyer rights are governed by the purchased Codester Regular/Extended licence and marketplace terms.
- Seller-approved licence notice: `APPLICATION-LICENSE.md` (not an open-source licence and not a substitute for Codester terms).
- Source branch: `fix/qrnode-phase1-adoption-2026-11-02`
- Licence/documentation review starting commit: `5d8e1bdd71b22348bc2f4668cb5758c25282fb5f`. The current branch tip is the latest documentation commit; this is not a release build.
- Package version/commit: set only after security, dependency, licence, and buyer-install QA gates pass.
- Deployment: buyer-owned Vercel project; Preview only for seller QA. No seller production resources are transferred.

## Candidate include list

Include application files required for the buyer to build and deploy the current AS-IS product:

- `index.html`, `en/index.html`, and public content pages: `about.html`, `contact.html`, `disclaimer.html`, `faq.html`, `privacy.html`, `terms.html`, `tutorial.html`, `use-cases.html`.
- `robots.txt` and `sitemap.xml` (buyer must replace the `https://your-domain.example` sitemap placeholder with the buyer's own HTTPS domain before public launch).
- `admin-settings.js`.
- `qrnode-upgrade.js` (required: both Indonesian and English generator pages load this script for the 18 QR categories, payload validation, Design Studio, and export features).
- `api/_adminAuth.js`, `api/_adminRateLimit.js`, `api/_redisFetch.js`, `api/_sameOrigin.js`, and `api/admin/{database-health,login,logout,session,settings}.js` (the server-side Admin features required by this edition).
- `assets/tailwind.generated.css`.
- `distribution-staging/package.json` and the generated `distribution-staging/package-lock.json` as the buyer runtime manifest/lockfile (copy these to the ZIP root as `package.json` and `package-lock.json`).
- `assets/tailwind.generated.css` as the precompiled stylesheet. Do not include Tailwind build tooling in the buyer runtime package; the buyer does not need to rebuild CSS to deploy the delivered application.
- The root `package.json` and `package-lock.json` from the seller development environment are **not** included. Use the buyer-only manifest and lockfile from `distribution-staging/` instead. This keeps the `tailwindcss` build toolchain and transitive `dlv@1.1.3` out of the buyer dependency installation.
- `APPLICATION-LICENSE.md`.
- `vercel.json`, `.gitignore`.
- Buyer-facing documentation: use `docs/BUYER_README.md` as the root `README.md` in the ZIP, plus `docs/AS_IS_FEATURE_MATRIX.md`, `docs/BUYER_INSTALLATION_GUIDE.md`, `docs/BUYER_HANDOVER_CHECKLIST.md`, and `docs/GLOBAL_ADMIN_SETTINGS_SETUP.md`. Include third-party licence notices only after the complete SBOM and redistribution review establishes the exact required files.


## Candidate exclude list

Exclude from the buyer ZIP unless a documented technical reason requires otherwise:

- `.git/`, GitHub PR metadata, branches, commit history, and repository internals.
- `.github/workflows/` (CI configuration is seller development infrastructure, not needed to run the app).
- `scripts/`, `db/migrations/`, and `api/_dynamicQrValidation.js` (seller QA tooling and incomplete Dynamic QR groundwork are not part of the Static QR sale scope).
- `node_modules/`, npm caches, build caches, test output, browser binaries, temporary files, and logs.
- `.env`, `.env.*`, local environment files, secrets, API tokens, private keys, certificates, database dumps, and any credential-bearing files.
- Seller Vercel project metadata, seller-only environment configuration, account identifiers, deployment logs, and private operational records.
- Internal planning prompts, private audit work notes, pre-sale audit reports, security-distribution audit working papers, Codester listing drafts, ownership-transfer planning notes, and roadmap documents that describe unfinished Dynamic QR/analytics features; include only buyer-facing installation/handover instructions, the AS-IS feature matrix, Admin setup instructions, and the buyer-relevant third-party licence notices.
- Any seller-only screenshot, customer data, or personal information.
- Any file or asset whose commercial redistribution rights have not been verified.

## Mandatory substitutions and buyer setup

Before the release archive is created, verify that buyer-facing placeholders remain intentional:
- The generator's example destination `https://example.com/your-destination` is sample QR payload text only. Canonical and hreflang tags are intentionally omitted in the source until the buyer configures their own HTTPS domain; add matching tags to both language pages before public launch. Replace `https://your-domain.example` in the included `robots.txt` and `sitemap.xml` at the same time.
- Replace `support@example.com`, `Your Business`, `Your Sponsor Name`, and all other contact/legal/business placeholders during buyer installation.
- Buyers create their own Admin credentials, session secret, Upstash Redis, optional Neon database, Vercel project, and domain.
- No seller account, domain, secret, or hosted database is included.

## Packaging validation steps

1. Re-run and inspect the complete npm audit on the exact release candidate. The 1 January 2027 CI on commit `08675fab8e40ddcac07b909bc80c635ace1bbfb4` passed `npm audit --audit-level=high`; do not describe this as zero vulnerabilities or permanent upstream advisory resolution. Reassess any currently reported `picomatch` advisory and document a risk disposition.
2. Re-run full fetched-ref Git-history secret scan and current-tree scan on the exact release candidate; the 19 November Gitleaks workflow passed on the preceding code HEAD. Remediate historical exposed credentials by rotation/revocation if any are found. Never copy secret values into the report.
3. Complete transitive SBOM and licence-notice review, including CDN-hosted QR encoder, Google Fonts, and cdnjs assets.
4. Confirm seller rights for all original code, copy, graphics, logos, fonts, icons, and included assets.
5. Include `APPLICATION-LICENSE.md` in the candidate archive and verify its wording against the live Codester Regular/Extended terms and final listing. The seller approved the non-exclusive model, but the exact buyer grant is still controlled by the Codester licence purchased; do not promise copyright transfer or rights beyond Codester terms.
6. Reconcile the buyer ZIP allowlist against all HTML script/style/navigation references; in particular, retain `qrnode-upgrade.js`, which is required by both generator pages. Include only the five Admin API endpoints and shared helpers listed above; do not ship the unused Dynamic QR validation helper or unapplied migration. Copy `docs/BUYER_README.md` to the archive root as `README.md`; do not include the repository's seller-working README.
7. Confirm every link in the buyer-edition README resolves to a file included in the archive; do not ship seller-only audit, PR, pricing, or roadmap working documents.
8. Build the ZIP from an explicit allowlist, not by zipping the repository root.
9. Inspect archive listing for forbidden paths/patterns and scan archive contents for secrets.
10. Extract into a clean directory, run the documented install/build process, and deploy to a buyer-owned Vercel Preview with buyer-owned Upstash.
11. Complete the buyer acceptance checklist on desktop and mobile, including Admin login, session logout, rate limiting, settings persistence, PNG/SVG export, and all 18 QR types.
12. Record final package commit SHA, archive checksum, tested Node/npm versions, and test results.


## Current release evidence — 22 November 2026

- Exact development branch HEAD at this update: `8467ef7de47280c231bf37dc250cb0b319dcecc9`.
- All nine workflow runs associated with this exact SHA completed successfully: QR Generator checks, Phase 2, Phase 3 schema guard, Full Git History Secret Scan, and CycloneDX SBOM (including separate push and pull-request events).
- PR #5 remains open, Draft, and unmerged. Production domain `qrnode.boothpro.my.id` remains locked and untouched.
- The owner-approved non-exclusive application licence notice is included as `APPLICATION-LICENSE.md`. This does not clear third-party licence/notice obligations.
- No buyer ZIP has been built. The manifest remains a candidate allowlist, not distribution approval.
- Remaining blockers: authoritative `dlv@1.1.3` copyright/notice wording; final exact asset/licence/privacy review for Google Fonts, Material Symbols and cdnjs QR encoder; physical-device camera/export QA; buyer-owned clean install and Preview deployment; archive allowlist verification and secret scan; and final Codester listing/demo approval.
- The buyer privacy page was corrected on this branch to reflect current runtime assets: Google Fonts and cdnjs QR encoder are remote; Tailwind CSS is served from the locally compiled stylesheet, not Tailwind CDN. Buyers must still review and adapt the notice to their actual deployment and applicable legal requirements.

## Important limitations

- This manifest is not the final ZIP and does not certify that every listed file is legally distributable.
- Dynamic QR, redirect resolver, campaign analytics, cloud-synced projects, and active AdSense are not included.
- Do not add a conventional root `LICENSE` that could imply an open-source grant. Use `APPLICATION-LICENSE.md` for the seller-approved proprietary/non-exclusive model. Third-party notice requirements remain open pending final licence verification.


## Buyer runtime dependency isolation — 1 January 2027

A separate buyer runtime manifest has been added at `distribution-staging/package.json`. It pins only `@neondatabase/serverless@1.2.1`, the runtime package used by the optional Admin database-health probe. The buyer ZIP must copy this manifest and its generated lockfile to the archive root as `package.json` and `package-lock.json`. The already-compiled `assets/tailwind.generated.css` is included, so the buyer does not need the Tailwind build toolchain to deploy the delivered application. Exclude the seller root package manifest/lockfile, `tailwindcss`, and `dlv@1.1.3` from the buyer ZIP. The new CI gate runs `npm install --package-lock-only`, `npm ci`, and asserts that the buyer lockfile contains neither Tailwind nor dlv. This is a packaging isolation measure, not a claim that the seller development dependency is removed from the repository or that all third-party legal review is complete.
