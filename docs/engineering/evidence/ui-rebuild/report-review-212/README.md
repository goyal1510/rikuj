# Defined Dashboard And Report Acceptance — Review212

Owner: Codex.14December2026, unchanged current optimized209/210build and751-test suite. R04acceptance covers existing published metrics, supported source populations, dates, currency/unknown handling, freshness, saved selections and exact drill-throughs. It does not add a new financial/clinical metric model, exports, AI insights, real grants, backend, hosting or external action.

## Current Work Snapshot And Refresh

[Initial North snapshot](work-snapshot-before.md):44open follow-ups,29awaiting acceptance,0deferred and15open conversations. In a separate local tab, Anjali opens the exact linked Ishaan Shah follow-up SVR-FUP-00900003 and accepts her own Proposed work. No report is received, appointment changed or clinical work performed.

The report shows [Work Sources Changed; Run Report To Refresh](work-snapshot-stale.md), retaining captured Proposed/revision1and awaiting29. Explicit Run Report produces [Accepted/revision2and awaiting28](work-snapshot-refreshed.md), retaining44open follow-ups and15open requests. No implicit refresh silently changes the captured report.

The [metric definition](metric-definition.md) states that an intended receiver is not acceptance. Selecting its cohort returns28records, excluding the now-accepted exact source. [Cohort](awaiting-cohort.md). The new actor/North-owned saved selection Awaiting Follow-Up Acceptance reopens the normal /reports/work?cohort=proposed page with no captured results; explicit Run Report builds [fresh selected rows](saved-cohort-reopened.md). No result rows or export are stored in a saved view.

Clinic change unmounts the captured result before another run. [Jaipur report](hospital-work-report.md) has28open follow-ups,18awaiting and11open conversations; restoringNorth again shows no prior captured figures until explicitly run. The North private saved view disappears from Jaipur’s list, and [direct detail is unavailable](saved-view-other-clinic.md). ReturningNorth restores the [same active selection/version1](saved-view-restored-scope.md), not a new record or permission grant.

## Financial And Resource Meaning

[North finance](north-financial-report.md) has0supplied summaries and unknown(—)patient/employer balances, not fabricated zeros. Its120source-report records remain an unsummed source index. A receipt clarification does not replace the original750report amount, become another collection or create a ledger posting. [Published balance definition](financial-balance-definition.md) excludes claims/payment reports/requests from supported summary totals.

[Jaipur finance](hospital-financial-report.md) separately has29supplied summaries, patient0INRand employer232000INR(29×8000);76source-report records exclude the summary rows. Source dates remain Not Supplied where not established. This is supported supplied-summary arithmetic, not adjudication, certified revenue, current liability or an accounting close. Multi-currency/unknown/conflicting summary exclusions retain current financial-report tests and exact decimal helpers. No foreign exchange is inferred.

[Jaipur resources](hospital-resource-report.md) explicitly reports12recorded stock holdings,3held/unknown,0negative and0unestablished balances, with independent same-unit199Pack source balances. It is not equipment readiness, bed capacity, consumption or a clinical safety release. Other resources/unsupported trends remain later definitions.

## Applied Dates, Cohorts And Overview

[North2Decemberflow](flow-valid.md), Asia/Kolkata:72confirmed appointments,69recorded arrivals,59started consultations and15unsigned latest notes. [Reversed4Dec→3Decrange](flow-invalid-retains-applied.md) shows End Date Must Not Precede Start Date and Date Selection Changed; the prior2Decapplied basis and figures remain explicitly labelled. Repair restores the valid range.

The all-activity table includes a cancelled appointment; the confirmed cohort includes only actual confirmed appointments. [Exact72-row/two-page check](exact-confirmed-cohort.json) proves every rowConfirmed and excludes cancelled appointment SVR-APT-00900014. A first substring locator also matched Mira Shah when searching Ira Shah; its [raw observation](substring-locator-observation.json) is retained. The acceptance check uses actual booking URLs/all rows rather than treating person-name substrings as record identity. No app defect or duplicate patient was inferred from that locator mismatch.

[Management overview](management-overview.md) agrees with standalone source counts, and the [confirmed metric link](overview-confirmed-link.txt) contains the exact applied dates/cohort. [Malformed overview URL](overview-invalid-url.md) suppresses dated patient-flow figures with Enter A Valid Start Date, while independent valid work/stock/financial sections remain. Repair applies2Decand updates the URL to /reports/overview?from=2026-12-02&through=2026-12-02; [repaired overview](overview-repaired.md). No silent default figures are labelled as the invalid range.

[390px overview](overview-narrow-built.jpg) was visually reviewed: document/main390, readable date fields, wrapped controls and stacked metric cards. This image covers the visible top portion, not every lower report row. Fake context restoredAnjali/North, source and review tabs closed, viewport reset; console warnings/errors empty.

## Scope And Reused Regression Evidence

Current751-test proof includes flow-report.test.ts, financial-report.test.ts, resource-work-report.test.ts, report-range-query.test.ts and saved-report-local.test.ts: timezone/civil-date versus event-time bases, exact linked cohorts, missing/partial source populations, currency/decimal and non-additive report semantics, stale contributor fingerprints, bounded date parsing, personal actor/clinic ownership and retained rename/archive/restore histories. The unchanged earlier [report witness](../audit-177/resume-2026-12-07/autoqa-evidence/b14-flow.md) and [invalid-date witness](../audit-177/resume-2026-12-07/autoqa-evidence/d04-dates.md) retain their exact scope rather than being represented as new runs.

R04is closed for existing defined local reports. Broader financial aging/revenue/collection-rate denominators, historical funnels, resource models, exports, shared/distributed reports and AI insight policies remain explicitly outside this closure. G02/G03still own final connected and accessibility/layout review. No application source changed during this acceptance review, so no repeated build is claimed or required by these browser-only source actions.
