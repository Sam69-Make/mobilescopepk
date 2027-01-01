# MobileScopePk 2.0 — Master Blueprint v1

**Document status:** Draft for project-wide approval\
**Prepared:** 1 January 2027\
**Repository snapshot inspected:** `2d859a4c7027d75673f92973482b7e88d8c13087` (ZIP archive dated 20 December 2026)\
**Working branch shown in the latest Codespaces terminal outputs:** `main`\
**Implementation status:** No implementation changes made during the audit\

---

## 1. Purpose of this document

This is the central reference for planning MobileScopePk 2.0. It consolidates:

- Existing repository and catalogue findings.
- Confirmed issues discovered during read-only inspection.
- Previously agreed product and data requirements.
- The desired data, verification, publishing, and page architecture.
- A safe, staged implementation and testing plan.

This is a **blueprint, not a claim that the proposed systems already exist**. Existing implementation, verified behaviour, proposed design, and unresolved decisions are identified separately.

### Status vocabulary

| Status | Meaning |
|---|---|
| **Implemented** | Code or interface exists in the inspected snapshot. It may still need testing. |
| **Verified** | The specific behaviour or count was checked with repository inspection or a read-only test. |
| **Needs improvement** | Some implementation exists, but a known gap, bug, or mismatch remains. |
| **Not found** | No corresponding implementation was found in the inspected files/searches. |
| **Research pending** | Requires authoritative sources, further code inspection, or a product decision. |
| **Planned** | Requirement agreed for the future system; not yet implemented. |

“Implemented” must never be treated as “Verified”. A field being present must never be treated as proof that its contents are accurate.

---

## 2. Product vision and scope

MobileScopePk is a **Pakistan-focused mobile information platform**. Its primary job is to provide trustworthy phone information for people researching devices in Pakistan: model identity, detailed specifications, Pakistan market availability, PKR price context, PTA context, comparisons, buying guidance, and useful mobile tools.

The goal is not to rebuild the site blindly. The existing catalogue and useful page functionality must be preserved, audited, improved, and tested.

### Core principles

1. **No guessing:** Never invent specifications, prices, launch dates, colour variants, images, network bands, PTA status, or availability.
2. **Source-backed facts:** Keep evidence and verification status with the data. Use official manufacturer sources for manufacturer specifications and official/regulatory sources for relevant market or PTA claims.
3. **Pakistan first:** Pakistan Market Status and PKR price information drive Pakistan-specific categories and buying guidance.
4. **Global and Pakistan status are separate:** A global announcement or foreign availability does not prove that a phone has launched in Pakistan.
5. **Preserve historical records:** Keep all existing 2,125 records until a reviewed migration says otherwise. Do not delete or replace records in bulk.
6. **Honest missing-data display:** Missing or unverified fields must remain clearly missing/unverified. Never substitute another phone’s specification or generic marketing text as if it were a verified fact.
7. **One source of truth:** All public pages and tools should consume the same validated catalogue and shared eligibility rules.
8. **Incremental delivery:** Backup first, one controlled change at a time, then tests before proceeding.

### Explicitly out of scope for the initial Pakistan release

- Complex multi-country pricing aggregation.
- Automatic foreign currency conversion and local tax calculations for every country.
- Treating a global launch as a Pakistan launch.

International visitors should not be misled by Pakistan-specific price or status labels. A future international pricing project can be considered separately.

---

## 3. Repository baseline and audit evidence

### 3.1 Snapshot and branch context

The uploaded repository ZIP contains commit `2d859a4c7027d75673f92973482b7e88d8c13087` and 71 archive entries/files as inspected. The recent Codespaces outputs showed the working branch as `main`, with a clean working tree after read-only commands. Remote branches previously observed included:

- `origin/main`
- `origin/feature/mobilescopepk-v2`
- `origin/feature/mobilescopepk-v3`

The ZIP’s `docs/PROJECT-AUDIT.md` still describes `feature/mobilescopepk-v2` as the active development branch and `main` as isolated production. That document is stale relative to the later terminal outputs. Before any write, fetch/inspect current branch tips and remotes again. Do not delete or overwrite any branch based only on this blueprint.

### 3.2 Main repository structure observed

Important areas include:

- `index.html` — homepage/catalogue.
- `phone.html` — dynamic phone-detail page.
- `compare/index.html` — comparison page.
- `admin/index.html` — verification/admin queue interface.
- `pta-imei.html` — IMEI/TAC and PTA guidance tool.
- `phone-spec-editor.html` — phone specification editor.
- `js/phones-data.js` — base data file.
- `js/*-data.js` — brand-specific data files.
- `js/main.js` — homepage catalogue, filters, saved phones, account/profile UI, and related behaviour.
- `data/schema/phone.schema.json` — current phone schema.
- `scripts/validate-phone-data.mjs` — custom validator.
- `scripts/generate-phone-report.mjs` — audit report generator.
- `.github/workflows/validate.yml` — data validation workflow.
- `sitemap.xml` and `robots.txt` — static crawl files.
- `docs/DATA-VERIFICATION-POLICY.md` and `docs/PROJECT-AUDIT.md` — existing policy/audit documents.

