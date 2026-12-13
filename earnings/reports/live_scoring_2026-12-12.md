# Live scoring — December 12, 2026

Actual DB-clock execution: **2026-12-13T00:38:03.222901+00:00–2026-12-13T00:38:19.405098+00:00** (UTC; December 12 Pacific). Owner explicitly authorized score all after CRWD timing and publication-copy checks. The approved operation appended **12 scores for six outcomes**, not twelve independent outcome observations. No new locks, method changes, probability changes, production guidance changes or lock-time edits occurred.

## CRWD timing gate

SEC index: https://www.sec.gov/Archives/edgar/data/1535527/000153552726000035/0001535527-26-000035-index.html
Complete EDGAR header: https://www.sec.gov/Archives/edgar/data/1535527/000153552726000035/0001535527-26-000035.txt
Literal header: `<ACCEPTANCE-DATETIME>20261123060451`. Acceptance **2026-11-23T06:04:51-05:00**, **2026-11-23T03:04:51-08:00**, **2026-11-23T11:04:51+00:00**.

Both immutable CRWD locks are November 22, 2026 at **02:37:05.403708 PST** and **02:37:05.527151 PST**, or 10:37:05 UTC. The November 23 acceptance is after both by roughly 24 hours 28 minutes. The release itself is dated November 23; neither its dated publication evidence nor the SEC filing precedes the locks. Acceptance is not equated with exact IR publication time, and the 5 a.m. conference call is not used as release time. The scorer retains its conservative start-of-release-day lower boundary and next-midnight filing availability; exact acceptance is supplementary evidence only, not an unsupported `actual_filing_accepted_at` override.

The November 23 **company-issued results release itself** explicitly says the conference call originally scheduled for December 1 “has been cancelled and replaced with a conference call today, November 23, 2026”. Thus a rescheduling announcement exists after November 4, in the results release. No separate advance rescheduling announcement was verified in official-source searches; this is not proof that none existed. Both the result and acquisition announcement reviewed are dated November 23.

Results release: https://www.sec.gov/Archives/edgar/data/1535527/000153552726000035/crwd-20261123xex991.htm

## Recorded Brier scores

| Company | Outcome | Raw history | Smoothed | Actual publication date | Calendar-day lock lead |
|---|---|---:|---:|---|---:|
| CRWD | above | 0.000000 | 0.060000 | 2026-11-23 | 1 |
| GTLB | above | 0.000000 | 0.060000 | 2026-12-01 | 9 |
| OKTA | above | 0.000000 | 0.060000 | 2026-12-01 | 14 |
| CRM | above | 0.500000 | 0.512397 | 2026-12-02 | 15 |
| IOT | above | 0.000000 | 0.049587 | 2026-12-03 | 16 |
| S | above | 0.031250 | 0.115702 | 2026-12-03 | 16 |
| **Mean (six per method)** | | **0.088542** | **0.142948** | | |

Brier is the frozen unscaled `sum((p_k − indicator_k)^2)`, range 0–2; endpoints inclusive. Full unrounded persisted values and individual prediction/result UUIDs appear below. No log score, epsilon, probability recalculation, model training or synthetic date was introduced. Owner authorization adopts the agent/source review; review provenance does not claim the owner personally re-read every filing.

## Comparison with the unchanged BACKTEST

| Method | Live six-company mean | Backtest all 532 | Backtest company-history subset (108) |
|---|---:|---:|---:|
| Raw history | 0.088542 | 0.484522 | 0.395051 |
| Smoothed | 0.142948 | 0.477486 | 0.390155 |

All six live outcomes were above guidance. An always-above benchmark scores **0** on this cohort, better than both frozen methods; uniform scores **2/3** per outcome. The lower live Brier than historical averages does **not** establish predictive quality, calibration, statistical significance or improvement over a relevant base rate. The cohort is small, selected, concentrated in software and the same earnings season; no method/prior was tuned using these outcomes. The 532-quarter backtest has different outcome composition and mixes company-specific history with pooled fallback. Its JSON and scores were copied unchanged.

