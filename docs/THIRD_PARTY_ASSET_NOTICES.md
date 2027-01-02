# QRnode — Third-Party Asset and Runtime Notices

Review date: 1 January 2027  
Product scope: QRnode Static QR Generator Commercial Edition (AS-IS)  
Purpose: buyer-facing inventory of third-party software and remotely served assets referenced by the current application. This is an attribution and technical inventory, not legal advice or a warranty about third-party service availability.

## Important distinction: bundled vs. remotely served

The candidate buyer package includes the locally compiled stylesheet `assets/tailwind.generated.css`. It does **not** include the QR encoder JavaScript file or Google Fonts font binaries. The application requests those remote assets at runtime. The browser's requests may disclose ordinary connection metadata such as IP address, browser/device information, request time, and referrer subject to browser and provider behavior; see `privacy.html`.

The exact CSS/font responses returned by Google Fonts are not pinned in this source archive and may change over time. Buyers should re-check their deployed HTML, actual network requests, privacy disclosures, and applicable provider terms before public launch. Do not describe remote assets as bundled or self-hosted.

## 1. QR Code Generator for JavaScript

- Component: `qrcode-generator`, version `1.4.4`.
- Runtime source: cdnjs CDN URL `https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js`.
- Upstream project: `https://github.com/kazuhikoarase/qrcode-generator`.
- Licence: MIT.
- Upstream notice: Copyright (c) 2009 Kazuhiko Arase.
- The upstream project identifies “QR Code” as a registered trademark of DENSO WAVE INCORPORATED. The product does not claim ownership of that mark.
- Official licence source: `https://github.com/kazuhikoarase/qrcode-generator/blob/master/LICENSE`.
- cdnjs version/licence listing: `https://cdnjs.com/libraries/qrcode-generator/1.4.4`.

The QR encoder is loaded remotely and is not copied into the candidate buyer ZIP. The exact CDN-served 1.4.4 bytes have not been independently compared against a pinned upstream release artifact. If a buyer chooses to self-host or bundle the encoder, verify the exact file and include the full MIT notice with the redistributed copy.

## 2. Geist font

- Component: Geist font family, requested through the Google Fonts CSS API.
- Runtime source: Google Fonts; font binaries are remotely served and are not included in the candidate buyer ZIP.
- Licence: SIL Open Font License 1.1 (OFL-1.1).
- Google Fonts family notice: Copyright 2024 The Geist Project Authors.
- Upstream project: `https://github.com/vercel/geist-font`.
- Google Fonts family licence file: `https://github.com/google/fonts/blob/main/ofl/geist/OFL.txt`.

The exact Google Fonts CSS response and binary revision used by a given browser request are not pinned in this archive. If font files are later bundled or self-hosted, pin the exact upstream revision and include the matching OFL notice and complete OFL 1.1 text. Do not sell the font by itself or use reserved names for modified fonts contrary to OFL conditions.

## 3. Inter font

- Component: Inter font family, requested through the Google Fonts CSS API.
- Runtime source: Google Fonts; font binaries are remotely served and are not included in the candidate buyer ZIP.
- Licence: SIL Open Font License 1.1 (OFL-1.1).
- Copyright notice: Copyright (c) 2016 The Inter Project Authors.
- Upstream project: `https://github.com/rsms/inter`.
- Upstream licence file: `https://github.com/rsms/inter/blob/master/LICENSE.txt`.

The exact Google Fonts CSS response and binary revision used by a given browser request are not pinned in this archive. If font files are later bundled or self-hosted, pin the exact upstream revision and include the matching copyright notice and complete OFL 1.1 text.

## 4. Material Symbols Outlined

- Component: Material Symbols Outlined; the application currently uses two Google Fonts CSS requests with different variable-axis declarations.
- Runtime source: Google Fonts CSS API; font binaries are remotely served and are not included in the candidate buyer ZIP.
- Licence: Apache License, Version 2.0.
- Official licensing/use guide: `https://developers.google.com/fonts/docs/material_symbols`.
- Official source repository and licence: `https://github.com/google/material-design-icons` and `https://github.com/google/material-design-icons/blob/master/LICENSE`.

Keep the two CSS requests separate unless an axis/rendering equivalence test proves they can safely be consolidated. If icon font binaries or source files are later bundled, include the full Apache 2.0 licence and any applicable NOTICE material from the exact source revision.

## 5. Tailwind CSS build output

- Component: Tailwind CSS `3.4.17` was used by the seller to generate `assets/tailwind.generated.css`.
- Licence: MIT.
- Copyright notice: Copyright (c) Tailwind Labs, Inc.
- Upstream project and licence: `https://github.com/tailwindlabs/tailwindcss`.

The buyer package includes the compiled CSS output, not the Tailwind build toolchain. The buyer-only runtime manifest intentionally excludes `tailwindcss` and its development dependencies. Retain this attribution in the buyer package notices because the generated stylesheet is part of the delivered application.

## 6. Buyer runtime dependency

- Component: `@neondatabase/serverless@1.2.1`, pinned in the buyer-only runtime manifest/lockfile for the optional database-health endpoint.
- Licence metadata: MIT, as recorded in the pinned npm lockfile.
- Package source: `https://www.npmjs.com/package/@neondatabase/serverless`.

The buyer installs this package through `npm ci`; npm places the dependency's own package metadata and licence files in `node_modules`. Do not remove or overwrite those files.

## 7. Seller-only build dependency exclusion

- `dlv@1.1.3` is a transitive dependency of the seller's Tailwind build toolchain.
- The seller root `package.json` and `package-lock.json` are not part of the candidate buyer ZIP.
- The buyer-only lockfile is pinned to the Neon runtime dependency and does not contain `dlv` or Tailwind build tooling.
- The seller still records the dependency in its development SBOM; that internal inventory must not be confused with a buyer runtime dependency list.

## Release and maintenance rules

1. Preserve this notice file in the buyer source package.
2. Do not copy remote fonts or the QR encoder into the ZIP unless the exact assets, versions, licences, and full notices are verified.
3. Re-check third-party URLs, versions, notices, and privacy disclosures whenever the HTML or remote providers change.
4. The buyer is responsible for reviewing these disclosures against their own deployment, domain, privacy policy, and applicable law.
5. This file does not grant rights to third-party trademarks, provider accounts, subscriptions, or services.


### Tailwind CSS MIT licence text

Copyright (c) Tailwind Labs, Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
