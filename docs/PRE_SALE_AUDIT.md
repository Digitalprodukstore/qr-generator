# QRnode — Pre-Sale Audit

Audit date: 19 November 2026  
Reviewed branch HEAD: `cc7dcac753dc6007955dbf3c602230775c22d704`  
Preview: https://qr-generator-m7ibm14jz-risakil.vercel.app  
Scope: prepare the existing Static QR product for a transparent Codester sale. Preserve working features; no new application features are authorized.

## Guardrails

- Work only on `fix/qrnode-phase1-adoption-2026-11-02`.
- Preserve `baseline/qr-generator-v1-locked`.
- Keep PR #5 Draft, open, and unmerged.
- Do not merge, promote, deploy to Production, alter Production environment variables, or change the production domain.
- Do not apply database migrations, modify database resources, rotate secrets, or weaken deployment protection.
- Do not redesign or rewrite existing generator code.
- Do not claim a test passed without attributable evidence.

## Latest verified state

- PR #5 is Draft / open / unmerged and targets `lock/qr-studio-pro-premium-v3-2026-10-15`.
- Exact sale-branch HEAD: `cc7dcac753dc6007955dbf3c602230775c22d704`.
- Vercel reports the matching Preview deployment as READY. This confirms deployment readiness, not anonymous buyer access or production readiness.
- Latest QR Generator workflow run #410 (GitHub run `44542488658`) passed all jobs: static checks, Admin auth tests, QRnode Phase 1 static checks, and browser-QR tests.
- Browser workflow explicitly passed locked install, `npm audit --audit-level=high`, browser dependencies, Tailwind compilation, independent QR decoding, Premium Design Studio, and responsive phone/tablet viewport tests.
- Full Git History Secret Scan run #103 (`44542496294`) passed its Gitleaks scan of fetched repository refs/history.
- CycloneDX SBOM run #114 (`44542496312`) passed generation/validation and package licence/NOTICE text collection.
- Phase 2 run #537 (`44542496300`) and Phase 3 schema guard run #308 (`44542496207`) passed.
- These CI results are attributable to the exact HEAD above. They do not replace manual phone-camera testing or buyer-owned clean-room deployment acceptance.

## Product scope

Included sale scope is **QRnode — Static QR Generator Commercial Edition (AS-IS)**:
- 18 static QR categories and category-specific payload validation.
- PNG/SVG export, logo/color/gradient customization, presets, and Premium Design Studio.
- Indonesian and English interfaces.
- Browser-local recent projects.
- Optional server-protected Admin settings backed by buyer-owned Upstash Redis.

Explicit exclusions:
- Dynamic QR CRUD, redirect resolver, editable destinations, and campaign analytics.
- Cloud-synchronized project history.
- Active AdSense integration or guaranteed advertising revenue.
- Seller's domain, Vercel project, Upstash/Neon resources, credentials, subscriptions, and accounts.

## Current release gate matrix

| Gate | Current status | Evidence / remaining action |
|---|---|---|
| Static QR feature and payload coverage | PASS (CI) | 18 QR categories independently decoded in Chromium. |
| PNG/SVG and visual design | PASS (CI) | Browser workflow passed export, design studio and responsive tests. Real phone-camera and physical-device acceptance remains separate. |
| Static checks and Admin auth handlers | PASS (CI) | Latest QR Generator workflow #410. Live buyer-owned credentials and full logout/expiry acceptance remain outstanding. |
| npm high/critical audit gate | PASS (CI, 19 Nov) | `npm audit --audit-level=high` passed on exact HEAD. This does not mean zero vulnerabilities; re-run and inspect full audit output immediately before packaging. |
| Full fetched-ref Git history secret scan | PASS (CI) | Gitleaks workflow #103 passed. Does not cover unfetched forks, unreachable objects, local clones, or external accounts. |
| CycloneDX SBOM and package notice collection | PASS (CI) | Workflow #114 passed. Manual legal review and the unresolved `dlv@1.1.3` notice issue remain. |
| Phase 2 / Phase 3 static guards | PASS (CI) | Runs #537 and #308. |
| Preview deployment | READY | Matching SHA; public anonymous access has not been independently confirmed. |
| Third-party runtime assets | PARTIAL / RELEASE BLOCKER | QR encoder, Google Fonts and Material Symbols remain external CDN assets outside npm SBOM; complete rights, notice, version and privacy review required. |
| Application's own source licence | OWNER APPROVAL RECEIVED — NOTICE ADDED | Seller approved the non-exclusive model on 20 Nov 2026. `APPLICATION-LICENSE.md` records it; no open-source root `LICENSE` is added. Confirm listing copy and buyer rights against Codester's current Regular/Extended terms. |
| Final buyer ZIP | NOT BUILT | Build from explicit allowlist only after release gates close; scan archive and verify clean extraction/install. |
| Buyer-owned clean-room deployment | NOT TESTED | Requires buyer-owned Vercel and Upstash resources and acceptance. |
| Codester submission | NOT READY | Listing and screenshots are drafts; licence, package, demo access and final QA still need approval. |
| Production | LOCKED / NOT AUTHORIZED | `https://qrnode.boothpro.my.id/` must remain untouched. |