## Live integrity and provenance

Before: **12 predictions, 0 scores**. After: **12 predictions, 12 scores**, exactly one result per prediction; no corrections or duplicates. Before ledger hash `88a79055f4e112bc3160d14022dad01057a1a131d76dd807ac7cbfea7f03c3f2`; after `96b29d0723a4978d98e2111c5a9b8c32051e7b77b10cd403f305a5351bc47ec2`.
Read-only before/after captures verified original prediction payloads, timestamps, guidance IDs, probabilities and historical records identical. Actuals were saved only as the six exact SEC companyfacts versions through the frozen scorer. All twelve entries passed source verification, comparability/availability evaluation, and the database result/Brier guard; blocked list is empty. Repeat live scoring was not run: duplicate protection was verified by result uniqueness and previous scratch rehearsals, not by claiming a new live repeat execution.

Source values, exact quotes, table scales, SEC accessions/10-Q dates and scope reviews: [pre-score evidence](scoring_evidence_2026-12-12.md). That report is a preserved pre-approval record; its then-pending wording does not overwrite this subsequent authorized execution. Raw review files, response bodies, original failed experiments and private ledger archives remain gitignored.

## Publication-copy verification

Generated `earnings/publication/published_snapshot_seed.sql` using explicit input directory `data/cache/earnings/scoring-day-2026-12-12/approved-20261212T235421Z/publication`. It contains **12 scored predictions, six companies**, exact actual release dates, calendar lead days, and one CRWD early-release note per company card. Original locked announcement dates stay unchanged. Seed SHA-256 `1ead611ac851ad7b1f64541d2e3e6e4a5e11362c0a7c4a0cf5b1e46725ba612a`; copied ledger SHA-256 `96b29d0723a4978d98e2111c5a9b8c32051e7b77b10cd403f305a5351bc47ec2`.

The actual dates/lead times live in separate result fields (`publication_date`, `publication_timezone`, `publication_date_precision`, `lock_lead_days`, `release_note`), never in rewritten announcement evidence. CRWD keeps original December 1 evidence while result publication is November 23 and lead is 1, not 9. Date precision is day; no exact results clock time is fabricated. Legacy scored copies with no issued-date evidence show unavailable rather than substituting a filing or announced date.

Parsed both SQL JSON payloads and compared exactly with the explicit JSON inputs; unchanged backtest verified. Twelve unique prediction IDs, twelve single-version scores, all dates/leads checked, and no owner-check internals, cache paths, private SQLite paths or review-author attribution in public fields. SQL targets only `crosscheck_prediction_snapshots` and `crosscheck_backtest_snapshots`.

**Seed is prepared, not applied anywhere. No push, deployment or publication-DB write occurred.** The site will display the scored payload after the owner applies the seed to the separate publication database and runs the updated view. The older committed `predictions.json` remains an archived eight-pending fixture, not the current scored publication input; do not regenerate the seed from that default directory.

## Exact persisted score references