The ZIP also contains legal pages, SIM packages, speed test, troubleshooting, and updates/news pages.

### 3.3 Catalogue counts verified during the audit

| Measure | Result | Status |
|---|---:|---|
| Total phone records after loading homepage data scripts | 2,125 | Verified |
| Unique IDs after loading homepage data scripts | 2,125 | Verified |
| Duplicate IDs in that loaded set | 0 | Verified |
| Brand data files scanned | 28 (including the base data file in page loading) | Verified in the relevant audit run |
| Parse/runtime errors in the five-page data-loading simulation | 0 | Verified in that simulation |

Brand distribution in the 2,125-record homepage dataset:

| Brand | Records | Brand | Records |
|---|---:|---|---:|
| Samsung | 7 | Infinix | 89 |
| Honor | 128 | Oppo | 139 |
| Realme | 156 | Nokia | 123 |
| Xiaomi | 187 | Vivo | 237 |
| Huawei | 112 | Apple | 75 |
| Tecno | 107 | ZTE | 27 |
| Sparx | 30 | Dcode | 20 |
| QMobile | 224 | Lenovo | 85 |
| Sony | 32 | Nothing | 11 |
| itel | 83 | OnePlus | 38 |
| Telenor | 7 | Alcatel | 31 |
| HTC | 42 | GRight | 8 |
| GFive | 31 | VGOTEL | 22 |
| Google Pixel | 33 | Motorola | 41 |

These counts are a baseline, not a guarantee that every record is complete or verified.

### 3.4 Page-by-page script loading results

The read-only simulation loaded each page’s external phone data scripts in the order written in its HTML. Results:

| Page | Records loaded | Finding |
|---|---:|---|
| Homepage | 2,125 | Base data + brand data files |
| Phone detail | 2,125 | Base data + brand data files |
| Compare | 7 | Only `js/phones-data.js` loaded |
| Admin | 2,118 | Brand files loaded, but base 7 Samsung records omitted |
| PTA/IMEI | 7 | Only `js/phones-data.js` loaded |

This is a confirmed data-loading inconsistency. The compare and PTA/IMEI pages do not currently receive the complete catalogue. The admin page receives the brand-file set but misses the 7 records in the base file.

### 3.5 Data-quality and validator baseline

The custom validator was run and reported:

| Validator measure | Result |
|---|---:|
| Files scanned | 28 |
| Parse errors | 0 |
| Total records | 2,125 |
| Unique IDs | 2,125 |
| Duplicate IDs | 0 |
| Missing core fields | 931 |
| Schema issues | 482 |
| Banned placeholder phrase count | 0 |

All 931 missing-core-field cases were identified as missing `deviceType`.

Observed values across the dataset:

| Field | Value | Count |
|---|---|---:|
| `deviceType` | Smartphone | 1,052 |
|  | Feature Phone | 135 |
|  | Tablet | 4 |
|  | Smartwatch | 1 |
|  | Foldable Smartphone | 2 |
|  | Missing | 931 |
| `ptaStatus` | PTA Approved | 1,498 |
|  | Unverified | 153 |
|  | PTA Expected | 253 |
|  | Expected | 221 |
| `marketCategory` | Latest | 85 |
|  | Coming Soon | 153 |
|  | Old | 13 |
|  | Missing | 1,874 |
| `verification.approvalStatus` | pending | 155 |
|  | review | 91 |
|  | incomplete | 5 |
|  | Missing | 1,874 |

The 482 reported schema issues reconcile to the values rejected by the current custom rules: 474 PTA labels (`PTA Expected` and `Expected`), 3 device-type labels (`Smartwatch` and `Foldable Smartphone`), and 5 `incomplete` approval statuses. This reconciliation describes the validator’s present rules; it does **not** prove that the source data is factually wrong.

Important implementation fact: `validate-phone-data.mjs` uses its own hard-coded sets and does not validate records against `data/schema/phone.schema.json`. The current JSON Schema is therefore not the single authoritative validation engine.

### 3.6 Images, galleries, sources, and colours

Audit findings:

- No local image files were found in the repository’s image extensions scan.
- No `images/` directory was found in the inspected top-level directory structure.
- All 2,125 records had no usable primary `image` value in the audit result.
- All 2,125 records had an empty gallery in the audit result.
- No record was marked `imageWhiteBgVerified: true` in that audit.
- `verification.sourceUrl` was populated with a usable URL on 7 records; the seven observed domains were `www.whatmobile.com.pk`.
- A recursive field-path scan found an `image` property in 1,431 records and a `gallery` property in 251 records, but the sample values shown for those fields were empty or empty arrays.
- Colour coverage was 43 records in one shallow count and 48 records containing `specs.colors` in a recursive scan. These counts use different detection logic and must be reconciled before being treated as a final metric.

No conclusion should be made that an image is verified just because an image URL is present. Exact-model matching, source, rights/usage status, background, view, and colour variant need separate checks.

### 3.7 Current page and feature behaviour observed