## Dependency advisory interpretation

The earlier `picomatch` audit failure is explained by the upstream GitHub advisory being withdrawn on 18 November 2026. The current lockfile still contains `picomatch@4.0.7` in development tooling; this was not upgraded. The exact 19 November CI audit threshold passed. Keep the lockfile unchanged unless a separate dependency review justifies a change, and re-check the official advisory before release. Do not suppress future audit findings or use `npm audit fix --force` / guessed overrides.

## Remaining release work — in order

1. Resolve the authoritative redistribution notice/copyright evidence for `dlv@1.1.3`, or safely remove/replace the package on an isolated branch and rerun the full CI/SBOM checks.
2. Complete the QR encoder, Google Fonts and Material Symbols external asset licence/attribution/privacy review. Decide whether any assets should be self-hosted; do not bundle them without verified rights and notices.
3. Seller approval for the non-exclusive application-licence model is received and recorded in `APPLICATION-LICENSE.md`. Before submission, confirm listing copy and handover wording against Codester's current Regular/Extended terms; no copyright assignment or exclusivity is implied.
4. Re-run full CI and inspect the complete npm audit/SBOM outputs against the exact release candidate.
5. Complete real phone-camera scans and physical-device export/share checks.
6. Complete Admin logout, session expiry, rate-limit and fail-closed acceptance on an isolated buyer-like Preview. Never request or expose credentials.
7. Verify public Preview access for intended testers without weakening deployment protection.
8. Build the ZIP from the manifest allowlist, exclude Git metadata/secrets/seller-only records, inspect the archive, scan it, extract cleanly, run documented installation/build, and verify all documentation links.
9. Complete buyer-owned Vercel + Upstash clean-room Preview deployment and acceptance.
10. Finalize original screenshots, demo access, listing copy, version/commit, archive checksum and Codester submission metadata.

## Sale decision

**Not ready to submit to Codester yet.** CI is materially healthier and the current browser workflow is green, but unresolved third-party redistribution evidence, external runtime assets, application licence approval, physical-device QA, final ZIP verification, and buyer-owned installation remain release blockers.


## Picomatch advisory status correction — 19 November 2026

The GitHub Advisory Database entry `GHSA-fc5q-39xc-vjpf` / `CVE-2026-112366` is now marked **Withdrawn**, with the advisory page stating it was withdrawn on 18 November 2026. The withdrawal reason references the upstream maintainer discussion; this is not a patched package release. The current lockfile still resolves `picomatch@4.0.7` in development tooling, but the advisory is no longer an active GitHub-reviewed advisory. The latest CI `npm audit --audit-level=high` step also passes on the reviewed HEAD.

Do not describe this as a code patch or claim that `picomatch@4.0.7` was upgraded. Keep the lockfile unchanged unless a separately reviewed dependency update is warranted. Re-check the official advisory before each release: https://github.com/advisories/GHSA-fc5q-39xc-vjpf


## Release evidence correction — current HEAD 7d5533b85265f3ac88eb5f0c0fd66672f4429c95 (19 November 2026)

