# Bentoclay Tech — SEO, GEO & Lead-Generation Change Report

**Target Domain:** `https://bentoclayclaytech.com`  
**Business:** Bentoclay Tech (`Bento Clay Tech`), Kardej, Bhavnagar, Gujarat, India  
**Implementation Date:** 9 November 2026  
**Scope Constraint:** Strictly repaired and upgraded the **23 existing canonical routes** (plus `404.html`, `/api/rfq`, `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, and existing `/pds/*.pdf` references). **Zero new content pages or per-city doorway pages were created.**  
**Factual Integrity Rule:** No unconfirmed factory street address/PIN, API Monogram claim, GST/IEC/ISO number, captive-mine claim, lead time, MOQ, or unconfirmed state/country list has been published as fact. Open items remain listed in [Open `TODO-CONFIRM` Items for Owner](#5-open-todo-confirm-items-for-owner).

---

## 1. Architecture, Commits & Files Changed

### Stack & Pre-Rendering Architecture
- **Framework:** React 18 + React Router v6 built with Vite 5.4 (`package.json`).
- **Build Pipeline (`npm run build`):**
  1. `node scripts/generate-static-files.mjs` — generates `public/sitemap.xml` (per-route UTC ISO `lastmod` derived from git history/working-tree file mtimes, verified `image:image` entries, no `changefreq`/`priority`), `public/llms.txt`, and `public/llms-full.txt` from `src/data/site.config.js` and `src/utils/routeMeta.js`.
  2. `vite build` — builds client bundles into `dist/`.
  3. `node scripts/prerender.mjs` — compiles `src/entry-server.jsx` (`src/AppRoutes.jsx`) and pre-renders all **23 canonical routes + `404.html`** as standalone static `.html` files in `dist/`, injecting per-route `<title>`, `<meta name="description">`, self-referencing `<link rel="canonical">`, `robots`, Open Graph / Twitter tags, and `<script id="dynamic-page-jsonld" type="application/ld+json">`.
- **URL Normalization & Server Rules (`vercel.json`, `public/.htaccess`):** Enforces canonical HTTPS non-www `https://bentoclayclaytech.com`, strips trailing slashes with `301` (`/` excepted), redirects legacy `/customize` (`301`), serves clean `.html` files without trailing slashes (`200`), and serves `404.html` (`404`) for unknown paths.  
  *Deployment note:* `public/_redirects` currently contains legacy Netlify/Cloudflare fallback `/* /index.html 200`; Vercel uses `vercel.json` and Apache uses `.htaccess`, so if hosting ever moves to Netlify/Cloudflare Pages, remove/replace `public/_redirects` so unknown paths return `404` instead of `200`.

### Per-Task Git Commits (`main` branch, after visual checkpoint `d166053`)
| Commit | Task | Summary |
|---|---|---|
| `764078f` | **T1** | Pre-render all 23 canonical routes + `404.html`, enforce non-trailing-slash URLs and `301` redirects, remove stale `public/products/**/index.html` trailing-slash snapshots |
| `1fff720` | **T2** | Set `<html lang="en-IN">`, strip `<meta name="keywords">`, `geo.*`, `ICBM`, set exact unique `<title>` (`52–62` chars), `<meta name="description">` (`126–159` chars), and single `<h1>` per route |
| `7a55fe2` | **T3** | Add reusable `RfqForm`, serverless `/api/rfq` endpoint (`HOT`/`WARM`/`COLD` lead grading, Turnstile + honeypot, Resend owner/buyer emails, Google Sheet webhook), first-touch UTM/referrer capture, and navbar `/contact#rfq` CTA |
| `7777d8d` | **T4** | Standardize all 6 `/products/*` pages to the exact 11-block template (Breadcrumb, H1, Above-the-fold chips/CTAs/PDS link, HTML spec table, Applications, Packaging/Logistics, unique Supply Areas, visible FAQs, 2 related grades, `RfqForm`, Trust row) |
| `d2e612f` | **T5** | Centralize all business data in `src/data/site.config.js`, unify address to `Kardej, Bhavnagar, Gujarat, India`, remove duplicate/conflicting PINs (`364004`/`364060`) from active web code and built HTML |
| `34f34e8` | **T6** | Build-time server-rendered JSON-LD schema builder (`Organization`, `Organization`+`LocalBusiness` on `/about` & `/contact`, `WebSite`, `Product`, `FAQPage`, `Article`, `CollectionPage`/`AboutPage`/`ContactPage`, `BreadcrumbList`) with no fake ratings or prices |
| `541e2cf` | **T7** | Remove unverified claims (`"best"`, `"No.1"`, `"official"`, `"certified"`, `"weekly exports"`, `"captive mines"`), align API Spec 13A compliance wording + RP 13B-1 / non-Monogram clarification |
| `24d56c2` | **T8** | Build-time generator for `sitemap.xml` (real per-route `lastmod`, verified images, no `changefreq`/`priority`) plus neutral config-driven `llms.txt` and `llms-full.txt` |
| `56b0db5` | **T9** | Fix broken blog-to-product slug links (`/products/api-13a` -> `/products/api-13a-section-12-attapulgite-powder`, etc.), add Homepage main-content links to all 6 products and key pages, standardize `/contact#rfq` & `#blog-rfq` anchors |
| `d84c613` | **T10** | Restore mobile `StickyMobileBar` (Call / WhatsApp / Quote), disable video autoplay, fix WCAG AA contrast (`#65564c` muted ink, `#127a3e` WhatsApp CTA), add `:focus-visible` outlines, responsive table wrapper, `16px` base font & `75ch` prose width, intrinsic image dimensions & above-the-fold hero CTAs across all pages |
| `2ffb474` | **T11** | Implement GA4 (`G-HXRECFVJ7G`) tracking for `whatsapp_click`, `phone_click`, `email_click`, `pds_download` (with resolved `product`), `scroll_75` (once per route visit), SPA `page_view` transitions, and `RfqForm`-only `generate_lead` |
| `2470c30` | **T12** | Add `CHANGE_REPORT.md` with local verification results and open `TODO-CONFIRM` items |
| `ef6f3b1` | **T12b** | Document T1 Step 0 live vs pre-rendered parity findings in `CHANGE_REPORT.md` |
| `441d115` | **P1–P3, P8–P9** | Add single-hop `www`/trailing-slash `301`s (`vercel.json`, `.htaccess`), set `lang="en"` + `og:locale="en_US"`, clean RFQ unit options (`metric tons (MT)`), fix `llms-full.txt` FAQ loop, set PDF `Title`/`Author` metadata + HTTP `Link` canonical headers |
| `7727e06` | **P4–P8** | Add unique GSC-targeted technical sections (`/` hero brand dual-form, `/products`, `/applications`, `/faq`, 4+ product pages, 4 blog guides + Salt Gel comparison), build 7 main-content inbound links to API 13A page, fix `BlogDetailPage.jsx` `### Heading\nParagraph` parsing, expand first-mention `metric tons (MT)` across all pages |
| `4d0452a` | **P10** | Add Search Console performance baseline (`docs/gsc-baseline.md`) and update `CHANGE_REPORT.md` with Prompt 2 (`P1`–`P10`) results & post-deploy GSC validation steps |
| *UI Follow-up* | **Mobile UI** | Remove `StickyMobileBar` bottom bar per owner instruction (`src/components/StickyMobileBar.jsx`, `src/AppRoutes.jsx`, `src/index.css`) and restore floating `Call` / `WhatsApp` / `Back to top` buttons on mobile (`>=44px` targets, no extra `body` bottom padding) |

### Additional Files Added / Updated in Prompt 2 (`441d115` + `7727e06` + P10)
- **Added (`1`):** `docs/gsc-baseline.md`
- **Updated (`P1`–`P9`):** `vercel.json`, `public/.htaccess`, `index.html`, `scripts/generate-static-files.mjs`, `scripts/generate-pds-pdfs.mjs`, `public/pds/*.pdf` (and root `public/PDS-*.pdf` metadata synced via `pdf-lib`), `public/sitemap.xml`, `public/llms.txt`, `public/llms-full.txt`, `src/index.css`, `src/data/products.js`, `src/data/blogData.js`, `src/data/faqs.js`, `src/components/HeroClayShowcase.jsx`, `src/components/Navbar.jsx`, `src/components/RfqForm.jsx`, `src/pages/HomePage.jsx`, `src/pages/ProductsPage.jsx`, `src/pages/ProductDetailPage.jsx`, `src/pages/ApplicationsPage.jsx`, `src/pages/FAQPage.jsx`, `src/pages/BlogDetailPage.jsx`, `src/pages/AboutPage.jsx`, `src/pages/ContactPage.jsx`, `src/pages/TermsConditionsPage.jsx`, `CHANGE_REPORT.md`

### Complete File Inventory (`d166053..HEAD`)
- **Added (`14`):**
  - `api/rfq.js`
  - `scripts/generate-static-files.mjs`
  - `scripts/prerender.mjs`
  - `src/AppRoutes.jsx`
  - `src/entry-server.jsx`
  - `src/components/RfqForm.jsx`
  - `src/components/StickyMobileBar.jsx` *(added in `d84c613`, later removed per owner instruction)*
  - `src/data/countries.js`
  - `src/data/site.config.js`
  - `src/pages/NotFoundPage.jsx`
  - `src/utils/rfqHelpers.js`
  - `src/utils/routeMeta.js`
  - `src/utils/schemaBuilder.js`
  - `src/utils/utm.js`
  *(Total 14 newly added files)*
- **Modified (`41`):**
  - Root & Hosting: `index.html`, `package.json`, `vercel.json`, `public/.htaccess`, `public/sitemap.xml`, `public/llms.txt`, `public/llms-full.txt`
  - Core App & Config: `src/App.jsx`, `src/main.jsx`, `src/index.css`, `src/config/formConfig.js`, `src/hooks/useScrollReveal.js`, `src/utils/analytics.js`
  - Data: `src/data/products.js`, `src/data/blogData.js`, `src/data/faqs.js`
  - Components: `src/components/BentoclayHeroSlider.jsx`, `src/components/FloatingActions.jsx`, `src/components/Footer.jsx`, `src/components/GradeComparisonTable.jsx`, `src/components/GradeCustomizer.jsx`, `src/components/HeroClayShowcase.jsx`, `src/components/ImageWithSkeleton.jsx`, `src/components/Navbar.jsx`, `src/components/PageSEO.jsx`, `src/components/ProductCard.jsx`, `src/components/ProductConfigurator.jsx`, `src/components/ProductModal.jsx`, `src/components/ScrollToTop.jsx`, `src/components/TeamVideoSection.jsx`, `src/components/TopBar.jsx`
  - Pages: `src/pages/AboutPage.jsx`, `src/pages/ApplicationsPage.jsx`, `src/pages/BlogDetailPage.jsx`, `src/pages/BlogPage.jsx`, `src/pages/ContactPage.jsx`, `src/pages/FAQPage.jsx`, `src/pages/HomePage.jsx`, `src/pages/ProductDetailPage.jsx`, `src/pages/ProductsPage.jsx`, `src/pages/TermsConditionsPage.jsx`, `src/pages/WhyUsPage.jsx`
- **Removed (`7`):**
  - Stale trailing-slash static snapshots in `public/products/`: `public/products/index.html`, `public/products/api-13a-section-12-attapulgite-powder/index.html`, `public/products/salt-gel-attapulgite-powder/index.html`, `public/products/attapulgite-natural-powder/index.html`, `public/products/flux-fine-200-attapulgite-powder/index.html`, `public/products/premium-325-attapulgite-powder/index.html`, `public/products/attapulgite-natural-granules-1-5mm/index.html`

---

## 2. Audit Findings Resolution (`F1`–`F12`)

| ID | Original Finding | Resolution Status & Implementation |
|---|---|---|
| **F1** | Sitemap routes (`/about`, `/contact`, `/faq`, `/blog`, `/applications`, 8 blog posts, etc.) served Homepage HTML with Homepage canonical | **Fixed (T1/T2):** All 23 canonical URLs pre-render unique HTML into `dist/` with distinct `<title>`, `<meta description>`, `<h1>`, and self-referencing canonicals; unknown routes serve `404.html` with `404` HTTP status. |
| **F2** | Navbar `"Request Instant Quote"` linked to homepage HTML; zero RFQ form on site | **Fixed (T3):** Built `RfqForm` (`src/components/RfqForm.jsx`) + `/api/rfq` backend (`api/rfq.js`); placed on `/contact#rfq`, all 6 `/products/*` pages, `/` above footer, and all 8 `/blog/*` pages. |
| **F3** | Trailing-slash `/products/<slug>/` served vs non-trailing canonical & sitemap | **Fixed (T1):** Standardized everywhere on **non-trailing-slash** URLs (`/` excepted). Trailing-slash requests `301`-redirect cleanly in `vercel.json` and `public/.htaccess`. |
| **F4** | Stuffed `<meta name="keywords">`, `geo.*`, and `ICBM` meta tags | **Fixed (T2):** Removed completely from `index.html`, `PageSEO.jsx`, and all pre-rendered HTML files. |
| **F5** | Product pages lacked specs, packing/MOQ, FAQ, and supply copy | **Fixed (T4):** All 6 product pages render the standardized 11-block layout using verified data & owner-spec tables. |
| **F6** | Conflicting factory addresses (`Plot 12/A ... 364004` vs `L.S. 341/P-2 ... 364060`) | **Confirmed & Unified (9 Nov 2026):** Owner confirmed `L.S. 341/P-2, Behind Manpasand Dhaba, Vallabhipur Highway, Kardej, Bhavnagar - 364060, Gujarat, India` as the single official factory address. Applied to [`src/data/site.config.js`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/src/data/site.config.js) (`ADDRESS.full`, `streetAddress`, `postalCode`, `mapsUrl`), footer, Contact, About, Terms, Product trust card, `PostalAddress` JSON-LD schema, `llms*.txt`, and regenerated all 6 PDS PDFs (`npm run generate-pds`). |
| **F7** | API 13A moisture mismatch (`16.0%` page vs `10.0%` PDS) | **Mitigated (T4/T5/T7):** Active product spec table states `Confirmed per batch COA` and explicitly notes the `10% vs 16%` specification window pending lab SOP confirmation; flagged under `TODO-CONFIRM`. |
| **F8** | Unverified `"OFFICIAL"` / `"Certified"` API Spec 13A wording | **Fixed on Site (T7):** Replaced with `"Manufactured to meet API Specification 13A, Section 12 requirements. Tested per API RP 13B-1."` plus explicit clarification that it does not imply an API Monogram license. Historical PDF still carries `"Certified"` (`TODO-CONFIRM`). |
| **F9** | 6 brand name variations; domain vs email mismatch | **Standardized (T5):** Brand unified to **Bentoclay Tech** (`legalName`: `Bento Clay Tech`, listed `alternateName` strictly in About copy & `Organization` JSON-LD). Email centralized in `site.config.js` (`dipak@bentoclay.com` / `bentoclayclaytech@gmail.com`), with `@bentoclayclaytech.com` domain mailbox recommended under `TODO-CONFIRM`. |
| **F10** | Contradictory export/mine/superlative copy (`weekly exports`, `captive mines`, `best`) | **Fixed (T7/T8):** Removed all superlatives and unconfirmed claims across UI, schema, `llms.txt`, and `llms-full.txt`; standardized export wording to `"Export shipments from Mundra, Pipavav and Nhava Sheva ports on request."` |
| **F11** | Weak brand differentiation in Bhavnagar attapulgite searches | **Addressed (T2/T5/T6):** Distinct `"Bentoclay Tech"` brand positioning paired with `"Bhavnagar"` & `"attapulgite"` on `/`, `/about`, and `Organization` JSON-LD; off-page GBP/directory alignment listed in owner checklist. |
| **F12** | Static identical `lastmod` (`2026-10-19`) and fake `changefreq="daily"` | **Fixed (T8):** `scripts/generate-static-files.mjs` derives real per-route UTC ISO `lastmod` from git/file mtimes and omits `changefreq` and `priority`. |

---

## 3. URLs Verified (Local Build + Ephemeral HTTP + `curl.exe` Probe)

Verification was executed against a clean production build (`npm run build` -> `dist/`) through an ephemeral local Node HTTP server mirroring `vercel.json` clean-URL, `301` trailing-slash strip, legacy `/customize` `301`, and `404.html` routing, probed directly via `curl.exe -sI`, `curl.exe -sIL`, and `curl.exe -sL`.

### All 23 Canonical Pages (`HTTP 200`, `robots: index, follow, max-image-preview:large`, Self-Canonical, Single `<h1>`, `lang="en"`, `og:locale="en_US"`, Zero `<meta name="keywords">`)

| # | Route | HTTP | Title (`len`) | Desc (`len`) | H1 | JSON-LD `@type` Graph |
|---|---|---|---|---|---|---|
| 1 | `/` | 200 | `Attapulgite Manufacturer & Exporter India \| Bentoclay Tech` (`58`) | `145` | `Attapulgite Manufacturer and Exporter in Bhavnagar, India` | `Organization`, `WebSite`, `FAQPage` |
| 2 | `/products` | 200 | `Attapulgite Grades: Drilling, Paint & Foundry \| Bentoclay Tech` (`62`) | `154` | `Attapulgite Powder Grades and Specifications` | `Organization`, `WebSite`, `CollectionPage`, `BreadcrumbList` |
| 3 | `/why-us` | 200 | `Why Buy Attapulgite from Bentoclay Tech \| Bhavnagar Works` (`57`) | `149` | `Why Buyers Choose Bentoclay Tech` | `Organization`, `WebSite`, `AboutPage`, `BreadcrumbList` |
| 4 | `/applications` | 200 | `Attapulgite Applications: Drilling & Coatings \| Bentoclay Tech` (`62`) | `154` | `Attapulgite Applications by Industry` | `Organization`, `WebSite`, `CollectionPage`, `FAQPage`, `BreadcrumbList` |
| 5 | `/about` | 200 | `About Bentoclay Tech \| Attapulgite Plant in Bhavnagar, India` (`60`) | `157` | `About Bentoclay Tech` | `Organization+LocalBusiness`, `WebSite`, `AboutPage`, `BreadcrumbList` |
| 6 | `/contact` | 200 | `Request a Quote for Attapulgite Clay \| Bentoclay Tech` (`53`) | `151` | `Request a Quote` | `Organization+LocalBusiness`, `WebSite`, `ContactPage`, `BreadcrumbList` |
| 7 | `/blog` | 200 | `Attapulgite Technical Articles & Guides \| Bentoclay Tech` (`56`) | `126` | `Attapulgite Technical Articles` | `Organization`, `WebSite`, `CollectionPage`, `BreadcrumbList` |
| 8 | `/faq` | 200 | `Attapulgite Supplier FAQ: MOQ & Export \| Bentoclay Tech` (`55`) | `145` | `Attapulgite Supplier FAQ` | `Organization`, `WebSite`, `FAQPage`, `BreadcrumbList` |
| 9 | `/terms-conditions` | 200 | `Commercial Terms and Supply Conditions \| Bentoclay Tech` (`55`) | `142` | `Terms and Conditions` | `Organization`, `WebSite`, `WebPage`, `BreadcrumbList` |
| 10 | `/products/salt-gel-attapulgite-powder` | 200 | `Salt Gel Attapulgite Powder Exporter India \| Bentoclay Tech` (`59`) | `144` | `Salt Gel Attapulgite Powder for Saltwater Drilling Fluids` | `Organization`, `WebSite`, `Product`, `FAQPage`, `BreadcrumbList` |
| 11 | `/products/api-13a-section-12-attapulgite-powder` | 200 | `API 13A Section 12 Attapulgite Powder \| Bentoclay Tech` (`54`) | `159` | `API 13A Section 12 Attapulgite Powder` | `Organization`, `WebSite`, `Product`, `FAQPage`, `BreadcrumbList` |
| 12 | `/products/attapulgite-natural-powder` | 200 | `Natural Attapulgite Powder 200 Mesh \| Bentoclay Tech` (`52`) | `153` | `Natural Attapulgite Powder 200 Mesh` | `Organization`, `WebSite`, `Product`, `FAQPage`, `BreadcrumbList` |
| 13 | `/products/flux-fine-200-attapulgite-powder` | 200 | `Attapulgite Foundry Flux Fine-200 \| Core Wash \| Bentoclay Tech` (`62`) | `146` | `Flux Fine-200 Attapulgite for Foundry Core Wash` | `Organization`, `WebSite`, `Product`, `FAQPage`, `BreadcrumbList` |
| 14 | `/products/premium-325-attapulgite-powder` | 200 | `325 Mesh Attapulgite for Paints & Coatings \| Bentoclay Tech` (`59`) | `145` | `Premium 325 Mesh Attapulgite Powder for Paints and Coatings` | `Organization`, `WebSite`, `Product`, `FAQPage`, `BreadcrumbList` |
| 15 | `/products/attapulgite-natural-granules-1-5mm` | 200 | `Attapulgite Granules 1-5 mm for Absorbents \| Bentoclay Tech` (`59`) | `152` | `Natural Attapulgite Granules 1-5 mm` | `Organization`, `WebSite`, `Product`, `FAQPage`, `BreadcrumbList` |
| 16 | `/blog/salt-gel-grade-drilling-clay-spotlight` | 200 | `Salt Gel Attapulgite Drilling Clay Guide \| Bentoclay Tech` (`57`) | `155` | `Salt Gel Grade Attapulgite for Saline Drilling Fluids` | `Organization`, `WebSite`, `Article`, `BreadcrumbList` |
| 17 | `/blog/api-spec-13a-section-12-attapulgite-standards` | 200 | `API Spec 13A Section 12 Attapulgite Guide \| Bentoclay Tech` (`58`) | `155` | `API Spec 13A Section 12 Drilling Attapulgite Guide` | `Organization`, `WebSite`, `Article`, `BreadcrumbList` |
| 18 | `/blog/premium-325-mesh-paint-thixotrope-guide` | 200 | `325 Mesh Attapulgite Paint Thixotrope Guide \| Bentoclay Tech` (`60`) | `156` | `Premium 325 Mesh Attapulgite for Paints and Coatings` | `Organization`, `WebSite`, `Article`, `BreadcrumbList` |
| 19 | `/blog/flux-fine-200-foundry-core-wash` | 200 | `Flux Fine-200 Foundry Core Wash Clay Guide \| Bentoclay Tech` (`59`) | `159` | `Flux Fine-200 Attapulgite Guide for Foundry Core Washes` | `Organization`, `WebSite`, `Article`, `BreadcrumbList` |
| 20 | `/blog/natural-powder-agricultural-carriers` | 200 | `Natural Attapulgite Agro Carrier Guide \| Bentoclay Tech` (`55`) | `154` | `Natural Attapulgite Powder for Agrochemical Carriers` | `Organization`, `WebSite`, `Article`, `BreadcrumbList` |
| 21 | `/blog/natural-granules-absorbent-pet-care` | 200 | `Attapulgite Absorbent Granules 1-5 mm Guide \| Bentoclay Tech` (`60`) | `144` | `Natural Attapulgite Granules 1-5 mm for Absorbents` | `Organization`, `WebSite`, `Article`, `BreadcrumbList` |
| 22 | `/blog/inside-bentoclay-quality-manufacturing` | 200 | `Attapulgite Processing & Testing Bhavnagar \| Bentoclay Tech` (`59`) | `153` | `Attapulgite Processing and Quality Control in Bhavnagar` | `Organization`, `WebSite`, `Article`, `BreadcrumbList` |
| 23 | `/blog/custom-shade-and-color-formulation` | 200 | `Custom Mesh Cuts & Shade Attapulgite Guide \| Bentoclay Tech` (`59`) | `152` | `Custom Attapulgite Mesh Cuts and Shade Formulation` | `Organization`, `WebSite`, `Article`, `BreadcrumbList` |

### Redirects, 404 & Utility Assets Verified via Local HTTP + `curl.exe`
- **301 Non-Trailing-Slash & Legacy Redirects (1 hop -> `200`):**
  - `/products/` -> `301` `/products` (`200`)
  - `/about/` -> `301` `/about` (`200`)
  - `/products/api-13a-section-12-attapulgite-powder/` -> `301` `/products/api-13a-section-12-attapulgite-powder` (`200`)
  - `/blog/api-spec-13a-section-12-attapulgite-standards/` -> `301` `/blog/api-spec-13a-section-12-attapulgite-standards` (`200`)
  - `/customize` -> `301` `/products/premium-325-attapulgite-powder` (`200`)
- **Unknown Path `404` Verification:**
  - `/this-page-does-not-exist` -> HTTP `404` serving `404.html` (`noindex, follow`, `Page Not Found (404)`).
- **Crawl & Data Assets (`HTTP 200`):**
  - `/sitemap.xml` (`application/xml; charset=utf-8`, `12,844` bytes — `23` canonical `<loc>` URLs, `3` distinct git-backed `<lastmod>` dates, zero `<changefreq>`/`<priority>`, every `<image:loc>` verified present on disk & rendered page)
  - `/robots.txt` (`text/plain; charset=utf-8`, `901` bytes — `Disallow: /admin/`, `Disallow: /api/private/`, `Sitemap: https://bentoclayclaytech.com/sitemap.xml`)
  - `/llms.txt` (`6,883` bytes) & `/llms-full.txt` (`15,343` bytes)
  - All 6 product data sheets (`/pds/PDS-Attapulgite-Salt-Gel-Grade-Bentoclay-Claytech.pdf`, `/pds/PDS-Attapulgite-API-13A-Section-12-Bentoclay-Claytech.pdf`, `/pds/PDS-Natural-Attapulgite-Powder-Bentoclay-Claytech.pdf`, `/pds/PDS-Flux-Fine-200-Attapulgite-Bentoclay-Claytech.pdf`, `/pds/PDS-Premium-325-Attapulgite-Bentoclay-Claytech.pdf`, `/pds/PDS-Natural-Attapulgite-Granules-Bentoclay-Claytech.pdf`) -> `200 application/pdf` with `Link: <https://bentoclayclaytech.com/pds/...pdf>; rel="canonical"` HTTP response header and `pdf-lib` metadata (`Title: <Product Name> | Bentoclay Tech`, `Author: Bentoclay Tech`).

---

## 2B. Google Search Console Remediations (`P1`–`P10` from Prompt 2)

Implemented against the **15 Oct – 7 Nov 2026** Google Search Console export (`244` impressions, `2` clicks; baseline locked in [`docs/gsc-baseline.md`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/docs/gsc-baseline.md)). Where Prompt 2 conflicted with Prompt 1 (`lang` & `og:locale`), Prompt 2 rules took precedence.

| Task | Finding Addressed | Implementation & Verification |
|---|---|---|
| **P1 / P2** | `G1` duplicate `www` + `G2` trailing-slash URLs split Search Console signals (`/products/` `95` impr vs `/products` `25`; `Granules`/`Salt Gel` indexed under `www`) | Added single-hop `www.bentoclayclaytech.com` (and `*.vercel.app`) + trailing-slash `301` consolidation to non-`www` non-trailing-slash `https://bentoclayclaytech.com` in [`vercel.json`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/vercel.json) and [`public/.htaccess`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/public/.htaccess) (zero multi-hop chains). |
| **P3** | `G3` `157` Review snippet impressions flagged by GSC | Historical audit confirmed legacy `AggregateRating` / `reviewRating` markup originated in pre-`T6` commits (`93606ea`, `5063f80`) and was removed during `T6`. Verified **0 occurrences** of `AggregateRating`, `aggregateRating`, `reviewRating`, `ratingValue`, `reviewCount`, `itemReviewed`, `itemprop=`, `itemtype=`, or `vocab=` across `index.html`, `src/`, `api/`, and `dist/**/*.html`. |
| **P4** | `G4` Brand query `bentoclay` (`31` impr, `2` clicks, pos `7.2`) vs two-word variations | Updated Homepage hero lead in [`HeroClayShowcase.jsx`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/src/components/HeroClayShowcase.jsx) to open directly with `"Bentoclay Tech (Bento Clay Tech) manufactures..."` (matching `/about`), and unified Navbar brand attributes to `Bentoclay Tech`. |
| **P5** | `G5` Informative & commercial query gaps across core product/category pages (`0` clicks) | Added **8 unique 110–143 word sections** on `/` (`#home-mfg-heading`), `/products` (`#catalog-pricing-heading`), `/applications` (`#what-is-attapulgite-heading`), `/faq` (`#faq-mineral-chem-heading`), and 4 product detail pages (`api-13a`, `premium-325`, `natural-powder`, `granules`), plus **4 unique technical sections** + Salt Gel vs API 13A comparison in [`blogData.js`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/src/data/blogData.js). Also fixed a markdown parser bug in [`BlogDetailPage.jsx`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/src/pages/BlogDetailPage.jsx) where `### Heading\nParagraph` blocks without blank lines previously swallowed body prose and lists inside `<h3>`. |
| **P6** | `G6` Money page (`/products/api-13a-section-12-attapulgite-powder`) had only `2` impressions (pos `73`) | Added exact match phrases (`API 13A`, `API 13 A`, `API Specification 13A Section 12`, `API 13A Section 12 attapulgite`), updated `specsHeading` to `API Specification 13A Section 12 Physical Specifications`, added the `attapulgite vs bentonite` drilling mud comparison section, and verified **7 main-content inbound links** to `/products/api-13a-section-12-attapulgite-powder` across `/`, `/products`, `/applications`, `/products/salt-gel-attapulgite-powder`, and 3 drilling/manufacturing blog posts. |
| **P7** | `G7` `"attapulgite market"` (`35` impr) irrelevant for a mineral manufacturer | Dropped as a commercial target; verified **0 occurrences** of `"attapulgite market"` across `index.html`, `src/`, `api/`, `public/*.{xml,txt}`, and `dist/`. |
| **P8** | `G8` US/UK (`189` impr) vs India (`24` impr, `2` clicks) + Mobile (`2` clicks, pos `30`) vs Desktop (`0` clicks, pos `67`) | Switched global `lang="en"` and `og:locale="en_US"` (no `hreflang`), expanded all first-mention `MT` references to `metric tons (MT)` / `1 metric ton (MT)` across all **24** built pages (`0` bare-`MT` first occurrences remaining) and [`RfqForm.jsx`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/src/components/RfqForm.jsx) unit selectors (`metric tons (MT)`, `containers (FCL)`), and verified local Mobile Chrome (`390x844`) CWV & floating action usability (bottom sticky bar removed per owner request). |
| **P9** | `G9` PDF data sheets lacked SEO document properties & HTTP canonical headers | Patched all 6 `/pds/*.pdf` (and root `public/PDS-*.pdf` copies) via `pdf-lib` with `Title: <Product Name> | Bentoclay Tech` and `Author: Bentoclay Tech` without altering visual body content; synced defaults in [`generate-pds-pdfs.mjs`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/scripts/generate-pds-pdfs.mjs); added explicit `Link: <https://bentoclayclaytech.com/pds/...pdf>; rel="canonical"` HTTP response headers in `vercel.json` and `.htaccess`. |
| **P10** | `G10` Need permanent baseline tracking before deploy | Created [`docs/gsc-baseline.md`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/docs/gsc-baseline.md) locking all Oct–Nov 2026 baseline numbers plus Day 30 / 60 / 90 comparison columns. |

---

## 4. Automated Regression Checks & Scope Boundaries

### Verified Locally on Built Artifacts (`dist/` & Codebase)
- **Prompt 1 + Prompt 2 Verification Suites (`verify_t1`–`verify_t12_http` + `verify_p2`):** Passed all local automated checks:
  - **`verify_p2`:** Verified single-hop `www` + trailing-slash `301` rules, all `6` `/pds/*.pdf` `Link: rel="canonical"` headers + PDF `Title`/`Author` metadata, zero forbidden tokens (`AggregateRating`, `reviewRating`, `attapulgite market`, `hreflang`, `www.bentoclay`), `lang="en"` & `og:locale="en_US"` on all `24` HTML files, `/` & `/about` brand phrasing, **12 unique `P5` sections** (`110–143` words each, zero duplication), exact API 13A phrases, **7 main-content inbound links** to `/products/api-13a-section-12-attapulgite-powder`, `0` bare-`MT` first occurrences across all `24` built pages, and `docs/gsc-baseline.md`.
  - **`T1`–`T11` Suite:** Verified `23/23` SSR/canonical/404 (`T1`), unique `<title>`/`<meta description>`/single `<h1>` (`T2`), RFQ lead grading + handler mock test (`T3`), `6/6` product 11-block structure (`T4`), valid JSON-LD graphs (`T6`), zero risky claims (`T7`), real `lastmod` `sitemap.xml` + `robots.txt` + `llms*.txt` (`T8`), `23/23` routes reachable at max depth 2 (`T9`), accessibility/contrast/floating mobile CTAs without sticky bottom bar (`T10`), and GA4 events/UTM capture (`T11`).
  - **`verify_t12_http` (`curl.exe` against ephemeral local HTTP server):** `23/23` canonical `200`, `5/5` trailing-slash/legacy `301`, `1` `404` unknown URL check, and `10/10` utilities/PDFs `200` (including all `6` PDF `Link: rel="canonical"` headers), `0` failures.
  - **Mobile Chrome CDP Audit (`390x844` with scroll CWV capture):**
    - `/` -> `FCP 340ms`, `LCP 340ms`, `CLS 0.006`, `0px` horizontal overflow, `StickyMobileBar` absent (`sticky=false`), floating Call/WhatsApp visible (`>=44px`), `justify` prose verified, `0` JS errors.
    - `/products` -> `FCP 104ms`, `LCP 104ms`, `CLS 0.0056`, `0px` overflow.
    - `/products/api-13a-section-12-attapulgite-powder` -> `FCP 124ms`, `LCP 124ms`, `CLS 0.0056`, `0px` overflow.
    - `/contact` -> `FCP 52ms`, `LCP 72ms`, `CLS 0.006`, `0px` overflow.
    - `/blog/api-spec-13a-section-12-attapulgite-standards` -> `FCP 48ms`, `LCP 64ms`, `CLS 0.0056`, `0px` overflow, clean separated `<h3>`/`<p>`/`<ul>` HTML (`longH3: 0` across all `8` blog articles).
- **T1 Step 0 Parity Verification (Live Pre-Deploy Site vs. New Pre-Rendered Build):**
  - *Live `https://bentoclayclaytech.com` (before deploying this branch):* Standard `curl -sL` on `/about`, `/contact`, `/faq` returned the client-only homepage `/index.html` shell (`<title>Bento Clay Tech | API 13A Attapulgite Powder Manufacturer India</title>`, homepage canonical `https://bentoclayclaytech.com/`, empty `<h1>`), while headless Chrome DOM (`--dump-dom`) mutated `<title>`, `<link rel="canonical">`, and `<h1>` after JS execution (explaining why Googlebot JS rendering indexed `/applications`, `/faq`, `/about`, `/blog`, while non-JS/AI crawlers saw only the homepage shell; spoofing `-A "Googlebot"` from a non-Google IP returned edge WAF `403 Forbidden`).
  - *New pre-rendered `dist/` build (`T1`–`T12` + `P1`–`P10`):* Preserves all existing canonical route paths without URL disruption while achieving exact SSR/HTML-DOM parity before JS hydration.
- **Repository Grep Checks:**
  - Zero occurrences of `<meta name="keywords">` in `index.html`, `src/`, `api/`, and `dist/**/*.html` (only a dormant string remains in legacy `scripts/clean-index-html.mjs`).
  - Zero occurrences of `AggregateRating`, `aggregateRating`, `reviewRating`, `ratingValue`, `reviewCount`, `itemReviewed`, or `"attapulgite market"` across `index.html`, `src/`, `api/`, and `dist/**/*.html`.
  - Zero occurrences of competing unconfirmed PIN `364004` or `Plot No. 12` in `index.html`, `src/`, `api/`, `public/*.{txt,xml}`, and `dist/**/*.html` (all active references unified on owner-confirmed `L.S. 341/P-2, Behind Manpasand Dhaba, Vallabhipur Highway, Kardej, Bhavnagar - 364060, Gujarat, India`).

### Requires Live Post-Deployment Verification (Not Testable Against Local Build Alone)
1. Production DNS, `http://` -> `https://` `301`, single-hop `www.bentoclayclaytech.com` -> `bentoclayclaytech.com` `301` (including `/pds/*.pdf`), and HTTP `Link: rel="canonical"` headers on Vercel.
2. Live `/api/rfq` delivery with real environment variables (`RESEND_API_KEY`, `GOOGLE_SHEET_WEBHOOK_URL`, Cloudflare Turnstile widget token verification).
3. Google Rich Results Test, Schema.org Validator, and external PageSpeed Insights / Mobile Lighthouse run (`Performance >= 90`) on live throttled HTTPS.
4. Real GA4 DebugView event stream and Search Console `Validate fix` submissions.

---

## 5. Open `TODO-CONFIRM` Items for Owner

Please confirm the following items before publishing or updating the live environment:

1. ~~**Confirmed Single Factory Address & PIN (`F6` — Resolved 9 Nov 2026):**~~
   - **Confirmed by Owner:** `L.S. 341/P-2, Behind Manpasand Dhaba, Vallabhipur Highway, Kardej, Bhavnagar - 364060, Gujarat, India`.
   - Updated in [`src/data/site.config.js`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/src/data/site.config.js), [`src/pages/AboutPage.jsx`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/src/pages/AboutPage.jsx), [`src/pages/ProductDetailPage.jsx`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/src/pages/ProductDetailPage.jsx), [`scripts/generate-pds-pdfs.mjs`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/scripts/generate-pds-pdfs.mjs), Footer, Contact, Terms, `PostalAddress` JSON-LD, `llms*.txt`, and all 6 PDS PDFs.

2. **API Spec 13A Moisture Limit (`F7`):**
   - Website copy listed `max 16.0%` (`10–14%` tested range) while `PDS-Attapulgite-API-13A-Section-12-Bentoclay-Claytech.pdf` lists `10.0% maximum`.
   - *Action:* Confirm which moisture specification matches your lab RP 13B-1 SOP and align [`src/data/products.js`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/src/data/products.js) (lines 119–121, 168) with [`scripts/generate-pds-pdfs.mjs`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/scripts/generate-pds-pdfs.mjs).

3. **API Spec 13A Monogram License & PDS Wording (`F8`):**
   - Current PDF generator (`scripts/generate-pds-pdfs.mjs` lines 158–159) still renders `"Certified API Spec 13A Section 12"` in `public/pds/PDS-Attapulgite-API-13A-Section-12-Bentoclay-Claytech.pdf` (and duplicate root `public/PDS-*.pdf` files).
   - *Action:* Supply your valid API Monogram license number if licensed; otherwise update lines 158–159 of `scripts/generate-pds-pdfs.mjs` to `"Manufactured to meet API Specification 13A, Section 12 physical requirements..."` and re-run `npm run generate-pds` (also confirm whether duplicate `public/PDS-*.pdf` copies outside `/pds/` can be deleted).

4. **Primary Business & Domain Email (`F9`):**
   - `dipak@bentoclay.com` and `bentoclayclaytech@gmail.com` both appear in company records.
   - *Action:* Confirm the primary commercial inbox and ideally provision a domain email on `@bentoclayclaytech.com` (e.g., `sales@bentoclayclaytech.com`), then update `EMAIL` in `src/data/site.config.js` plus `OWNER_SALES_EMAIL` / `RESEND_FROM_EMAIL`.

5. **Registrations & Quality Credentials:**
   - GSTIN, Import-Export Code (IEC), and any ISO 9001 certificate number/issuing scope.
   - *Action:* Provide verified numbers to display in the product trust row and About/Contact schema.

6. **Operational Supply & Spec Confirmations (`F10`, Spec Sections 5 & 6):**
   - Captive Bhavnagar mineral basin mine ownership (removed pending confirmation).
   - Confirmed Export MOQ (e.g., `1 FCL / 20 ft ~20–22 MT`) and Domestic Truckload MOQ (`MT`).
   - Sample dispatch policy (free vs freight-billed), payment terms (`L/C`, `T/T`), production lead times, and buyer auto-reply SLA (`RFQ_REPLY_SLA`, currently defaulting to `"within 2 working hours"` in `api/rfq.js`).
   - Product data sheet checks flagged in Section 5:
     - **Premium 325:** confirm `99.5% passing 325 mesh` vs PDS `98.5% max` and lab BET `210 m²/g`.
     - **Natural Powder:** confirm `120–150%` liquid holding figure & lot `pH 7.6`.
     - **Natural Granules:** confirm `180–220%` absorption figure & verify PDS `2.46*` specific gravity print vs `2.3–2.4` range.
   - Confirmed Indian supply states (`STATES_SERVED`) and active export countries (`COUNTRIES_SERVED` in `src/data/site.config.js`) + specific industrial corridors from Spec Section 6 (currently kept empty/generic rather than inventing shipments).

7. **Official Social & B2B Directory Profiles:**
   - `https://www.linkedin.com/in/bentoclayclaytech` (confirmed in `BentoClayTech_Extended_SEO_Keyword_Backlink_Master_2026.xlsx`, restored in `TopBar`, `Footer`, and `SOCIALS.sameAs`) and `https://twitter.com/Bentoclay` are active. Provide a dedicated LinkedIn `/company/` page URL (if created), YouTube, IndiaMART, or TradeIndia URLs to add to `SOCIALS.sameAs` in `src/data/site.config.js`.

8. **Vercel Serverless Environment Variables (Required for `/api/rfq` Live Delivery):**
   Set the following in Vercel Project Settings -> Environment Variables before testing live RFQ submissions:
   - `OWNER_SALES_EMAIL` *(verified recipient inbox)*
   - `RESEND_API_KEY` *(Resend API key for owner lead email + buyer 1-minute auto-reply with PDS link)*
   - `RESEND_FROM_EMAIL` *(verified sender domain, e.g. `Bentoclay Tech <sales@bentoclayclaytech.com>`)*
   - `GOOGLE_SHEET_WEBHOOK_URL` *(Apps Script or webhook endpoint receiving full RFQ JSON + `lead_grade` + UTMs)*
   - `TURNSTILE_SECRET_KEY` and `VITE_TURNSTILE_SITE_KEY` *(Cloudflare Turnstile bot protection)*
   - `RFQ_REPLY_SLA` *(optional; defaults to `within 2 working hours`)*

9. **`Premium 325` Waterproofing Formulation Validation (`P5`):**
   - [`src/data/products.js`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/src/data/products.js) and [`src/data/blogData.js`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/src/data/blogData.js) state honestly that formulators evaluate `Premium 325` as a rheology/anti-sag thickener alongside binders and should run lab trial panels.
   - *Action:* Confirm whether `Premium 325` is specifically lab-validated for commercial waterproofing membrane formulations (and share typical tested solids/dosage windows if you want dedicated formulation guidance added).

10. **Off-Page Brand Consistency (`P4`):**
    - Searchers typing `"bentoclay"` see mixed third-party directory names (`Bentoclay`, `Bento Clay Tech`, `Bento Clay`).
    - *Action:* Update your **Google Business Profile**, **IndiaMART**, **TradeIndia**, and **LinkedIn** company titles, descriptions, and website links to use **Bentoclay Tech** (`bentoclayclaytech.com`) consistently (plus note secondary `Bento Clay Tech` legal style in profile description).

---

## 6. Post-Deployment Verification & Owner Action Commands (`T12` + `P1`–`P10`)

After deploying to `https://bentoclayclaytech.com`, run these live checks:

```bash
# 1. Live URL status, canonical, <title>, and <h1> sweep across all 23 URLs
cat << 'EOF' > urls.txt
https://bentoclayclaytech.com/
https://bentoclayclaytech.com/products
https://bentoclayclaytech.com/why-us
https://bentoclayclaytech.com/applications
https://bentoclayclaytech.com/about
https://bentoclayclaytech.com/contact
https://bentoclayclaytech.com/blog
https://bentoclayclaytech.com/faq
https://bentoclayclaytech.com/terms-conditions
https://bentoclayclaytech.com/products/salt-gel-attapulgite-powder
https://bentoclayclaytech.com/products/api-13a-section-12-attapulgite-powder
https://bentoclayclaytech.com/products/attapulgite-natural-powder
https://bentoclayclaytech.com/products/flux-fine-200-attapulgite-powder
https://bentoclayclaytech.com/products/premium-325-attapulgite-powder
https://bentoclayclaytech.com/products/attapulgite-natural-granules-1-5mm
https://bentoclayclaytech.com/blog/salt-gel-grade-drilling-clay-spotlight
https://bentoclayclaytech.com/blog/api-spec-13a-section-12-attapulgite-standards
https://bentoclayclaytech.com/blog/premium-325-mesh-paint-thixotrope-guide
https://bentoclayclaytech.com/blog/flux-fine-200-foundry-core-wash
https://bentoclayclaytech.com/blog/natural-powder-agricultural-carriers
https://bentoclayclaytech.com/blog/natural-granules-absorbent-pet-care
https://bentoclayclaytech.com/blog/inside-bentoclay-quality-manufacturing
https://bentoclayclaytech.com/blog/custom-shade-and-color-formulation
EOF

for u in $(cat urls.txt); do
  echo "== $u"
  curl -sIL -o /dev/null -w "%{http_code} %{url_effective}\n" "$u"
  curl -sL "$u" | grep -oiE '<link rel="canonical"[^>]*>|<title>[^<]*</title>|<h1[^>]*>[^<]*' | head -3
done

# 2. Verify http -> https, single-hop www -> non-www, trailing slash 301s, PDF Link canonical headers, and 404
curl -sI http://bentoclayclaytech.com/ | grep -iE 'HTTP/|Location:'
curl -sIL https://www.bentoclayclaytech.com/products/salt-gel-attapulgite-powder | grep -iE 'HTTP/|Location:'
curl -sI https://bentoclayclaytech.com/about/ | grep -iE 'HTTP/|Location:'
curl -sI https://bentoclayclaytech.com/pds/PDS-Attapulgite-API-13A-Section-12-Bentoclay-Claytech.pdf | grep -iE 'HTTP/|Link:'
curl -sI https://bentoclayclaytech.com/robots.txt | head -n 5
curl -sI https://bentoclayclaytech.com/this-page-does-not-exist | head -1
```

**Owner Console & Search Setup Checklist (`P1`–`P10`):**
1. Add a **Domain Property** (`bentoclayclaytech.com`) in **Google Search Console** so both `www` and non-`www` URLs track inside one unified property alongside **Bing Webmaster Tools**; submit `https://bentoclayclaytech.com/sitemap.xml` and request indexing on all **23** canonical URLs (prioritizing `/products/api-13a-section-12-attapulgite-powder`).
2. In Search Console **Enhancements / Rich Results -> Review snippets**, inspect & trigger **Validate fix** (once live HTML replaces historical `AggregateRating` cache), and trigger **Validate fix** on any duplicate `www` / trailing-slash entries under **Indexing -> Pages**.
3. Verify `https://bentoclayclaytech.com/robots.txt` returns `200 text/plain` (per `P8` live edge check) and run **PageSpeed Insights / Chrome Mobile Lighthouse** on `/`, `/products`, `/products/api-13a-section-12-attapulgite-powder`, and `/contact` (confirming `Performance >= 90` on throttled 4G mobile).
4. In **Google Analytics 4 (`G-HXRECFVJ7G`)**, mark `generate_lead` as a **Key Event / Conversion**, and run **Google Rich Results Test** on `/products/api-13a-section-12-attapulgite-powder` and `/faq`.
5. Submit one end-to-end live test RFQ on `/contact#rfq` after adding Vercel environment variables to confirm owner email, buyer auto-reply email, Google Sheet CRM row, and GA4 `generate_lead` event.
6. Log Day 30 / Day 60 / Day 90 post-deploy metrics in [`docs/gsc-baseline.md`](file:///c:/Users/Dhaval/Downloads/BENTOCLAY-Website-main%20(1)/BENTOCLAY-Website-main/docs/gsc-baseline.md) against the 15 Oct – 7 Nov 2026 baseline.