**Homepage / `js/main.js`**
- Basic search, brand and advanced filters, quick tags, saved phones, comparison selection, and pagination are implemented.
- Initial catalogue page size is 48, with a Load More mechanism.
- Main homepage data eligibility uses `isPublicReady !== false`. Missing `isPublicReady` values therefore pass this particular test.
- The public-phone helper in Motorola’s data file applies special readiness filtering to Motorola only. This is not a consistent all-brand publishing policy.
- A full, dedicated catalogue sorting feature was not found in the inspected search. Sorting behaviour should be re-audited before implementation.
- Filter logic relies on a mix of top-level properties and some parsed text. Nested `specs` values may not be considered consistently.
- Screen-size range matching and flagship/Coming Soon classification were identified as needing correction or explicit tests.

**Motorola data processing**
- `motorola-data.js` merges current records with Motorola models through an ID map, then clears and repopulates the global array with the normalized result.
- It does not simply erase other brands because existing records are first copied into the map.
- If a Motorola ID already exists, the pre-existing record wins over the new model entry in that merge.
- Motorola readiness is based mainly on non-empty chipset, display, and battery text (with a stub-ID exclusion). This is not equivalent to full official verification.
- The helper returns all non-Motorola records, regardless of equivalent verification status, while applying a special `isPublicReady` condition to Motorola.

**Phone detail page**
- Loads all 2,125 records but searches the raw global dataset without a consistent approval/publication gate.
- Missing top-level key specs may display generic fallback text such as brand + “Octa-Core Processor”, generic RAM/storage, camera, or battery text.
- The detail table uses a `Model spec check` fallback for certain missing values.
- No visible use of `verification.approvalStatus` or per-field sources was found in the inspected detail-page script.
- SEO description and FAQ structured data reuse generic specification fallbacks.
- Product structured data sets `InStock` when numeric price is present and the price is not labelled Expected; it does not first prove Pakistan market availability.
- Static page copy claims verified specifications, which should be aligned with actual record-level approval and evidence.

**Compare page**
- Loads only the 7 base Samsung records.
- Missing model fields can be filled from `fallbackModels`, potentially showing another sample model’s information as though it belongs to the selected device.
- The comparison UI allows up to four slots, while the save routine stores only the first three IDs. This slot/persistence behaviour should be reconciled.
- Current comparison fields are limited to price, PTA/market label, processor, storage, camera, and battery.

**Admin dashboard**
- Loads 27 brand data scripts, but not the base `phones-data.js` file; the 7 base Samsung records are missing from the admin dataset.
- `normalizeRecord()` reconstructs the verification object using a limited list of fields. Future verification fields could be dropped unless preservation is redesigned.
- Approving requires name, brand, device type, a no-guessing checkbox, and one source URL; it does not validate completeness of all required specification fields or image proof.
- The source URL is labelled as an official manufacturer source, but the UI does not itself prove the entered URL is official.
- `setStatus()` mutates the in-memory `records` array. The inspected admin code does not persist changes to a database/API or localStorage.
- Export buttons place JSON in a textarea. A manual export/repository update is needed to make edits durable.
- Admin sets `updated` to a hard-coded `Dec 2026` string; this needs a controlled date strategy.
- Device type and approval status choices do not fully cover all observed legacy values.

**PTA/IMEI tool**
- Loads only the 7 records in `phones-data.js`.
- Performs a 15-digit length check and Luhn checksum.
- Looks for a local TAC/IMEI match and has one hardcoded TAC entry in the inspected code.
- Offers PTA DIRBS and SMS 8484 links.
- The inspected code does not call a live PTA/DIRBS API. A checksum pass or local model match must not be described as live PTA approval.

**Account, favourites, reviews, and email**
- Account/profile data is stored in localStorage.
- Favourites and compare IDs are stored in localStorage.
- Reviews are saved in localStorage with model-specific keys, so they are local to that browser rather than shared across all visitors.
- An email-opt-in path POSTs data to an external Cloudflare Worker. The Worker backend was not included in the ZIP, so its storage, security, consent records, and unsubscribe handling remain unverified.
- No full registration/login/authentication/password recovery or cross-device account sync was found in the inspected source.

**Price history, news, and video reviews**
- A repository search for `priceHistory`, `price_history`, `historicalPrice`, `priceLog`, and `priceTrend` returned no matches.
- The updates page contains three static market-update cards dated December 2026.
- The Genuine Video Reviews section is placeholder copy describing future verified entries.
- No dynamic editorial/news CMS or actual video-review publishing database was found in the inspected files.

**Phone Spec Editor**
- `phone-spec-editor.html` references `./phones-data.js`, while the observed data file is `js/phones-data.js`. This is a likely incorrect relative path and needs a browser/network check before repair.

**SEO / sitemap / domain**
- `sitemap.xml` contains 6 static URLs.
- No sitemap-generation reference was found in the inspected `scripts/`, `.github/`, and `wrangler.jsonc` files.
- No individual phone detail URLs were present in the six sitemap entries.
- `index.html`, `sitemap.xml`, and `robots.txt` contain the current `workers.dev` domain.
- The permanent custom domain is not yet confirmed in this blueprint. Do not replace the current domain until the selected production domain is available and deployment is planned.
- Dynamic phone detail canonical and structured-data generation exists, but needs testing against stable canonical URL rules and the final domain.