The package rename changed `package.json` and the root package-lock metadata to `qrnode`; dependency versions and application runtime code were not intentionally changed. Current HEAD is `7d5533b85265f3ac88eb5f0c0fd66672f4429c95`.

On this HEAD, Secret Scan, Phase 2, Phase 3 and CycloneDX SBOM workflows have completed successfully. QR Generator browser workflow run `44544713051` remains in progress at the time of this audit. The locked install, `npm audit --audit-level=high`, browser dependency install and Tailwind compilation steps passed; Chromium installation, QR decode, Premium Design Studio, responsive viewports and the workflow's generated-CSS/lockfile commit step have not yet completed. The full browser test is therefore **PENDING**, not PASS.

`dlv@1.1.3` is declared MIT by npm metadata and the upstream version 1.1.3 `package.json`, but upstream has no standalone `LICENSE` file. Verify the actual published tarball's notice/copyright wording before preparing buyer-facing notices; do not invent attribution.

The earlier green browser workflow evidence on code HEAD `cc7dcac753dc6007955dbf3c602230775c22d704` remains valid for that exact commit only. It must not be represented as the completed result for current HEAD.


## Licence approval and current branch evidence — 21 November 2026

The seller approved the non-exclusive application-licence model on 20 November 2026. The repository now contains `APPLICATION-LICENSE.md`, and the buyer README and distribution manifest link/include it. This closes the owner-approval question for the licence model, but it does not close third-party asset rights or legal review of every bundled component.

Codester's current official licence page states:
- Regular: one project; personal/commercial use; no resale of the item as-is or as part of a project; no distribution of source files.
- Extended: multiple projects; personal/commercial use; source files may be distributed or sublicensed only as part of a larger project; neither licence permits resale of the item as-is.
- Codester states the seller retains ownership of the item.

Source: https://www.codester.com/info/licenses (checked 21 November 2026). Listing copy must not imply that buyers receive copyright ownership, can resell QRnode as-is, or can distribute its source outside the selected licence scope.

Latest reviewed branch tip at this audit: `68a98e494a12fa0fcd7bc363e0f88deed262f737`. PR #5 remains open, Draft, and unmerged. All nine workflow runs associated with the latest documentation/licence commits have completed successfully, including QR Generator checks, Phase 2, Phase 3, Full Git History Secret Scan and CycloneDX SBOM. These CI results do not close the manual physical-device, third-party notice, clean-room deployment or final archive gates.

The final ZIP remains NOT BUILT and Codester submission remains NOT READY.


## Current branch and release-gate refresh — 21 November 2026 (supersedes earlier HEAD references)

- Exact branch HEAD: `9d278d2213b09a5a2a66d2c726ac6159feb89108` (buyer installation guide domain instructions corrected).
- PR #5 remains **open / Draft / unmerged**, targeting `lock/qr-studio-pro-premium-v3-2026-10-15`.
- All nine GitHub Actions runs associated with this exact SHA completed successfully: QR Generator checks; Phase 2 checks; Phase 3 schema guard; Full Git History Secret Scan; and CycloneDX SBOM, including duplicate push/PR-triggered runs. This is exact-SHA CI evidence, not proof of zero vulnerabilities or complete legal clearance.
- The latest browser workflow is green on this SHA; nevertheless, hands-on physical phone-camera scans, buyer-owned clean-room install/deployment, and final archive validation remain outstanding.
- The candidate distribution manifest still says **NOT APPROVED FOR DISTRIBUTION**. No buyer ZIP has been built.
- The seller-approved non-exclusive application-use licence notice is present as `APPLICATION-LICENSE.md`. Codester's current official licence page was checked 21 November 2026: Regular covers one project and does not permit source-file distribution; Extended covers multiple projects and permits source files only as part of a larger project; neither permits resale as-is; Codester states the author retains ownership. Listing copy must remain within those boundaries. Source: https://www.codester.com/info/licenses.
- Remaining release blockers: authoritative `dlv@1.1.3` copyright/notice evidence; exact third-party runtime asset and privacy review (Google Fonts, Material Symbols, cdnjs QR encoder); physical-device acceptance; buyer-owned clean install/deployment; explicit-allowlist ZIP creation, archive inspection and secret scan; and final Codester listing/demo review.
- Production remains locked and untouched at `https://qrnode.boothpro.my.id/`. No merge, production deployment, production configuration change, database migration, or feature addition is authorized.

