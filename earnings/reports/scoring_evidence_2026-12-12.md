# Six-company scoring evidence — owner approval pending

Prepared at actual time **2026-12-12T23:38:56.774392+00:00**. Earnings fast-forwarded to local main `348e1ee`. No scoring or actuals-ingestion command was run. READ ONLY checks show **12 predictions, 0 scores**, with original rows/history unchanged and ledger SHA-256 `88a79055f4e112bc3160d14022dad01057a1a131d76dd807ac7cbfea7f03c3f2`.

**STOP BEFORE WRITES:** these are agent/source-curated proposed outcomes, not completed owner verification. Await the owner’s explicit **“score all”** before appending scores or publishing a scored snapshot. No owner attribution or review timestamp is invented.

## Important date correction

CrowdStrike’s actual Item 2.02 8-K and Q3 10-Q were filed **November 23, 2026**, and the results-release dateline is also November 23, not the expected December 1. Its acquisition announcement is separately dated November 23 (agreement November 22). The results remain after the immutable November 22 prediction timestamps; this review does not change locked announcement evidence. This date discrepancy is prominent for owner review. GitLab’s 8-K has a November 27 report-date field because it covers multiple events, but the linked results release is explicitly dated December 1. Do not use the primary cover’s earliest event date as earnings publication time.

## Proposed classifications

| Company | Exact target fiscal quarter | Locked guidance USD | Exact reported revenue USD | Proposed outcome |
|---|---|---:|---:|---|
| CRWD | 2026-08-01–2026-10-31 | 1,523,200,000–1,529,200,000 | 1,583,419,000 | **above** |
| GTLB | 2026-08-01–2026-10-31 | 281,000,000–283,000,000 | 293,608,000 | **above** |
| OKTA | 2026-08-01–2026-10-31 | 813,000,000–817,000,000 | 834,000,000 | **above** |
| CRM | 2026-08-01–2026-10-31 | 11,420,000,000–11,500,000,000 | 11,630,000,000 | **above** |
| IOT | 2026-08-02–2026-10-31 | 514,000,000–516,000,000 | 541,164,000 | **above** |
| S | 2026-08-01–2026-10-31 | 309,000,000–311,000,000 | 314,676,000 | **above** |

## CRWD — source evidence

- Linked result Exhibit 99.1: https://www.sec.gov/Archives/edgar/data/1535527/000153552726000035/crwd-20261123xex991.htm
- Primary Item 2.02 8-K: https://www.sec.gov/Archives/edgar/data/1535527/000153552726000035/crwd-20261123.htm; accession `0001535527-26-000035`, filed 2026-11-23; literal dateline date: “November 23, 2026”.
- Consolidated statements, **three months**, first/current-year column. Source scale: USD 1000 per displayed unit. Exact quote: “Total revenue 1,583,419”. The full header and period columns were inspected; headline rounded revenues, ARR and nine-month columns were not used.
- Result SHA-256 `9bb3f6ca80db1909839eb2126ec661704f1d8acaffdfee5e8af8f5e91f321388`; actually fetched 2026-12-12T23:35:42.217849+00:00.
- Matching 10-Q: https://www.sec.gov/Archives/edgar/data/1535527/000153552726000038/crwd-20261031.htm; accession `0001535527-26-000038`, filed 2026-11-23; XBRL concept `RevenueFromContractWithCustomerIncludingAssessedTax`, unit USD, exact start/end 2026-08-01–2026-10-31.
- Companyfacts: https://data.sec.gov/api/xbrl/companyfacts/CIK0001535527.json; matching value **1583419000**. No rounding-to-fact, subtraction or unit inference; table amount × documented scale equals the exact fact.
- Actual candidate UUID `45b6f7f8-dab7-5ae5-bb49-870bae501cdc`; already in DB: **False**. Candidate IDs reproduce their full immutable payload; no claim of loading a missing record. Ingestion/save remains pending scoring authorization.
- Locked guidance UUID `f6ff18dc-8880-5f65-b254-cdbbf1a488ba`, issued 2026-08-26, filed 2026-08-26, accession `0001535527-26-000029`: https://www.sec.gov/Archives/edgar/data/1535527/000153552726000029/crwd-20260826xex991.htm
  > Total revenue $1,523.2 - $1,529.2 million $5,991.1 - $6,011.1 million Non-GAAP income from operations $372.7 - $375.9 mill