---

## 4. Product and data requirements

### 4.1 Phone record identity and preservation

- Preserve the existing 2,125 records and IDs during all migrations.
- No bulk deletion, mass renaming, or blind replacement.
- Keep stable IDs/slugs; changes to a public slug require a redirect/canonical plan.
- Deduplication must be by reviewed stable identity, not only similar names.
- Any data migration must produce before/after counts, ID diff, and a reversible backup.

### 4.2 Recommended logical data model

The exact schema must be designed and tested before migration. The following is the target model, not a claim about current implementation.

**Phone identity**
- `id`, `slug`, official model display name, brand/manufacturer, aliases, device category/type, form factor, and model/variant identity.
- Preserve actual device classes. Do not silently convert Smartwatch, foldable, modem, wingle, feature phone, or tablet records into Smartphone.
- Consider representing foldable as a form factor distinct from the broad device type, but only after reviewing existing records and deciding a migration map.

**Specifications**
- Keep detailed fields such as network technologies and bands, announced dates, dimensions, weight, SIM, colours, display type/size/resolution/refresh rate, OS/UI, chipset/CPU/GPU, card slot, memory variants, rear/front cameras, video, audio, connectivity, battery, charging, sensors, and build/protection.
- Preserve existing top-level legacy fields during migration. Do not remove or rename fields until all consumers have been mapped and tests exist.
- Store structured variants where different RAM/storage or regional configurations exist; do not combine distinct variants into misleading single facts.

**Global launch status**
- A separate field for global lifecycle: unknown, rumoured (only if editorial policy permits), announced, launched, discontinued, or another explicitly approved value.
- Store global announcement/launch dates and the sources supporting them.

**Pakistan market status**
- Separate status such as `unknown`, `not-launched`, `coming-soon`, `launched`, or `discontinued` (final enum to be reviewed).
- Store Pakistan launch date, market evidence, and last checked date.
- A global launch or foreign retail listing must not set Pakistan status to launched.
- Pakistan Latest / Prices / Coming Soon views must derive from Pakistan-specific rules, not global launch status alone.

**Price data**
- Keep Pakistan price in PKR as the primary initial-release scope.
- Distinguish official retail price, observed market price, expected/unconfirmed price, and unavailable price.
- Store the price source, effective date, collection date, variant, and region/city when known.
- Expected prices must not be emitted as live Product Offers or treated as confirmed prices.
- No complex country-by-country international tax or currency aggregation in the initial release.

**PTA status**
- Keep PTA/device registration status separate from manufacturer specifications and market launch status.
- Distinguish verified official status, tax/registration information, expected/unverified labels, and unknown.
- Only claim live official status when the relevant official service/API actually confirms it.

### 4.3 Field-level verification model

The existing single `verification.sourceUrl` is not enough for a large specification database. The target design should support per-field evidence, for example:

- Field name / specification key.
- Value and unit.
- Verification status (`unverified`, `under-review`, `verified`, `not-officially-disclosed`, `not-applicable`, etc.; final enum to be agreed).
- Source URL and source type.
- Source publication/effective date when available.
- Date checked and reviewer/verification actor.
- Notes and conflict resolution.

A record-level approval state should summarise the record, but it must not falsely imply every field has the same evidence. Keep separate verification for images, launch status, Pakistan price, PTA claims, and specifications.

### 4.4 Source policy

- Official manufacturer product pages, specification pages, launch announcements, and official press releases are primary evidence for manufacturer specifications.
- Official Pakistani market/manufacturer announcements and authorised local sources should support Pakistan launch claims.
- Official PTA/DIRBS sources should support regulatory status guidance.
- WhatMobile may be used for Pakistan reference checking and discovery, but the existing Data Verification Policy requires official manufacturer cross-check before a record is approved.
- Third-party databases may provide leads or corroboration, but must not be represented as official manufacturer evidence.
- Save source URLs and date checked. Avoid storing a source domain without the exact page supporting the field.
- If authoritative evidence cannot be found, preserve the record and mark that field unknown/unverified instead of guessing.

### 4.5 Image and colour requirements

For each model/variant, target:
- Exact-model primary image.
- Front/back/side or other official angles where available.
- Gallery entries with view/angle, colour, variant, source, and image URL/path.
- White-background verification state.
- Exact-model match review.
- Usage/rights status before publishing externally sourced image assets.
- Colour selector linked to the matching image set, not just colour-name text.

Do not fabricate white-background images or colour variants. Where an appropriate image is unavailable, show a clear placeholder and do not claim the model has a verified photo gallery.

---

## 5. Shared publishing and data-access architecture

### 5.1 One catalogue source for all pages

The homepage, phone detail, compare, admin, PTA/IMEI lookup, and future tools should not each load different incomplete subsets.