This section supersedes older branch-HEAD, CI-pending, and owner-licence-approval-pending statements in earlier dated audit entries. Those entries are retained as historical evidence for their respective commits.


## Release evidence refresh — 24 November 2026 (current branch snapshot)

This addendum supersedes older HEAD, Preview URL and CI status snapshots above; earlier entries remain historical records for their stated commits.

- Exact development branch HEAD remains `a41a29d7f599c568dea76385c6ea677753caaf09`.
- PR #5 remains **open / Draft / unmerged** and targets `lock/qr-studio-pro-premium-v3-2026-10-15`.
- All nine GitHub Actions runs attached to the exact HEAD completed successfully: QR Generator checks; Phase 2 checks; Phase 3 schema guard; Full Git History Secret Scan (push and pull_request); and CycloneDX SBOM (push and pull_request).
- The QR Generator workflow includes locked install, `npm audit --audit-level=high`, Tailwind CSS build, Chromium QR decoding, Premium Design Studio and responsive phone/tablet viewport checks. These are CI browser checks, not physical phone-camera acceptance.
- Vercel Preview deployment `dpl_7qNWg7q4cKFgvzEF2YPevojFvsFL` is `READY`, sourced from the exact branch and SHA above. Build logs recorded 73 packages installed and a completed build. This does not independently prove every route's HTTP status or anonymous access.
- The seller-approved non-exclusive application licence is present and no longer awaits owner approval.
- The candidate package ZIP has **not** been built. Codester submission remains **NOT READY**.

### Current legal/asset evidence refinement

- The published upstream `developit/dlv` tag `1.1.3` package metadata declares `MIT` and lists Jason Miller as package author. The upstream tag tree contains no standalone `LICENSE` file and no explicit copyright-year/holder statement. A secondary generated notice seen elsewhere attributes the package to Chase West and other contributors, but that attribution is not corroborated by the upstream tagged source and must not be copied as fact. Do not invent a copyright notice. Record the unresolved notice provenance as a release blocker until upstream rights-holder evidence is obtained or a separately reviewed dependency-removal/replacement is completed.
- The QR encoder is loaded at runtime from cdnjs as `qrcode-generator@1.4.4`, not included as a local bundled source file in the current application tree. cdnjs identifies the version as MIT; the upstream project LICENSE states Copyright (c) 2009 Kazuhiko Arase. Preserve this distinction between an external runtime request and a redistributed/bundled copy.
- Geist is served remotely through Google Fonts; the upstream Geist project states SIL Open Font License 1.1. Inter is also requested remotely through Google Fonts. The actual font binaries are not in the current source allowlist, so do not claim they are bundled.
- Material Symbols are requested remotely through Google Fonts. Google's official developer guide states Apache License 2.0. The HTML currently contains two separate Material Symbols stylesheet requests with different axis declarations; keep them as distinct requests until an equivalence/rendering test justifies consolidation.
- Because these font and QR assets are runtime network dependencies, the buyer-facing privacy disclosure must continue to identify the third-party requests. A remote URL reference is not the same as packaging the font/library files in the source ZIP.

### Remaining release gates

1. Resolve `dlv@1.1.3` notice provenance without inventing a copyright statement.
2. Complete exact font/API request and privacy review; keep external assets identified as external unless redistribution rights and notices for exact files are established.
3. Obtain user-run physical-device camera scan and PNG/SVG export acceptance.
4. Perform buyer-owned clean-room install and Preview deployment with buyer-created accounts/credentials.
5. Refresh the explicit allowlist, create and inspect the archive, scan for secrets, extract it cleanly, run the documented install/build, and record checksum.
6. Finalize screenshots, demo access and seller support/update/pricing fields before Codester submission.

Production remains locked and untouched. No merge, Production deployment/promotion, database migration, feature addition, or ZIP creation is authorized by this audit update.



## Release evidence refresh — 29 November 2026

