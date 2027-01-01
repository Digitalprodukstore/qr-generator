# QRnode Preview HTTP Smoke Test — 1 January 2027

Target: https://qr-generator-lqwj5xi6t-risakil.vercel.app  
Deployment: `dpl_27GFGXzdjZuAg2ubxts7FUUY9U92`  
Commit: `29512c34c6645f41b7ef6212ec1e99e11a9e3ec9`  
Environment: Vercel Preview only. No production resources or secrets were changed.

## HTTP results

| Resource | Result | Interpretation |
|---|---:|---|
| `/` | PASS — 200 | Indonesian generator HTML served. |
| `/en/index.html` | PASS — 200 | English generator HTML served. |
| `/assets/tailwind.generated.css` | PASS — 200 | Compiled local CSS served. |
| `/qrnode-upgrade.js` | PASS — 200 | QR feature module served. |
| `/admin-settings.js` | PASS — 200 | Admin client module served. |
| `/api/admin/session` | PASS — 200 | Correctly reports `authenticated:false` without an admin session. |
| `/api/admin/database-health` | PASS — 401 | Correctly rejects unauthenticated request. |
| `/api/admin/settings` | BLOCKED — 503 | Reports global storage unavailable; Preview has no verified buyer-owned Upstash setup. Do not infer the Admin settings persistence flow is operational until buyer-owned Upstash credentials are configured and tested. |
| `/robots.txt` | TEMPLATE — 200 | Still contains `https://your-domain.example/sitemap.xml`; buyer must replace with their own domain before public launch. |
| `/sitemap.xml` | TEMPLATE — 200 | Served successfully but must be reviewed/replaced with the buyer's own canonical domain before public launch. |

The application uses hash-based client navigation; a direct request to `/admin/` returns 404 and is not a valid Admin route test. Admin route behavior must be tested through the app's own navigation after a buyer-owned Admin environment is configured.

## Decision

Public generator HTML and required static assets are reachable on Preview. Anonymous session handling and Admin database-health access control behave as expected. **Admin shared settings persistence is NOT TESTED / BLOCKED** because global storage is unavailable in this Preview. This is a configuration/acceptance gate, not proof that the Admin settings feature works end-to-end.

No credentials were requested, inspected, or changed. Do not add seller secrets to this Preview merely to make the test green. Complete this gate using buyer-owned Vercel Preview variables and buyer-owned Upstash resources during clean-room acceptance.