Target a shared loader/data module that:
1. Loads the full catalogue in a defined order.
2. Validates the data shape.
3. Exposes consistent access methods.
4. Separates raw/admin records from public records.
5. Applies one documented eligibility policy.
6. Provides consistent helpers for image, price, status, and specification fields.

Avoid each HTML page repeating its own script list. The first implementation should be incremental and should preserve existing files until dependency mapping and browser tests prove a safe replacement.

### 5.2 Public eligibility policy

The current `isPublicReady !== false` rule is too permissive because missing readiness values pass. The current Motorola-only special filtering is inconsistent.

Create one explicit shared publication policy. It must distinguish:
- Record exists in the internal catalogue.
- Record is being researched/reviewed.
- Record is approved for public facts/specifications.
- Individual fields are verified or unverified.
- Record is eligible for a specific public surface (catalogue card, full specification page, price offer, image gallery, etc.).

Do not flip a strict all-record public filter on without a staged migration. First measure how many records qualify and agree how to handle historical/basic listings so the site does not silently lose catalogue coverage. No record may be labelled “verified” unless the required verification checks pass.

### 5.3 No substitution rule

- Never populate a selected phone’s missing processor, battery, camera, RAM, storage, price, or image from another model or a generic assumption.
- Display “Not verified”, “Not officially disclosed”, “Not applicable”, or an appropriate neutral state.
- Search/filter code may read the record’s own values, including structured nested fields, but must not infer missing facts from brand/model names.

---

## 6. Page and feature roadmap

### 6.1 Homepage and catalogue

**Preserve/improve:**
- Search, brand filters, budget/price filters, RAM, camera, processor, screen size, network, OS, device type, and quick filters.
- Pagination / Load More and current useful sections.
- Favourites and compare entry points.

**Required work:**
- Fix range semantics, especially screen-size filters.
- Make all filters read from normalized structured fields or reliable shared accessors.
- Test top-level and nested specifications consistently.
- Replace price/name-based “flagship” guesses with a curated or evidence-backed classification, or remove the misleading tag.
- Derive Coming Soon/Latest/Launched/Old from Pakistan market status and documented rules.
- Add explicit sorting: PKR price low-high/high-low, newest Pakistan launch, recently updated, brand A–Z, RAM/storage where reliable.
- Define how unknown, expected, and unverified prices are handled by sorting.
- Test filters with fixtures for missing, null, malformed, and not-applicable values.

### 6.2 Phone detail page

- Add record-level verification and field-level source visibility.
- Remove generic specification fallbacks from visible facts, SEO descriptions, FAQs, and structured data.
- Use honest missing-data states.
- Display global and Pakistan market status separately.
- Display Pakistan price type and source date; do not imply expected prices are confirmed offers.
- Align product availability schema with real Pakistan market state; do not hardcode `InStock` merely because a numeric price exists.
- Show image/gallery/colour variants only when assets and mappings are verified.
- Test canonical URLs, metadata, structured data, and empty/partial phone records.

### 6.3 Comparison tool

- Load the complete shared catalogue.
- Remove `fallbackModels` substitution for real phone facts.
- Show unavailable/unverified values honestly.
- Compare matching variants fairly (RAM/storage variant, region, model identity).
- Add useful fields such as display, chipset, memory, camera, battery/charging, connectivity, launch/market status, price source, and verification state as reliable data becomes available.
- Reconcile UI slot limit and saved-ID limit (currently UI permits four, save routine keeps three).
- Persist selections through local storage initially; later sync to authenticated accounts if that feature is approved.

### 6.4 Admin and editorial workflow

Target admin capabilities:
- Load all records, including the base 7 Samsung records.
- Search/filter by brand, device type, lifecycle, Pakistan status, verification status, missing fields, missing sources, image gaps, and stale checks.
- Edit structured specs and variants without dropping unknown metadata.
- Manage field-level sources and review history.
- Review images and colour mappings.
- Approve/reject with explicit criteria and rejection reasons.
- Validate URLs and required evidence; a checkbox alone cannot prove verification.
- Show an audit log of who changed what and when.
- Save durably through a controlled backend or a safe versioned export/import process. Current in-memory changes are not permanent.
- Protect admin actions with authentication/authorization before exposing any production write capability.
- Preserve future verification fields when normalizing/importing records.

### 6.5 PTA/IMEI tool

- Load the shared catalogue if catalogue matching is part of the tool.
- Clearly label checksum result, local model/TAC identification, and official PTA/DIRBS status as separate outputs.
- Do not imply Luhn pass means device is PTA approved.
- Do not imply a local TAC match means the IMEI is valid/registered.
- Use official DIRBS/8484 paths for actual verification guidance. Any future API integration must be formally supported and tested.
- Review privacy/data handling before transmitting any IMEI to third parties.

### 6.6 Phone Spec Editor

- Fix and test the observed relative script path issue.
- Ensure the editor uses the shared catalogue and current schema.
- Add validation and safe export; prevent accidental overwrite or loss of fields.
- Do not treat client-side editor access as secure admin authentication.

### 6.7 Accounts, favourites, and reviews

**Current:** local browser profile, favourites, compare IDs, and local-only reviews exist. Email opt-in calls an external Worker whose backend was not included in the repository snapshot.