This addendum supersedes earlier HEAD, CI, and branding-status snapshots above for the current development branch. Historical evidence remains preserved for the commits it originally describes.

- Exact development branch HEAD: `724190b1217f32acdf453ea9dadb3621a0d4ceee`.
- PR #5 remains **open / Draft / unmerged**, targeting `lock/qr-studio-pro-premium-v3-2026-10-15`.
- All **9/9 GitHub Actions workflow runs** associated with this exact SHA completed successfully. The QR Generator workflow's four jobs also passed: Admin auth tests, static checks, QRnode Phase 1 static checks, and Chromium browser QR scan/decode.
- The browser scan/decode result is CI evidence only; it does not replace a physical phone-camera scan using the buyer's intended device(s).
- The previous Vercel Preview evidence belongs to an earlier SHA (`b8413e21...`). A Preview matching the current SHA has **not** been independently confirmed. Do not present the earlier Preview URL as current release-candidate evidence.
- The latest code change remains documentation-only. No application runtime code, feature, database, or Production configuration changed.
- The PR description was refreshed to record the exact current HEAD, green CI, unconfirmed current-SHA Preview, and remaining release gates.

### Public-facing branding and buyer identity audit — 29 November 2026

A direct source review confirms the following Indonesian public information pages still use the legacy “QR Studio Pro” brand rather than the sale product name “QRnode”:
- `about.html`
- `contact.html`
- `disclaimer.html`
- `faq.html`
- `privacy.html`
- `terms.html`

The source also contains buyer-replacement identity/contact placeholders, including `Nama Bisnis Anda`, `Your Business`, `support@example.com`, and a WhatsApp replacement anchor/text. The FAQ currently exposes `support@example.com` as a clickable support address. These are not valid seller support details and must not be presented as live seller contact information. The pages need either a deliberate QRnode rebrand plus clearly marked buyer setup instructions, or an explicitly buyer-customizable template treatment. No broad public-page rename was made during this audit because it changes customer-facing legal and identity copy.

### Current release decision

**NOT READY for Codester submission.** Green CI does not close legal, branding, operational, and distribution gates. Outstanding items:
1. Resolve authoritative `dlv@1.1.3` copyright/NOTICE provenance without inventing attribution, or separately review removing/replacing the dependency.
2. Complete external font/QR encoder asset notice and privacy review.
3. Decide and implement consistent QRnode public branding and buyer-neutral legal/contact placeholders.
4. Obtain physical phone-camera scan and PNG/SVG export acceptance.
5. Confirm a Preview deployment built from the exact current SHA.
6. Complete buyer-owned clean-room installation/deployment.
7. Build the explicit-allowlist package only after the preceding gates, then inspect the archive, scan for secrets, extract cleanly, install/build, and record its checksum.
8. Finalize screenshots/demo access and seller support/update/pricing fields.

Production remains locked and untouched. No merge, Production deployment/promotion, database migration, feature addition, or final ZIP creation is authorized by this refresh.


## QRnode public-page rebrand — 29 November 2026

The seller approved rebranding the six Indonesian public information pages while retaining buyer-editable business identity/contact placeholders. The following source pages have now been updated on the development branch:
- `about.html`
- `contact.html`
- `disclaimer.html`
- `faq.html`
- `privacy.html`
- `terms.html`

Verification on the updated branch confirms:
- No remaining literal `QR Studio Pro` or `QR STUDIO PRO` brand labels in those six pages.
- QRnode branding appears in the page titles/content/header/footer.
- Each page contains a visible buyer-template notice instructing the purchaser to replace business name, email, WhatsApp, country/hours, and operator details and to review legal/privacy wording before publication.
- The `support@example.com` placeholder remains visible as text, explicitly marked for replacement; dummy `mailto:support@example.com` links were removed so the example address is not presented as an actionable seller support channel.
- Existing WhatsApp placeholder anchors remain buyer-replacement placeholders; they are not seller contact details.
- No application feature, database, or Production configuration was changed.

**Validation status:** source-level checks PASS for the six-page legacy-brand scan and placeholder-notice presence. Browser visual/route checks and all CI workflows for the new rebrand commit are pending. The earlier Preview URL and CI results must not be attributed to this new commit.