- Exact locked prediction UUIDs: `9668fcb6-a97e-445d-bd92-60f46af7bfef`, `fc43e723-bd82-403e-b244-b39e4edb16ad`.
- Proposed guidance-to-result basis decision: SGNL (February 20, 2026), Seraphic (February 3, 2026), Onum/Pangea (September 2025) predate the August 26 guidance. Zscaler is a November 22 pending agreement after Q3 ended, not Q3 consolidated revenue. Agent proposes same-scope reported-GAAP outcome comparability; YoY-growth comparability is a separate question.
- Conservative source/fact day-precision availability closes 2026-11-24T05:00:00+00:00; it is already past as of actual preparation. Publication lower boundary is the start of the dated release day in America/New_York, not call time or SEC acceptance.
- Owner verification/approval is **pending**. No current/prior growth block was silently removed.

## GTLB — source evidence

- Linked result Exhibit 99.1: https://www.sec.gov/Archives/edgar/data/1653482/000162828026076476/gitlab-ex99120261031fy27.htm
- Primary Item 2.02 8-K: https://www.sec.gov/Archives/edgar/data/1653482/000162828026076476/gtlb-20261127.htm; accession `0001628280-26-076476`, filed 2026-12-01; literal dateline date: “December 1, 2026”.
- Consolidated statements, **three months**, first/current-year column. Source scale: USD 1000 per displayed unit. Exact quote: “Total revenue 293,608”. The full header and period columns were inspected; headline rounded revenues, ARR and nine-month columns were not used.
- Result SHA-256 `7edaa53befb2b6dc0364275e243de4d721831789244707b548b5c6221b9f7eed`; actually fetched 2026-12-12T23:35:44.217893+00:00.
- Matching 10-Q: https://www.sec.gov/Archives/edgar/data/1653482/000162828026076558/gtlb-20261031.htm; accession `0001628280-26-076558`, filed 2026-12-02; XBRL concept `RevenueFromContractWithCustomerExcludingAssessedTax`, unit USD, exact start/end 2026-08-01–2026-10-31.
- Companyfacts: https://data.sec.gov/api/xbrl/companyfacts/CIK0001653482.json; matching value **293608000**. No rounding-to-fact, subtraction or unit inference; table amount × documented scale equals the exact fact.
- Actual candidate UUID `d866d1a9-59f7-5bc0-9a5d-f18107bf1abc`; already in DB: **False**. Candidate IDs reproduce their full immutable payload; no claim of loading a missing record. Ingestion/save remains pending scoring authorization.
- Locked guidance UUID `acbb63cf-a5ed-5c74-a414-e6a5e957b408`, issued 2026-09-01, filed 2026-09-01, accession `0001628280-26-059820`: https://www.sec.gov/Archives/edgar/data/1653482/000162828026059820/gitlab-ex99120260731fy27.htm
  > Q3 FY 2027 Guidance FY 2027 Guidance Revenue $281 - $283 $1,129 - $1,133 Non-GAAP operating income $35 - $37 $148 - $152 Non-GAAP diluted net income per share assuming approximately 172 million and 172 million weighted average sh
- Exact locked prediction UUIDs: `9bc47cd6-1d18-4e48-a46a-97e5c6078c32`, `cf9b4e2c-652b-424a-8535-b0a8e87a3c5b`.
- Proposed guidance-to-result basis decision: Same reported consolidated revenue concept and exact quarter. The release flags a $6 million Flex recognition-timing impact. No adjusted or timing-normalized amount is substituted. Owner should confirm this is ordinary reported-GAAP performance against the same guidance basis.
- Conservative source/fact day-precision availability closes 2026-12-03T05:00:00+00:00; it is already past as of actual preparation. Publication lower boundary is the start of the dated release day in America/New_York, not call time or SEC acceptance.
- Owner verification/approval is **pending**. No current/prior growth block was silently removed.

## OKTA — source evidence

