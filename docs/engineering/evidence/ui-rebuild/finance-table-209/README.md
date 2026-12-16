# Collection Receipt Sorting — Increment209

Owner: Codex. Resumed14December2026 from the reconciled R01 package. Local fictional staff UI only; no database/API/migration, live money, hosting or push.

## Change And Reproduction

The actual collection table delegated Latest Source Receipt to automatic alphanumeric sorting of an amount/currency display string. [Before-fix regression](before-regression.log) reproduced three failures:10.9 before10.10 ascending, amounts from different currencies compared as if interchangeable, and unknown receipt text ordering ahead of established amounts. This is a display-sort defect, not a payment calculation or posting defect.

The actual extracted column now uses the shared exact-decimal comparator, ordering established values by their evidenced currency and then exact amount, without Number conversion, rounding or currency conversion. It reads only the latest source event. A later uncertainty, nonreceipt or reversal account does not fall back to an older confirmed receipt or the originally reported amount. Missing amount/currency stays Not Established. Unknowns follow known values ascending; descending reverses that order, matching the existing optional-amount convention rather than inventing a priority rule. Equal exact amounts retain stable row order.

No new financial state, receipt, collection, allocation, ledger or authority is created by sorting. The production UI still uses the shared table and its existing controls/preferences.

## Focused Verification

[Focused validation](targeted-validation.log):13tests/3files, app typecheck/lint,7workspace boundaries/1708modules and30dependency pins passed. Four collection-column tests exercise fractional widths,18-digit precision, equal values, actual receipt currency distinct from reported currency, both directions and unavailable/latest-event semantics. Malformed partial receipt fixtures exercise defensive display only; command validation still requires an actual amount/currency pair.

The initial requested full-suite/build had not started and remained at guard admission. It was explicitly cancelled to incorporate the independent210document-selector fix; [wait log](superseded-build-wait.log). It was neither a compiler failure nor a passing build. The [consolidated210validation](../document-choices-210/full-suite-build-interrupted.log) subsequently passed751tests/141files plus type contracts/lint/boundaries/pins, but its production build was interrupted by ambient memory pressure (supervisor75), not a compiler diagnostic.

## Development Browser Witness — Not A Production Build

Anjali/North entered through the normal fake account UI. Existing fictional collections SVR-COL-00900002 (Ananya Shah) and SVR-COL-00900010 (Anika Shah) each retain their original750INRreport. The operator added separately attributed source receipt evidence of10.9INRand10.10INRthrough their normal forms. No collection was duplicated or reset. [Ascending rows](ascending-dev.json) put10.10before10.9; explicit descending put10.9before10.10. The original reported money remains750, with a source-difference notice.

[Single-row page](one-record-dev.md) and [desktop image](one-record-dev.jpg) show1Record after filtering. [390px image](queue-narrow-dev.jpg) was visually reviewed: document/main widths390, table width1548.86contained inside the table scroller, controls wrap and the sidebar collapses. The lower rows/footer are outside that viewport image; it is not a full-height proof.

[Receipt history](receipt-history-dev.md) retains the separately recorded10.9account. [Original report](original-report-dev.md) retains750. A later manually supplied uncertainty account on Ananya’s same collection leaves [latest receipt Not Established](latest-uncertain-dev.md), source state Uncertain and original750unchanged; prior evidence remains history. This is not a financial reversal or an automatic debt decision.

Fake scope remains Anjali/North; table search cleared, view reset, viewport reset and owned review tab closed. Console warnings/errors were empty. Only the owned review listener was stopped afterwards. No unrelated process or automation was stopped.

## Optimized Follow-Through And R01 Acceptance

[Consolidated full checks](../document-choices-210/full-suite-build-interrupted.log) passed751tests/141files, type contracts, app lint, boundaries and pins. The first build was stopped for ambient pressure, not an application error. After normal pressure was observed again, a build-only job passed: [complete output](../document-choices-210/optimized-build.log). No limits were raised and no browser ran during the complete build.

The optimized server reopens the same37North collections, including the retained Ananya uncertainty. A separately attributed later clarification confirms the earlier10.9receipt, explicitly not a second payment. Its original750report and both earlier receipt/uncertainty accounts remain on the same collection. [Built ascending order](ascending-built.json) puts Anika10.10beforeAnanya10.9; [built descending](descending-built.json) reverses those two. The total remains37records, not a count of evidence events.

[Built one-row footer](one-record-built.md), [desktop image](one-record-built.jpg) and [390px table/footer](table-footer-narrow-built.jpg) prove1Record and readable wrapped paging controls. Document/main remain390px; horizontal table scrolling stays inside its container. Current table search/view were reset. [Jaipur scope](hospital-scope-built.md) has24collections/12latest-confirmed; switching back restores North37/21with the two exact receipts and original report differences. This is local fixture isolation, not real authorisation.

R01is now closed at its stated UI scope. The broader G01final current-source gate remains pending until later R03–R06work is complete. All actual browser accounts are fictional; viewport was reset, temporary tabs closed and console warnings/errors empty. No database, API, migration, real collection posting, hosting or push occurred.