Remaining independent release blockers are unchanged: `dlv@1.1.3` notice provenance; external runtime asset attribution/privacy review; physical phone-camera and export acceptance; buyer-owned clean-room install/deployment; final allowlist archive/secret scan/build/checksum; final demo/screenshots and seller support/update/pricing decisions. Codester submission remains **NOT READY**. PR #5 stays Draft/open/unmerged; Production stays locked and untouched.


## CI completion and Inter licence provenance — 29 November 2026

### Verified CI and Preview for the pre-documentation source commit

For source commit `fca207cee4867675514cad8eb5fc0e352b927c82`, all **9/9** GitHub Actions workflow runs completed successfully: five push-triggered workflows and four pull-request workflows. The QR Generator checks workflow completed successfully, including its browser-QR scan job; static checks, Admin auth tests, and QRnode Phase 1 static checks also passed. The Vercel Preview deployment for that exact SHA was reported `READY` and its Git SHA matched the branch commit. These results are tied to `fca207c`, not automatically to later documentation commits.

### New third-party review evidence

The Inter font upstream licence provenance was rechecked on 29 November. The `rsms/inter` project identifies Inter as SIL Open Font License 1.1 and its licence file carries the attribution `Copyright (c) 2016 The Inter Project Authors`; Google Fonts' Inter family metadata independently records OFL and the same attribution. This closes the prior gap in identifying Inter's upstream family licence/copyright attribution. It does not pin or byte-verify the dynamic Google Fonts CSS/font binaries currently requested by QRnode. The runtime asset remains remote and the privacy disclosure remains required. Full evidence and limitations are recorded in `docs/THIRD_PARTY_RUNTIME_ASSET_REVIEW.md`.

### Current commit and remaining controls

This audit addendum follows a documentation-only review commit after `fca207c`. CI and Preview must be rechecked against the resulting new branch HEAD before reporting current-HEAD validation. The unresolved `dlv@1.1.3` notice provenance remains a release blocker: it is a transitive Tailwind development/build dependency, its upstream tag declares MIT and names Jason Miller as author, but the tag has no standalone LICENSE file or explicit copyright-holder/year notice. Do not invent attribution. The remaining physical-device QR scan/export acceptance, buyer-owned clean-room deployment, final explicit-allowlist archive/secret scan/build/checksum, and final seller listing/demo/support fields remain outstanding.

**Release decision: NOT READY for Codester submission.** PR #5 remains Draft/open/unmerged. Production remains locked and untouched. No final ZIP, merge, promotion, Production deployment, database migration, or feature change is authorized.


## Buyer package dependency minimisation review — 29 November 2026

### Verified technical distinction

The repository currently has a committed generated stylesheet at `assets/tailwind.generated.css`. The HTML pages load the generated stylesheet; Tailwind's CLI is used to regenerate that stylesheet from `styles/tailwind.input.css` and `tailwind.config.cjs`. Tailwind CSS v3 documentation describes this same compile-to-static-CSS workflow. The deployed static pages do not need the Tailwind CLI at browser runtime.

The current `package.json` contains:
- Runtime dependency: `@neondatabase/serverless` (used by the optional Neon database-health API endpoint).
- Development dependency: `tailwindcss@3.4.17` (CSS authoring/build toolchain).
- Build script: `build:css`, which invokes the Tailwind CLI.

The lockfile's `dlv@1.1.3` entry is a transitive development dependency under Tailwind's toolchain. npm distinguishes production dependencies from development-only dependencies; Tailwind's own v3 documentation confirms that its CLI compiles source directives into a static CSS file that is then linked by the HTML.

### Packaging decision — recommendation, not yet implemented