**Planned:**
- Decide whether full accounts are necessary for the first release.
- If built, implement secure server-side authentication and user data storage; do not store passwords or sensitive identity data in localStorage.
- Sync favourites and compare lists only after account persistence exists.
- Store reviews in a shared database with moderation, abuse prevention, clear community guidelines, and privacy controls.
- Do not represent a review as verified purchase unless that claim is actually supported.
- Review email consent, unsubscribe, retention, security, and Worker backend before expanding email collection.

### 6.8 Price history and price intelligence

- Build a dated PKR price observation model.
- Record model/variant, source, price type, date observed, region/city where known, and confidence/verification.
- Keep expected/unconfirmed prices separate from observed prices.
- Build charts and price movement summaries only when enough reliable history exists.
- Never generate historical values retroactively by guesswork.
- Add price alerts only after a reliable data source and account/consent design exist.

### 6.9 News, video reviews, and editorial content

- Replace static placeholder cards with a maintainable editorial content process.
- Store title, author, source, publish date, update date, canonical URL, and editorial/review status.
- Publish genuine hands-on video reviews only when actual content exists.
- Separate news, editorial opinion, manufacturer claims, and independently tested results.
- Add correction/update policy and clear review methodology.

### 6.10 Utility pages

Audit and test SIM packages, speed test, troubleshooting, news/updates, legal pages, and navigation. Confirm every link, form, calculator, responsive state, and external integration works. Update legal/privacy text to match the real data collection and account/review/email systems.

---

## 7. Competitor benchmark and MobileScopePk differentiation

Use the previously agreed competitor research as a feature benchmark, not as a reason to copy another site’s design or text.

| Benchmark | Capability to learn from | MobileScopePk adaptation |
|---|---|---|
| GSMArena | Broad phone database and comparison depth | Preserve broad catalogue; improve source traceability and Pakistan context |
| PhoneArena | Transparent testing and evaluation | Publish methodology and scores only when genuine tests are performed |
| 91mobiles | Finder and filtering experience | Build accurate, structured filters and budget-based discovery |
| TechRadar | Expert reviews and buying guides | Produce original, clearly attributed editorial content |
| WhatMobile | Pakistan prices, launch information, and local coverage | Maintain Pakistan-specific market status and PKR price evidence; cross-check manufacturer facts |

Potential MobileScopePk differentiators:
- Separate global and Pakistan launch status.
- Field-level source and verification transparency.
- Honest handling of missing or conflicting information.
- Pakistan-focused price evidence and PTA guidance.
- Reliable comparison with no cross-model substitution.
- Practical buying tools, troubleshooting, SIM/network resources, and user-saved lists.

---

## 8. SEO, indexing, and domain plan

### Technical foundations
- Confirm the permanent production domain before changing canonical URLs.
- Align canonical tags, Open Graph URLs, structured-data URLs, sitemap URLs, and `robots.txt` to one chosen domain.
- Build an automated sitemap from eligible canonical pages, including phone URLs only when their publishing/indexing policy is agreed.
- Exclude duplicate, parameter-noise, non-canonical, private, admin, and low-value URLs as appropriate.
- Validate sitemap XML, canonical resolution, status codes, robots rules, and redirects.
- Do not publish `InStock` or price offers without sufficient evidence.

### On-page and content quality
- Unique, accurate phone titles and descriptions.
- No generic/invented specifications in metadata or FAQ schema.
- Clear sources, updated dates, market status, and editorial ownership.
- Strong internal links between brand pages, phone details, comparison, buying guides, and relevant tools.
- Useful original buying guides and explainers; avoid thin, repetitive programmatic pages.
- Accurate alt text only for real images.

### Structured data
- Review Product/Offer/Breadcrumb/FAQ usage against actual visible content and current structured-data policies before release.
- Only emit claims supported by the record and page.
- Validate structured data using appropriate testing tools before deployment.

### Search Console and launch
- Connect the chosen custom domain and verify ownership.
- Submit the final sitemap after it is valid and deployed.
- Monitor indexing, canonical selection, crawl issues, rich-result errors, and page experience.
- Do not assume submitting a sitemap guarantees indexing or rankings.

---

## 9. Recommended implementation sequence

This sequence is deliberately cautious. Each milestone needs a checkpoint and tests before the next one.

### Milestone 0 — Freeze and backup
1. Confirm current local branch, remote branches, commit, and working tree.
2. Fetch remote references; inspect `main`, `feature/mobilescopepk-v2`, and `feature/mobilescopepk-v3` before choosing a development branch.
3. Create a backup/checkpoint and record the 2,125-ID baseline.
4. Do not modify production `main` directly without a release decision.

**Exit criteria:** Reproducible baseline, backup, clean working tree, branch plan documented.

### Milestone 1 — Requirements and data architecture
1. Finalize record model, enums, source model, field-level verification, status separation, variant model, and price observation model.
2. Map all current legacy fields to proposed fields.
3. Produce a migration report only; do not rewrite the catalogue yet.
4. Resolve ambiguous device types and legacy PTA labels through evidence and explicit mapping rules.