- Linked result Exhibit 99.1: https://www.sec.gov/Archives/edgar/data/1660134/000166013426000086/okta-10312026_ex991.htm
- Primary Item 2.02 8-K: https://www.sec.gov/Archives/edgar/data/1660134/000166013426000086/okta-20261201.htm; accession `0001660134-26-000086`, filed 2026-12-01; literal dateline date: “December 1, 2026”.
- Consolidated statements, **three months**, first/current-year column. Source scale: USD 1000000 per displayed unit. Exact quote: “Total revenue 834”. The full header and period columns were inspected; headline rounded revenues, ARR and nine-month columns were not used.
- Result SHA-256 `91affb5a78d561921a23edf8ce4eb0c6c965ca073bcec8d49de9fab352d908e7`; actually fetched 2026-12-12T23:35:46.154088+00:00.
- Matching 10-Q: https://www.sec.gov/Archives/edgar/data/1660134/000166013426000087/okta-20261031.htm; accession `0001660134-26-000087`, filed 2026-12-02; XBRL concept `RevenueFromContractWithCustomerExcludingAssessedTax`, unit USD, exact start/end 2026-08-01–2026-10-31.
- Companyfacts: https://data.sec.gov/api/xbrl/companyfacts/CIK0001660134.json; matching value **834000000**. No rounding-to-fact, subtraction or unit inference; table amount × documented scale equals the exact fact.
- Actual candidate UUID `e8f38c32-d396-55db-a431-c3918022c65c`; already in DB: **False**. Candidate IDs reproduce their full immutable payload; no claim of loading a missing record. Ingestion/save remains pending scoring authorization.
- Locked guidance UUID `7790a72a-98d9-57b3-9287-bf22cba52401`, issued 2026-08-26, filed 2026-08-26, accession `0001660134-26-000068`: https://www.sec.gov/Archives/edgar/data/1660134/000166013426000068/okta-7312026_ex991.htm
  > For the third quarter of fiscal 2027, the Company expects: • Total revenue of $813 million to $817 million, representing a growth rate of 10% year-over-year; • Current RPO of $2.590 billion to $2.600 billion , representing a growth rate of 11% to 12% year-over-year; • Non-GAAP operating income of $196 million to $200 million, which yi
- Exact locked prediction UUIDs: `7830e356-7f1b-4f00-94b1-bb8337ab8102`, `a8cb7630-f8a1-48bd-bd7a-7e560a0ce673`.
- Proposed guidance-to-result basis decision: Q3 10-Q Note 11 states August 26 Permiso acquisition did not have a material impact on condensed consolidated statements. Use reported revenue, including professional services; do not inherit the earlier YoY acquisition/service-mix growth block into this outcome decision.
- Conservative source/fact day-precision availability closes 2026-12-03T05:00:00+00:00; it is already past as of actual preparation. Publication lower boundary is the start of the dated release day in America/New_York, not call time or SEC acceptance.
- Owner verification/approval is **pending**. No current/prior growth block was silently removed.

## CRM — source evidence

- Linked result Exhibit 99.1: https://www.sec.gov/Archives/edgar/data/1108524/000110852426000258/crm-q3fy27xexhibit991.htm
- Primary Item 2.02 8-K: https://www.sec.gov/Archives/edgar/data/1108524/000110852426000258/crm-20261202.htm; accession `0001108524-26-000258`, filed 2026-12-02; literal dateline date: “December 2, 2026”.
- Consolidated statements, **three months**, first/current-year column. Source scale: USD 1000000 per displayed unit. Exact quote: “Total revenues 11,630”. The full header and period columns were inspected; headline rounded revenues, ARR and nine-month columns were not used.
- Result SHA-256 `beb9c044fa813aca2b96fa69bd92a23a8115a262408e5e646c3d63c8f938e30f`; actually fetched 2026-12-12T23:35:48.095035+00:00.
- Matching 10-Q: https://www.sec.gov/Archives/edgar/data/1108524/000110852426000260/crm-20261031.htm; accession `0001108524-26-000260`, filed 2026-12-03; XBRL concept `RevenueFromContractWithCustomerExcludingAssessedTax`, unit USD, exact start/end 2026-08-01–2026-10-31.
- Companyfacts: https://data.sec.gov/api/xbrl/companyfacts/CIK0001108524.json; matching value **11630000000**. No rounding-to-fact, subtraction or unit inference; table amount × documented scale equals the exact fact.
- Actual candidate UUID `dfd56f2e-0733-5e0b-ad13-b59ebb40da4c`; already in DB: **False**. Candidate IDs reproduce their full immutable payload; no claim of loading a missing record. Ingestion/save remains pending scoring authorization.
- Locked guidance UUID `3b513a29-59c1-51a3-bf16-fa1001da216c`, issued 2026-08-26, filed 2026-08-26, accession `0001108524-26-000187`: https://www.sec.gov/Archives/edgar/data/1108524/000110852426000187/crm-q2fy27xexhibit991.htm
  > Initiates third quarter FY27 revenue guidance of $11.42 billion to $11.5 billion, up 11% - 12% Y/Y and in CC, including slightly above 4pts Informatica contribution • Initiates third qu