Do **not** remove Tailwind from the canonical development branch or alter the existing CI build path merely to address the buyer archive. Instead, prepare a separate release-staging manifest for the buyer package:
1. Retain only actual runtime dependencies in the buyer-facing `package.json` (currently `@neondatabase/serverless`, subject to endpoint/import recheck).
2. Omit the Tailwind `build:css` script and development-only Tailwind dependency from the buyer manifest; include the already-generated `assets/tailwind.generated.css`.
3. Generate a matching buyer `package-lock.json` from that staged manifest using a clean, reproducible npm process. Do not hand-edit lockfile dependency records.
4. Keep the Tailwind config/input and full development lockfile out of the buyer ZIP unless the listing explicitly promises CSS source rebuilding. If CSS customization/build tooling is promised, retain the full toolchain and resolve its third-party notices instead.
5. Test the staged package with a clean extraction, `npm ci`, the documented Vercel static deployment configuration, and the complete Admin API test suite. Confirm the optional Neon health endpoint still works when configured and fails safely when not configured.
6. Re-scan the exact staged archive and generated SBOM; ensure the buyer manifest and lockfile no longer include `tailwindcss` or `dlv`.

This route may remove the `dlv@1.1.3` build-tool notice issue from the **buyer archive**, but it does not erase the dependency from the seller's development repository or excuse the seller from retaining its own dependency/SBOM records. No claim is made that the buyer-only manifest or clean-room archive has already been built or tested.

### Current-HEAD CI and Preview recheck

For branch HEAD `23bc8b3667ed7d302524eb9ac8720702b35dd4a8`, all 9/9 GitHub Actions workflow runs completed successfully (five push-triggered and four pull-request runs). The push-triggered QR Generator checks run `46225465581` passed all four jobs: static checks, QRnode Phase 1 static checks, Admin auth tests, and browser-QR scan. The Vercel Preview deployment `dpl_Cr5NPaf1Kw7JmM1jCPNSZBWFf6pq` reached `READY` with the exact same Git SHA. These results apply to `23bc8b3` and are not a test of a future buyer-staging archive.

**Release status remains NOT READY.** Buyer-only manifest generation, clean-room install/deployment, physical-device QR scan/export acceptance, final allowlist archive/secret scan/build/checksum, and remaining legal/third-party notice review are outstanding. PR #5 remains Draft/open/unmerged. Production remains locked and untouched. No ZIP, merge, Production deployment/promotion, database migration, or feature change is authorized.


## Exact-HEAD release evidence refresh — 19 December 2026

This addendum supersedes earlier current-HEAD and Preview status snapshots above. Historical entries remain evidence for the commits they originally describe.

- Development branch: `fix/qrnode-phase1-adoption-2026-11-02`.
- Exact branch HEAD: `9b8bcdecf766703840a926e282247f799698eed0` (documentation-only commit, parent `23bc8b3667ed7d302524eb9ac8720702b35dd4a8`).
- Vercel Preview deployment: `https://qr-generator-ctkkv5ayc-risakil.vercel.app`, state **READY**, branch matches, deployed commit `9b8bcdecf766703840a926e282247f799698eed0`. Preview and GitHub branch HEAD are an exact SHA match.
- GitHub Actions for this exact SHA: **9/9 successful** — five push-triggered workflows and four pull-request workflows. The push set includes QR Generator checks, Phase 2 checks, Phase 3 schema guard, full Git-history secret scan, and CycloneDX SBOM. The four pull-request workflows also completed successfully.
- PR #5 remains **open / Draft / unmerged**, targeting `lock/qr-studio-pro-premium-v3-2026-10-15`. Its prior description contained stale HEAD/Preview/CI details; it has been refreshed to match this evidence.
- `package.json` still declares `tailwindcss@3.4.17` as a development dependency and `@neondatabase/serverless` as a runtime dependency. `dlv@1.1.3` remains in the development lockfile. No buyer-only manifest or regenerated buyer lockfile has yet been created or tested.
- The root README describes the product as the Static QR Edition and explicitly excludes Dynamic QR, redirect resolution, campaign analytics, cloud-synced projects and active AdSense. This remains the sale scope.

### Release gates still open