**Exit criteria:** Approved schema and reversible migration map.

### Milestone 2 — Validation and shared catalogue access
1. Make schema validation authoritative or demonstrably synchronized with custom validation.
2. Add tests for all legacy values before changing enums.
3. Build shared catalogue loader/accessors.
4. Make all pages load the same complete dataset.
5. Define public visibility and field display policy.

**Exit criteria:** 2,125 records preserved; all page counts and ID sets match expected results; no unapproved data falsely labelled verified.

### Milestone 3 — Public data correctness
1. Remove incorrect comparison and phone-detail fallbacks.
2. Fix filter semantics and add sorting.
3. Implement separate global/Pakistan statuses.
4. Improve phone detail verification/source display and market-aware SEO schema.
5. Fix spec-editor path and data safety.

**Exit criteria:** Test fixtures prove no cross-model value substitution; filtering, status and page detail tests pass.

### Milestone 4 — Admin and content operations
1. Restore complete admin dataset loading.
2. Preserve all metadata in edit/import/export.
3. Implement durable, authenticated save workflow or an approved safe Git/export workflow.
4. Add audit history and approval criteria.
5. Review email Worker and consent behaviour.

**Exit criteria:** Admin edits survive reload through the approved persistence mechanism; unauthorized edits are blocked; export/import round-trip preserves all fields.

### Milestone 5 — Images and verification programme
1. Prioritize models by Pakistan demand/current relevance.
2. Collect official specification evidence and image assets.
3. Review exact model/variant, image rights, white background, angles, and colour mapping.
4. Record individual field/image verification metadata.
5. Keep unknowns blank/unverified.

**Exit criteria:** Every approved record passes the written criteria; unverified records remain clearly identified.

### Milestone 6 — Comparison, PTA, accounts, reviews, price history, editorial
Implement each as a separate feature with independent requirements, security/privacy review, and tests. Avoid bundling several risky features into one large change.

### Milestone 7 — SEO, performance, accessibility, and release
1. Confirm custom domain.
2. Align canonical/OG/schema/robots/sitemap.
3. Validate individual phone URLs and redirects.
4. Test mobile responsiveness, keyboard access, forms, image performance, and Core Web Vitals.
5. Run validator, page tests, link checks, and manual smoke tests.
6. Deploy via the agreed release branch and monitor after deployment.

---

## 10. Required testing and safety gates

### Data integrity gates
- Total records and unique IDs compared before/after every migration.
- No unexplained record loss or duplicate creation.
- Brand counts and IDs diff reviewed.
- Required fields and enum values validated.
- Source URL and field-level evidence checked.
- No data values silently inferred during normalization.

### Page behaviour gates
- Every page loads the same intended catalogue or an explicitly documented subset.
- Search, filters, sorting, compare, favourites, and detail links work.
- Empty/missing fields render honestly.
- No cross-model fallback values.
- Expected prices are not presented as confirmed offers.
- Pakistan availability is not inferred from a numeric price alone.
- PTA checksum/TAC results are not misrepresented as live PTA approval.

### Admin and security gates
- No production write action without authentication/authorization.
- Edits persist through the intended mechanism.
- Import/export round-trip retains unknown and future metadata.
- Source evidence is reviewable.
- Consent and unsubscribe behaviour are tested before email collection is expanded.

### Release gates
- Validator passes with documented exceptions, not hidden/suppressed errors.
- Automated tests and manual smoke tests pass.
- Sitemap and canonical URLs resolve on the final domain.
- Backup and rollback procedure are available.

---

## 11. Immediate next actions

1. Treat this blueprint as the proposed master reference; review and approve it before implementation.
2. Add it to the repository as `docs/MASTER-BLUEPRINT.md` after downloading it into the Codespaces workspace.
3. Refresh Git state and branch information before any edit.
4. Create a no-change baseline report for the 2,125 phone IDs and per-brand counts.
5. Complete any remaining targeted audits only where they affect a design decision; avoid repeated broad grep commands that do not change the plan.
6. Start Milestone 0 only after branch and backup checks.

### Suggested Codespaces command after the file is uploaded into the repository workspace

```bash
mkdir -p docs
cp "MobileScopePk-2.0-Master-Blueprint-v1.md" docs/MASTER-BLUEPRINT.md
git status --short
```

Do not commit or merge this document until its contents and repository placement are reviewed.

---

## 12. Decisions still requiring explicit approval

The following must be decided before the related implementation:

