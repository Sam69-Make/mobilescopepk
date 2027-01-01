# MobileScopePk 2.0 — Data Verification Policy

## 1. Core Principle: No Guessing
- Never guess, estimate, or invent specifications, prices, variants, PTA statuses, or images.
- If a specification or detail is not confirmed by an official manufacturer source, leave it blank, `null`, or marked as unconfirmed/TBA rather than filling in assumptions.
- Treat device type differences accurately (for example, do not force smartphone-only assumptions onto feature phones where specs are not applicable or unconfirmed).

## 2. Source & Image Standards
- **Official Manufacturer Verification:** Verify phone specifications against official manufacturer announcements or official product documentation before marking a record as approved.
- **Reference Checking:** `WhatMobile` may be used as a reference check, but any spec or detail must be cross-checked against an official manufacturer source before approval.
- **Image Standard:** Every approved phone image must match the exact model and use a clean, consistent white background. Records missing a verified white-background image should not be treated as fully image-verified.

## 3. Categories (`Launched`, `Latest`, `Coming Soon`, `Old`)
- **`Coming Soon`:** Officially announced or upcoming models not yet generally available in market; only confirmed official specs may be recorded.
- **`Latest`:** Newly released models highlighted in active current listings.
- **`Launched`:** Officially launched and available models with verified core specs and a clean white-background model image.
- **`Old`:** Older or legacy models retained in catalog order without deleting historical records.

## 4. Approval Workflow (`pending` -> `review` -> `approved` / `rejected`)
1. **`pending`:** Default state for newly added or newly edited records; not eligible for live production publishing.
2. **`review`:** Record is under active inspection against official manufacturer sources, schema rules, and white-background image requirements.
3. **`approved`:** Record passes validation checks, has no duplicate ID or missing required core fields, follows the no-guessing rule, and is cleared for release to `main` / live deployment.
4. **`rejected`:** Record fails verification or contains inaccurate/unconfirmed data; returned for correction or held back from publishing.

## 5. Branch & Release Isolation
- All schema drafts, script updates, audit reports, and unapproved data changes must stay on the currently designated feature branch. Never assume a historical branch name is still active.
- The current audit and documentation work is assigned to `feature/mobilescopepk-audit`.
- Treat `main` as the stable/live branch. Do not commit directly to it or deploy from a feature branch without explicit release approval.
- Preserve existing branches, including `feature/mobilescopepk-v2` and `feature/mobilescopepk-v3`. Do not delete, overwrite, force-push, or merge them without separate inspection and approval.