1. Prepare a separate buyer-staging package/manifest and generate its lockfile reproducibly; do not alter the canonical development dependency graph just to change the buyer ZIP.
2. Verify whether the Neon driver is required by the Admin database-health endpoint in the final buyer package; preserve the endpoint's documented behavior.
3. Close the `dlv@1.1.3` notice issue for any archive that still includes it, or prove its exclusion from the exact buyer archive and retain seller-side SBOM records.
4. Complete third-party runtime asset rights, attribution, version and privacy review for the remote QR encoder, Google Fonts and Material Symbols.
5. Complete real-device phone-camera scan and PNG/SVG export/share acceptance.
6. Complete buyer-owned clean-room Preview deployment with buyer-owned credentials and Upstash resources.
7. Only after prior gates close, build the explicit-allowlist ZIP, inspect it, scan it for secrets, extract/install/test it cleanly, and record its checksum.
8. Finalize listing screenshots, demo, seller support/update/pricing fields and licence wording.

**Release decision remains NOT READY for Codester submission.** CI and Preview are green for the exact current HEAD, but they do not close physical-device, legal/asset, buyer-installation or archive gates. Production `https://qrnode.boothpro.my.id/` remains locked and untouched. No merge, Production deployment/promotion, database migration, or final ZIP creation is authorized.


## Exact-HEAD release evidence refresh — 1 January 2027

- Branch: `fix/qrnode-phase1-adoption-2026-11-02`.
- Latest reviewed commit before this addendum: `e3269a161022544a2859f52e519c7a6bc777c0f6`; the browser workflow run `53151922120` completed with a **failure** in its final generated-assets commit step. This is not a QR feature/test failure: the log confirms QR decoding, Premium Design Studio, responsive viewport checks, npm high/critical audit, Tailwind compilation, and buyer-only lockfile generation all passed. The final step failed because Git attempted to rebase while generated files were unstaged.
- The CI workflow has now been corrected to stash tracked and untracked generated outputs before rebasing, then restore and commit the generated files. This fix is committed as `e6e25f1af1816d921c7bf8cb1fc3f0e7f80b6057`; its full CI rerun is pending at the time of this note.
- The browser log explicitly passed phone viewport checks at 320x740, 375x812, and 430x932, plus tablet/small-laptop checks at 768x1024 and 1024x768. The test reported no horizontal overflow and confirmed the QR frame, canvas, download, and share actions fit within each viewport. This is automated Chromium viewport evidence, not physical-device QA.
- Buyer runtime manifest and lockfile are present under `distribution-staging/`. The browser job successfully installed that buyer dependency set and asserted that Tailwind build tooling and `dlv` are excluded. The manifest pins `@neondatabase/serverless@1.2.1` for the optional Admin database-health probe. The buyer package must use these files at ZIP root; do not substitute the seller development root manifest/lockfile.
- The privacy, terms, and contact pages still contain explicit buyer placeholders, including `support@example.com`, `Nama Bisnis Anda`, and WhatsApp contact replacement text. These are intentional template placeholders, but they block seller publication as a final hosted product and must be clearly disclosed/replaced in the buyer's own deployment. Do not invent the seller's business identity or contact details.
- Preview deployment on the branch was READY at `https://qr-generator-e459m9ev1-risakil.vercel.app` for commit `e3269a161022544a2859f52e519c7a6bc777c0f6`. A new Preview and CI run are expected for the workflow-fix commit; do not infer their result from the earlier deployment.
- PR #5 remains Draft/open/unmerged. Production `https://qrnode.boothpro.my.id/` remains locked and untouched.

### Current blockers remain

1. Wait for the exact-HEAD CI rerun after the workflow stash/rebase fix; verify generated lockfile/CSS commit does not create a loop or conflict.
2. Complete third-party runtime asset rights, attribution, version and privacy review for the remote QR encoder, Google Fonts, and Material Symbols. The buyer-only lockfile isolation does not resolve CDN asset licensing.
3. Keep the buyer contact/business placeholders marked as buyer setup fields; owner must provide accurate business/contact details before a seller-controlled public launch or final listing screenshots.
4. Complete physical-device phone-camera scanning and PNG/SVG export/share checks.
5. Build the final ZIP from the explicit allowlist only after release gates close; inspect, secret-scan, extract, install, and checksum it.
6. Complete buyer-owned Vercel + Upstash clean-room Preview acceptance.
7. Finalize Codester listing, original screenshots, demo access, seller support/update fields, and licence wording.

**Sale decision: NOT READY for Codester submission.** No final ZIP, PR merge, Production deployment/promotion, Production environment change, or database migration is authorized by this work.