- Exact locked prediction UUIDs: `33af7f57-d83f-474d-8011-76c5eabbde83`, `5c9f53c0-b59d-47b5-8e97-cb1dead6e963`.
- Proposed guidance-to-result basis decision: August 26 guidance explicitly incorporates Contentful and Fin into all guidance metrics except cRPO. Both closed September 2026 and their results are included from acquisition dates; Note 6 calls those financial results immaterial. Braze is pending, expected FY2028. Informatica was explicitly in locked Q3 revenue guidance. No organic or constant-currency normalization.
- Conservative source/fact day-precision availability closes 2026-12-04T05:00:00+00:00; it is already past as of actual preparation. Publication lower boundary is the start of the dated release day in America/New_York, not call time or SEC acceptance.
- Owner verification/approval is **pending**. No current/prior growth block was silently removed.

## IOT — source evidence

- Linked result Exhibit 99.1: https://www.sec.gov/Archives/edgar/data/1642896/000162828026077098/samsaraepr-q32027.htm
- Primary Item 2.02 8-K: https://www.sec.gov/Archives/edgar/data/1642896/000162828026077098/iot-20261203.htm; accession `0001628280-26-077098`, filed 2026-12-03; literal dateline date: “December 3, 2026”.
- Consolidated statements, **three months**, first/current-year column. Source scale: USD 1000 per displayed unit. Exact quote: “Revenue $ 541,164”. The full header and period columns were inspected; headline rounded revenues, ARR and nine-month columns were not used.
- Result SHA-256 `afe117d2d14ae377f3c6184dfe6379cc424528a60cd2b74a97f5a553d6684c5d`; actually fetched 2026-12-12T23:35:49.966057+00:00.
- Matching 10-Q: https://www.sec.gov/Archives/edgar/data/1642896/000162828026077929/iot-20261031.htm; accession `0001628280-26-077929`, filed 2026-12-08; XBRL concept `RevenueFromContractWithCustomerExcludingAssessedTax`, unit USD, exact start/end 2026-08-02–2026-10-31.
- Companyfacts: https://data.sec.gov/api/xbrl/companyfacts/CIK0001642896.json; matching value **541164000**. No rounding-to-fact, subtraction or unit inference; table amount × documented scale equals the exact fact.
- Actual candidate UUID `c8d24a0b-52e4-5187-9bd7-978432a8dc17`; already in DB: **False**. Candidate IDs reproduce their full immutable payload; no claim of loading a missing record. Ingestion/save remains pending scoring authorization.
- Locked guidance UUID `ce9fd475-3519-55ce-b28a-9c85f104d074`, issued 2026-09-03, filed 2026-09-03, accession `0001628280-26-060438`: https://www.sec.gov/Archives/edgar/data/1642896/000162828026060438/samsaraepr-q22027.htm
  > Q3 FY2027 Outlook FY2027 Outlook Total revenue $514 million – $516 million $2.043 billion – $2.047 billion Year/Year revenue growth 24% 26% Year/Year revenue growth in constant currency (1) 23% – 24% 26% Non-GAAP operating margin (2) 21% 21% Non-GAAP net income per share, diluted (2) $0.18 – $0.19 $0.76 – $0.78 GAAP
- Exact locked prediction UUIDs: `37bb0dee-c7e7-497b-acf7-5f691cccd98f`, `6b4f3067-ce10-4e32-aeef-9bdf24fb79c8`.
- Proposed guidance-to-result basis decision: Exact locked fiscal quarter August 2–October 31 (13 weeks) matches companyfacts and the release. Reported GAAP revenue, not ARR or constant-currency adjusted revenue. Litigation gains are below operating income, not revenue. No silent calendar-quarter substitution.
- Conservative source/fact day-precision availability closes 2026-12-09T05:00:00+00:00; it is already past as of actual preparation. Publication lower boundary is the start of the dated release day in America/New_York, not call time or SEC acceptance.
- Owner verification/approval is **pending**. No current/prior growth block was silently removed.