| Company | Method | Prediction UUID | Result UUID | DB scored_at | Unrounded Brier |
|---|---|---|---|---|---|
| CRWD | quarter-frequency-v1 | 9668fcb6-a97e-445d-bd92-60f46af7bfef | 465ccd7e-e4b2-4d61-b614-db2badc97786 | 2026-12-13T00:38:17.680654+00:00 | 0.000000000000000000000000000000000000000000000000 |
| CRWD | quarter-frequency-laplace-v1 | fc43e723-bd82-403e-b244-b39e4edb16ad | 61037bac-adc3-4c5c-b4eb-0276954b0aae | 2026-12-13T00:38:19.403916+00:00 | 0.060000000000000000000000000000000000000000000000 |
| GTLB | quarter-frequency-v1 | cf9b4e2c-652b-424a-8535-b0a8e87a3c5b | 52d86c87-a436-4425-b648-f4c4064bd174 | 2026-12-13T00:38:14.810635+00:00 | 0.000000000000000000000000000000000000000000000000 |
| GTLB | quarter-frequency-laplace-v1 | 9bc47cd6-1d18-4e48-a46a-97e5c6078c32 | c21be0b7-dfda-446d-8491-2ea01a1ef59f | 2026-12-13T00:38:15.989191+00:00 | 0.060000000000000000000000000000000000000000000000 |
| OKTA | quarter-frequency-v1 | a8cb7630-f8a1-48bd-bd7a-7e560a0ce673 | 513e7d0d-ab28-4d22-a844-e8e296730608 | 2026-12-13T00:38:04.665825+00:00 | 0.000000000000000000000000000000000000000000000000 |
| OKTA | quarter-frequency-laplace-v1 | 7830e356-7f1b-4f00-94b1-bb8337ab8102 | 11832b1e-a7ac-401d-98d6-67ccf89a3104 | 2026-12-13T00:38:05.943174+00:00 | 0.060000000000000000000000000000000000000000000000 |
| CRM | quarter-frequency-v1 | 33af7f57-d83f-474d-8011-76c5eabbde83 | 74c5671c-e5aa-45c5-af60-34b334f4f459 | 2026-12-13T00:38:07.312098+00:00 | 0.500000000000000000000000000000000000000000000000 |
| CRM | quarter-frequency-laplace-v1 | 5c9f53c0-b59d-47b5-8e97-cb1dead6e963 | 4fde0fe6-9030-4f4e-addf-757696ebb0c5 | 2026-12-13T00:38:08.465107+00:00 | 0.512396694214876033057850214876033057851239669422 |
| IOT | quarter-frequency-v1 | 37bb0dee-c7e7-497b-acf7-5f691cccd98f | d2d2dd6f-40b8-4b9e-a0bd-86aa41d62a81 | 2026-12-13T00:38:09.650825+00:00 | 0.000000000000000000000000000000000000000000000000 |
| IOT | quarter-frequency-laplace-v1 | 6b4f3067-ce10-4e32-aeef-9bdf24fb79c8 | 86b94eeb-cb39-45d0-804e-ab5e885ceeab | 2026-12-13T00:38:10.824848+00:00 | 0.049586776859504132231404859504132231404958677686 |
| S | quarter-frequency-v1 | 3f6cdfc8-f37d-4348-983b-6e94ebefbaf1 | 05fc0f5b-2e85-40e5-8100-db46ca5e493b | 2026-12-13T00:38:12.250583+00:00 | 0.031250000000000000000000000000000000000000000000 |
| S | quarter-frequency-laplace-v1 | 80e8aacc-250c-45b2-a83b-f6e195f5d02c | 2dab41ee-e971-463b-8998-96459e577c32 | 2026-12-13T00:38:13.446674+00:00 | 0.115702479338842975206611338842975206611570247934 |

## Validation and changed interface files

Targeted Python scoring/publication/snapshot checks: **23 passed, 1 skipped** (optional scratch SQL execution deliberately not applied). Frontend: **81 passed**; `npx tsc --noEmit` and `npm run lint` passed. The real twelve-row seed was rendered by a server-render test, confirming all actual result dates, one CRWD early-release note, one-day CRWD lead, and rejection of a tampered nine-day metadata value. No browser automation or visual-compatibility claim.

Frontend changes are confined to Crosscheck: `apps/web/src/app/crosscheck/predictions/Predictions.tsx`, `apps/web/src/lib/crosscheck/predictions/types.ts`, `apps/web/src/lib/crosscheck/predictions/validate.ts`, and its `__tests__/predictions.test.tsx`. No deals UI/data logic, shared navigation, CSS, dependency configuration, protected prediction code, schema or checkpoint tags changed.
