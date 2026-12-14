# MobileScopePk 2.0 — Project Audit (Milestone 1)

## Overview
- **Project:** MobileScopePk 2.0
- **Active Development Branch:** `feature/mobilescopepk-v2`
- **Production Branch:** `main` (kept isolated until data validation and approval checks pass)
- **Primary Data Container:** `window.MOBILESCOPE_PHONES` populated across modular `js/*-data.js` files

## Current Repository Structure & Findings
- **Data Files (`js/`):** Phone records are distributed across brand-specific and catalog `*-data.js` files (such as `nothing-data.js`, `gright-data.js`, `phones-data.js`, and other `*-data.js` files), while non-phone/separate files like `watches-data.js`, `trending-news.js`, and `main.js` are excluded from phone-only scans.
- **Schema (`data/schema/phone.schema.json`):** Updated on `feature/mobilescopepk-v2` to standardize core phone fields (`id`, `name`, `brand`, `deviceType`, `status`, `updated`), release/lifecycle categories (`Launched`, `Latest`, `Coming Soon`, `Old`), and `verification.approvalStatus` (`pending`, `review`, `approved`, `rejected`).
- **Validation & Reporting Scripts (`scripts/`):**
  - `scripts/validate-phone-data.mjs` scans `js/*-data.js` files (excluding `watches-data.js`), checks required core fields (`id`, `name`, `brand`), and detects duplicate IDs.
  - `scripts/generate-phone-report.mjs` scans `js/*-data.js` files (excluding `watches-data.js`), counts total phones, verified vs. pending records, and image presence, and outputs `data/reports/audit-summary.json`.

## Key Data Gaps Identified in Sample Audits
- **Placeholder & Blank Specs:** Several records contain placeholder strings (such as `Variant TBA`, `Chipset TBA`, `Camera TBA`) or empty strings (`""`) for fields like `battery` and `image`.
- **Missing Approval Metadata:** Existing sample records do not yet carry populated `verification` blocks (`approvalStatus`, `sourceUrl`, `imageWhiteBgVerified`, `noGuessingConfirmed`).
- **Category Alignment:** Existing `status`, `isLatest`, and `isComingSoon` fields need consistent mapping to the four target lifecycle categories (`Launched`, `Latest`, `Coming Soon`, `Old`) during review.

## Milestone 1 Readiness Checklist
- [x] Isolate v2 changes on `feature/mobilescopepk-v2` while keeping `main` untouched
- [x] Place `validate-phone-data.mjs` and `generate-phone-report.mjs` under root `scripts/`
- [x] Update both scripts to scan multi-file `js/*-data.js` records
- [x] Commit updated `data/schema/phone.schema.json` on `feature/mobilescopepk-v2`
- [ ] Run validation and report generation to inspect baseline counts and duplicates
- [ ] Complete Admin Dashboard approval workflow design and field mapping
- [ ] 
