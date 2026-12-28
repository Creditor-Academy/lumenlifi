# QA Review Report: PRs #3, #7, #8, #5, #6, #9, #10, #11

- **Repository**: `Creditor-Academy/lumenlifi`
- **Base / Review Branch**: `master` (`4ed2dc4`) / `lumenlifi/qa-review`
- **Review Order**: `#3 → #7 → #8 → #5 → #6 → #9 → #10 → #11`
- **Node / npm**: `v24.18.0` / `11.16.0` (`next@16.3.2` via `npm ci`)

---

## Summary Table

| Order | PR | Title | Author | Mergeable / Conflicts | `npm run build` | Script Checks | Status |
|---|---|---|---|---|---|---|---|
| 1 | **#3** | Performance: lighter hero video, visible-on-load product pages, caching, small favicons | `farah-athena` | `MERGEABLE` / Clean (`5c0864c`) | PASS (`exit 0`) | — | **PASS** |
| 2 | **#7** | SEO: IndexNow key file + post-deploy ping for lifilumen.com | `farah-athena` | `MERGEABLE` / Clean (`3c3f904`) | PASS (`exit 0`) | `node scripts/indexnow-ping.mjs --dry-run` (`exit 0`) | **PASS** |
| 3 | **#8** | SEO: Product schema on the router and residential product pages; make productSchema() reusable | `JamesCreditor` | `MERGEABLE` / Clean (`493b201`) | PASS (`exit 0`) | `node scripts/check-product-schema.mjs` (`exit 0`) | **PASS** |
| 4 | **#5** | SEO: LiFi bulb vs LiFi Lamp section + WiFi 7 devices section (additive copy) | `farah-athena` | `MERGEABLE` / Clean (`3215bcb`) | PASS (`exit 0`) | — | **PASS** |
| 5 | **#6** | Blog: 6 new posts (Wi-Fi 6 vs 7, dead zones, LiFi vs Wi-Fi, internet through light, Wi-Fi 7 router setup, mesh vs router) | `farah-athena` | `MERGEABLE` / Clean (`4bb14d0`) | PASS (`exit 0`) | — | **PASS** |
| 6 | **#9** | SEO: trim long titles and descriptions, page-specific share images, JSON-LD dateModified | `JamesCreditor` | `MERGEABLE` / Clean (`2bb46e3`) | PASS (`exit 0`) | — | **PASS** |
| 7 | **#10** | SEO: expand /what-is-lifi with FAQ and guides links; footer Guides links | `JamesCreditor` | `MERGEABLE` / Clean (`5751503`) | PASS (`exit 0`) | — | **PASS** |
| 8 | **#11** | Tracking: honest form errors, generate_lead and cta_click events, env-guarded Wonder Engine forward | `JamesCreditor` | `MERGEABLE` / Clean (`82f595f`) | PASS (`exit 0`) | `node scripts/check-form-logic.mjs` (`exit 0`) | **PASS** |

---

## Combined Integration & Rebase Check

- **Sequential Merge Simulation (`git merge-tree --write-tree`)**: All 8 PRs merged cleanly onto `4ed2dc4` in Farah's exact order (`#3 → #7 → #8 → #5 → #6 → #9 → #10 → #11`) with **zero conflicts** (`exit 0` at every step, combined commit `e41ee1e`). **No rebase is required.**
- **Combined `npm run build`**: **PASS** (`exit 0`) — all static pages and 13 `/blogs/[slug]` SSG routes built cleanly.
- **Combined Script Checks**:
  - `node scripts/indexnow-ping.mjs --dry-run` → **PASS** (`exit 0`, reports live key file not yet deployed)
  - `node scripts/check-product-schema.mjs` → **PASS** (`exit 0`, `productSchema checks passed`)
  - `node scripts/check-form-logic.mjs` → **PASS** (`exit 0`, all 6 mocked response checks passed)

---

## Key Review Notes & Post-Merge Follow-Ups

1. **PR #3 + PR #8 (`src/pages/products/residential.jsx`)**: PR #3 replaces Unsplash URLs in `productsData` with local `/images/products/*.webp` assets; PR #8 reads `product.imageUrl` via `schemaImage(src)`, which accepts `/images/...` and `https://...` cleanly.
2. **PR #5 + PR #6 (`src/data/blogs.js`, `src/pages/blogs/[slug].jsx`)**: PR #5 adds `**bold**` support to the blog renderer; PR #6 appends 6 new posts with `**` stripped to plain text and adds them to `public/sitemap.xml`. Confirm that the 5 upcoming `dateIso` / `lastmod` dates (`2026-12-10` through `2027-01-07`) match the publishing schedule.
3. **PR #7 (IndexNow)**: After deploying to `lifilumen.com`, `.github/workflows/indexnow.yml` will wait for `https://lifilumen.com/64dfc32cb738510d732f965908af0314.txt` to be live and submit the sitemap.
4. **PR #8 + PR #9 (`src/lib/schema.js`, `lumenfi-router.jsx`, `residential.jsx`)**: Separate lines; both combine cleanly (`productSchema`, `organizationSchema.contactPoint`, `blogPostingSchema.dateModified`).
5. **PR #9 + PR #10 (`src/pages/what-is-lifi/index.jsx`)**: Separate lines; title trim (#9) and `WhatIsLiFiGuide` + `faqSchema` (#10) combine cleanly.
6. **PR #11 (Lead Tracking & Wonder Engine)**: No PII (`name`, `email`, `phone`) is pushed to `window.dataLayer`. Configure GTM triggers for `generate_lead` and `cta_click`, and set `NEXT_PUBLIC_WONDER_WEBHOOK_URL` before rebuilding when ready to enable Wonder Engine forwarding.