1. **Public visibility of pending records:** The existing Data Verification Policy says pending records are not eligible for live production approval. Decide whether unverified historical/basic model listings may remain visible with explicit labels, while verified specification claims and offers remain gated, or whether every pending record must be hidden entirely.
2. **Final device-type taxonomy:** Decide how to represent Smartwatch, Foldable Smartphone, tablets, feature phones, modems/wingles, and any other non-phone devices without losing records.
3. **Admin persistence:** Choose a secure backend/API or a controlled export-to-Git workflow. A static front-end admin page alone is not a secure permanent database.
4. **Authentication scope:** Decide whether full user accounts are required for the first public release or can follow after core data trust is established.
5. **Reviews:** Decide whether to build shared public reviews in the first release, and define moderation and privacy rules.
6. **Price evidence:** Decide which price types and source classes can be shown as current Pakistan prices.
7. **Image publishing rights:** Decide acceptable image sources/licensing and the required evidence before publishing.
8. **Production domain:** Confirm the permanent domain before final canonical/sitemap changes.
9. **Launch scope:** Prioritize the first group of brands/models for full verification instead of pretending all 2,125 can be verified simultaneously.

---

## 13. Non-negotiable project rules

- Preserve all 2,125 current records unless a separately reviewed correction says otherwise.
- Never guess a specification, price, image, variant, launch date, or PTA status.
- Never mix global and Pakistan market status.
- Never use another model’s fallback specification for the selected model.
- Never mark a record fully verified based only on three non-empty fields or a checkbox.
- Never treat Luhn checksum success as PTA approval.
- Never run a data-writing/report-generation script during a read-only audit without checking its side effects first.
- Never replace a full file before inspecting dependencies and making a backup.
- Work one file or one tightly scoped change at a time; test before proceeding.
- Keep a change log and update this blueprint as decisions are approved and features are implemented.



---

## Appendix A — Supplemental Audit Evidence (1 January 2027)

**Audit type:** Read-only repository and catalogue inspection\
**Branch:** `feature/mobilescopepk-audit`\
**Catalogue baseline:** 2,125 phone records across 28 data files\
**Implementation changes:** None during this supplemental audit

### A.1 Publishing eligibility audit

The latest record-level audit found:

| Metric | Records |
|---|---:|
| Total phone records | 2,125 |
| `approvalStatus: approved` | 0 |
| `approvalStatus: pending` | 155 |
| `approvalStatus: review` | 91 |
| `approvalStatus: incomplete` | 5 |
| Missing approval status | 1,874 |

`isPublicReady` distribution:

| Value | Records |
|---|---:|
| `true` | 36 |
| `false` | 5 |
| Missing or null | 2,084 |

The legacy predicate `p && p.isPublicReady !== false` passes 2,120 records.

This is a predicate-level result, not proof that exactly 2,120 records are currently visible on every live page. However, zero approved records and the permissive legacy predicate demonstrate a critical mismatch with the existing production publishing policy.

The Motorola-specific `getPublicPhones()` helper does not enforce the same approval policy across all brands.

### A.2 Image and gallery audit

The corrected recursive image-field audit found:

- Image-related property present in 1,431 records.
- Gallery property present in 251 records.
- Records with non-empty image-related values: 0.
- Records with URL/path-like image values: 0.
- Records with `imageWhiteBgVerified: true`: 0.
- Local image assets found in the repository scan: 0.

The homepage and detail-page image fallback references `images/phones/{slug}.webp`, but the expected image directory and image assets were not found in the inspected repository.

These results do not authorize guessed or cross-model images.

### A.3 Source URL audit

The precise recursive audit found:

- Non-empty `verification.sourceUrl` fields: 7.
- Valid HTTP/HTTPS URLs: 7.
- Observed hostname: `www.whatmobile.com.pk`.
- No records marked `imageWhiteBgVerified: true`.

A WhatMobile URL is a reference source, not proof of official manufacturer verification. Manufacturer-source cross-checking remains necessary before approval.

### A.4 PTA and IMEI coverage

Across all 2,125 catalogue records:

| Field | Records with non-empty value |
|---|---:|
| `imei` | 0 |
| `imeis` | 0 |
| `tac` | 0 |
| `tacs` | 0 |

The PTA page loads only the 7 records from `js/phones-data.js`. The inspected page contains one hardcoded TAC entry for Huawei E8372H-608 and does not call a live PTA/DIRBS API.

Luhn checksum success, local TAC identification, and official PTA registration must remain separate results.

### A.5 Additional page-level findings

1. The phone detail page searches the raw global catalogue without a consistent approval/publication gate.
2. The comparison page uses index-based fallback values when selected records lack data. It must never substitute another model's specifications.
3. The phone specification editor references a root-level `phones-data.js`, while the actual base data file is in `js/phones-data.js`.
4. The editor exports the complete array it has loaded. Its output must not be used to replace the full catalogue without record-count and ID-set safeguards.
5. The comparison, PTA, and editor data-loading limitations must be corrected through a shared, tested catalogue-loading architecture.

### A.6 Audit limitations and interpretation

- These findings describe the inspected repository snapshot and local data, not a complete independent verification of the deployed production website.
- A passing legacy publication predicate does not prove a record is factually verified or suitable for every public surface.
- A non-empty source URL does not prove that all specifications on a record are supported by that source.
- No live PTA registration lookup was performed.
- No model image was downloaded, generated, or substituted during this audit.
- All catalogue counts and IDs must be rechecked before any migration or publication-policy change.

**Required next action:** Design and test a staged, centralized publishing policy without deleting historical records or abruptly removing the existing catalogue.

**End of Master Blueprint v1.**