## S — source evidence

- Linked result Exhibit 99.1: https://www.sec.gov/Archives/edgar/data/1583708/000158370826000062/sentineloneq327exhibit991.htm
- Primary Item 2.02 8-K: https://www.sec.gov/Archives/edgar/data/1583708/000158370826000062/s-20261203.htm; accession `0001583708-26-000062`, filed 2026-12-03; literal dateline date: “December 3, 2026”.
- Consolidated statements, **three months**, first/current-year column. Source scale: USD 1000 per displayed unit. Exact quote: “Revenue $ 314,676”. The full header and period columns were inspected; headline rounded revenues, ARR and nine-month columns were not used.
- Result SHA-256 `d5c44361cef31d1a148f579ed7af2dc45cb88b46616fe702590ec224e785d7ba`; actually fetched 2026-12-12T23:35:52.004036+00:00.
- Matching 10-Q: https://www.sec.gov/Archives/edgar/data/1583708/000158370826000064/s-20261031.htm; accession `0001583708-26-000064`, filed 2026-12-04; XBRL concept `RevenueFromContractWithCustomerExcludingAssessedTax`, unit USD, exact start/end 2026-08-01–2026-10-31.
- Companyfacts: https://data.sec.gov/api/xbrl/companyfacts/CIK0001583708.json; matching value **314676000**. No rounding-to-fact, subtraction or unit inference; table amount × documented scale equals the exact fact.
- Actual candidate UUID `7a461368-0a59-5b72-9b11-eeb4d4bd65c0`; already in DB: **False**. Candidate IDs reproduce their full immutable payload; no claim of loading a missing record. Ingestion/save remains pending scoring authorization.
- Locked guidance UUID `c5bf519b-08d3-5b8b-a2ad-bdd3636e8dba`, issued 2026-08-27, filed 2026-08-27, accession `0001583708-26-000052`: https://www.sec.gov/Archives/edgar/data/1583708/000158370826000052/sentineloneq227exhibit991.htm
  > Q3 Fiscal Year 2027 Guidance Fiscal Year 2027 Guidance Revenue $309 - 311 million $1.202 - 1.207 billion Non-GAAP operating income $38 - 40 million $124 - 128 million Non-GAAP diluted earnings per share (EPS) $0.08 - 0.09 $0.30
- Exact locked prediction UUIDs: `3f6cdfc8-f37d-4348-983b-6e94ebefbaf1`, `80e8aacc-250c-45b2-a83b-f6e195f5d02c`.
- Proposed guidance-to-result basis decision: Prompt and Observo were acquired September 2025, before the August 27, 2026 guidance; current 10-Q has the same reported consolidated basis. Their different prior-year ownership durations concern growth comparisons, not whether current reported revenue met this current-period dollar target.
- Conservative source/fact day-precision availability closes 2026-12-05T05:00:00+00:00; it is already past as of actual preparation. Publication lower boundary is the start of the dated release day in America/New_York, not call time or SEC acceptance.
- Owner verification/approval is **pending**. No current/prior growth block was silently removed.

## Pending execution after owner approval

After “score all”: bind actual reviewer approval to each exact guidance/actual pair, load exact actual records through the frozen path, freshly verify sources, and invoke the frozen scorer on the twelve UUID-specific reviews with actual database timestamps. Inspect all scored/blocked entries and repeatability. Only then export a new READ ONLY archive/public JSON, copy the unchanged BACKTEST summary, generate a seed using the explicit input directory, and verify privacy/count/hash consistency. Do not apply publication SQL, push or deploy without authorization. Per-prediction and mean Brier scores plus the backtest comparison will be reported as scored results only after that execution.


## Frozen source-verifier precheck

All six candidates passed `score_live.verify_sources` against the pinned freshly retrieved SEC response bytes (companyfacts and linked result exhibit). This cached-byte transport check performed no DB writes or new HTTP requests and does not substitute for owner semantic review/approval. No score was evaluated or saved.
