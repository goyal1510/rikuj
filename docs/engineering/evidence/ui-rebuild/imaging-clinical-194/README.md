# Imaging To Clinical Receipt — Expansion 194

## Current Scope

Local fictional UI only. The existing clinical investigation receipt sheet now supports an explicit Local Imaging Report selection alongside Manual Source Reference and Local Laboratory Report. No API, schema, migration, real permission grant, image-archive access, live referral or clinical interpretation is introduced.

Imaging owns separate supplied report artifacts. The receipt retains the exact artifact, study and request associations; source version **text**, issuer, author, issue context, supplied content, optional document/replacement reference and change reason; original record attribution; and the receiver's explicit association basis. Receipt number is independent from that source version text. The receiver must intentionally choose the same local patient/organisation/clinic source. A source-only subject, same name or unrelated scope does not establish a link.

The shared native receipt append owner is replay-safe for the same kind/report/source-version and original association basis. Changing a prior association basis rejects rather than rewriting it. Laboratory numeric versions remain separate from imaging artifacts. Receiving a replacement artifact appends another receipt; it does not overwrite the earlier evidence or copy its doctor review. Manual references remain readable without inventing structured source evidence.

Clinical review renders the captured source snapshot and separately records the doctor action. Source module links use existing configured navigation visibility; receiving clinical evidence does not grant that doctor the imaging operations module. Document references remain provenance, not new document access. Actual acquisition, performed study, archive image access, clinical interpretation and final approval are not inferred from receipt.

## Implementation Owners

- Contract: `packages/contracts/care/src/investigation-view.ts` discriminated received-source union.
- Source candidates: `imaging-receipt-source.ts` requires exact scoped report→study→local-patient-request lineage.
- Adapters: `native-receipt-source.ts` keeps laboratory and imaging source shapes distinct.
- Clinical receipt append: existing `diagnostics/local-repository.ts`, with shared identity/history/association checks.
- Receipt UI and captured-source review: existing shared sheet plus `received-report-source.tsx`; no custom picker primitive.
- Queue/history text retains Imaging Source Version as supplied. No route, store version or existing saved item identifier is changed.

## Validation In Progress

The first targeted run found a test attempting clinical cancellation as the administrator; the existing clinical-duty guard correctly rejected it. The test now uses the doctor for that separate clinical action. No production permission was expanded. An initial formatter command included nonexistent paired extensions; corrected to the existing quoted file glob. Those earlier runs are not counted as passing.

The corrected 10-test laboratory/imaging/queue suite, application typecheck, lint and boundary checks passed. A fifth imaging-specific case now checks that receiving supplied preliminary text does not manufacture a numerical source version or change a not-performed source study. The full suite later passed 701 tests in 131 files and a complete explicit Webpack optimized build passed. [Full validation](tests-and-first-build.log), [targeted checks](targeted-validation.log). The final presentation-only follow-up removes source-inapplicable empty labels and aligns compact/selection receipt labels. Its lint/boundary and complete optimized build passed: [final validation](final-presentation-build.log).

The earlier laboratory increment's final sheet/picker and exact amended-receipt review checks remain open. Its queued resumed build was cancelled before admission to allow this actual connecting gap to be implemented without building against changing files. The laptop guard and office-priority jobs are unchanged.

## Built Browser Walkthrough

Aarav Shah / North Clinic, supplied original artifact `/diagnostics/imaging/reports/SVR-IMR-00900001`, clinical request `/clinical/investigations/SVR-INV-00900152`. All records are fictional and browser-local.

1. Anjali's reporting queue opened the [original supplied artifact](original-artifact.md). Dr Nandini created a patient-context documentary review request, without inventing a consultation, stay or performed study.
2. The receipt picker offered only this patient's original artifact. Empty association basis blocked. Recording the basis created [one Awaiting Review receipt](original-receipt.md); exact retry [kept one and its timestamp](retry-one-receipt.md).
3. Doctor opened the captured original text and separately [recorded receipt 1 review](original-reviewed.md). The doctor did not receive an imaging module link (observed count zero).
4. Anjali recorded separate replacement artifact `/diagnostics/imaging/reports/SVR-IRP-00900177`, with supplied text `Corrected Source Account B`, a pointer to the original artifact and explicit reason. [Replacement source](replacement-artifact.md). No second study was created.
5. The [390×844 sheet](imaging-receipt-narrow.jpg) offered both original and replacement; selected label truncates inside the shared picker. Sheet width390, client/scroll width389: no internal horizontal overflow.
6. Intentionally receiving the replacement created [receipt2 Awaiting Review while receipt1 stayed Reviewed](replacement-needs-review.md). Dr Nandini opened exact replacement text/reason and [recorded a separate review](replacement-reviewed.md). Aarav then had [no pending result-review rows](cleared-pending-review.md). Saanvi's separate manual-reference item stayed pending, as documented in the linked laboratory owner.

Browser warning/error capture was empty. Earlier saved text snapshots show the pre-cleanup empty source labels; the [final built presentation](final-presentation.md) verifies they are omitted. No live image study, PACS retrieval, sharing grant or medical advice is claimed. A synchronous My Day text read immediately after fake account entry was not used as proof of My Work projection; the exact source/detail and pending Results queue were verified instead.

## Final Presentation And Scope

After the final production build, reopened both saved exact receipts. [Imaging review](final-presentation.md) keeps text version, replacement reason and original independent review; laboratory shared rendering is captured in its existing owner. [Final review at390×844](final-review-narrow.jpg) has main width/client/scroll390, no horizontal overflow, and console warnings/errors empty. Viewport reset and temporary browser tabs closed. These are bounded witnessed UI flows, not all-state or production-security certification.

No new modules/routes were added to inflate catalogue coverage. Next continue the remaining cross-module exception review against existing staff flows; don't automatically introduce assignment/clinical/financial policy or reopen deferred audiences. Further commits/pushes require their own user instruction; this increment is local.
