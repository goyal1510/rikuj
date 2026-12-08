# Exact Laboratory Receipt Into Clinical Review — Expansion 193

## Current Scope

The 192 audit found a real link gap between the native laboratory report owner and clinical investigation receipt/review. The local UI now supports an intentional exact-version association. Existing manual source-reference receipt remains available through the same item-specific shadcn side sheet. No schema, API, migration, external laboratory send or new real permission grant is introduced.

The parent request owns the clinical patient/item. The receiver selects a local laboratory report version and records the association basis. The candidate and command checks require the same organisation, clinic and actual local patient; source-only names do not become a patient mapping. Only versions with a recorded source issue are offered. This is the scope of this local native-output handoff, not a universal rule excluding preliminary external reports; the manual-reference path remains separate.

## Local Contract And Invariants

The existing InvestigationItemView report receipt gains optional source data. Existing receipts without it remain readable. A laboratory source keeps report/request references, exact laboratory source version, association basis and a snapshot of title/content/author/context/source reference, exact work references, report-record attribution and source verification/issue accounts. This is a browser-local read model, not a physical table or wire API specification.

Receipt sequence and laboratory version are independent. A laboratory source version 2 can be the first clinical receipt/version 1. Shared labels now say Receipt Version versus Laboratory Source Version; queues/history retain their existing column keys and searchable source description. Source report content is visible to the receiving clinical review context without granting the doctor the entire laboratory operations module. A separate source-version link appears only when its existing central route permission is visible.

The clinical review remains a separate action. Repeating the same report/version/item and association basis returns the original receipt; changing its association basis does not rewrite it. A later laboratory version needs a new receipt and review; earlier review/evidence remain. Cancelled target items, unknown/unissued versions, another patient/clinic/organisation, source-only identity and denied receipt duty do not create a receipt. No name/test/date similarity creates the link. Concurrent cross-tab/real-server enforcement remains deferred.

## Verification So Far

Four new domain tests cover exact receipt/snapshot, repeat without duplication, amendment issue/receipt/review, independent version numbering, invalid subjects/scopes/duties and unchanged invalid-target state. Ten targeted tests passed, followed by the full 696 tests / 130 files, app types, lint and 7-workspace boundaries. Source receipt and existing manual command rules remain separate. [Test/type/lint output](validation.log).

Browser began with Anjali/North's existing Saanvi Shah Blood Count Report, source reference LAB-REPORT-2005, laboratory version 1 with recorded source verification/issue. Doctor created a new patient-record investigation with Complete Blood Count and a separate Supplied Outside Report item; it did not manufacture a consultation/stay or send a laboratory order. The existing Saanvi Rathore amended report was deliberately left untouched.

Anjali opened the CBC-specific receipt sheet, changed Manual Source Reference to Local Laboratory Report and saw only the same-patient issued version. Missing association basis was blocked: [validation witness](missing-association.md). With an explicit documentary basis, receipt saved and the item changed from Report Pending to Review Needed; review was not inferred.

The dev server then ended with a termination signal (exit 143) while opening Report History. Its terminal handle and absent listener confirmed it stopped; no memory-leak cause is inferred. The successful receipt is persisted locally. Do not repeat it blindly after restart. The first guarded optimized build completed successfully. Reopened the persisted history before sending any further command; the browser results below follow. A later label/picker refinement now has its final validation queued, so no final post-refinement visual success is claimed yet.

Database/API, real authorization, hosting, AI, external actions and further pushes remain deferred. Goal active.


## Browser Native And Manual Receipt

On the built local app, [history after restart](receipt-after-restart.md) retained exactly one native receipt, its original timestamp and Awaiting Review. Repeating the exact source/version/association basis [kept one](duplicate-keeps-one.md). A second item used Manual Source Reference: blank reference was blocked, then the supplied fictional reference saved separately. [Both histories](manual-and-native-history.md) remained Awaiting Review. No outside file, test performance or source approval was inferred from the typed reference.

Doctor My Work [listed both receipt responsibilities](doctor-my-work.md). Opening CBC showed the exact [received laboratory snapshot](clinical-received-snapshot.md), original source version/content/author/context, explicit association basis and source issue timing. The doctor had no Open Laboratory Source Version link under existing display permissions; receiving clinical evidence did not enable the full lab-operations module. Recording a separate [exact receipt review](reviewed-native-receipt.md) removed only CBC from [pending My Work](my-work-after-review.md). The manual-reference item stayed pending.

## Browser Amendment

Anjali prepared a new laboratory report version with an explicit change reason and documentary-only amended content, leaving version 1 issued source unchanged. The [new version 2 draft](amended-source-draft.md) did not inherit verification/issue. The clinical picker [offered only original version 1](unissued-amendment-options.json). Recorded separate supplied verification and issue accounts for version 2; [issued amendment](amended-source-issued.md). These are fictional source accounts, not live laboratory release/medical authority.

Received the now-issued version 2 intentionally into CBC. [Clinical history](amendment-needs-new-review.md) retained original receipt 1/version 1 with its doctor review, new receipt 2/source-version 2 Awaiting Review, and independent manual-reference receipt 1 still pending. The source amendment and its receipt did not copy the original clinical review.

## Visual And Label Findings Still Under Validation

The initial [390×844 receipt sheet](receipt-sheet-narrow-before.jpg) exposed a long selected report label clipping in a 75%-width sheet. The receipt sheet now requests full narrow width through the existing shadcn primitive; its form and the shared searchable-picker trigger permit shrinking/truncation with full-value title/accessibility text. Unavailable selections no longer print an opaque raw reference as their fallback label. This is a shared control fix, not a bespoke dropdown. A final after-change screenshot remains required.

Central report breadcrumb metadata is also refined from ambiguous Version 1 to Receipt Version 1, with Report Review as the final page label. The existing strict context test's expected label was updated to this intentional meaning; its scope and invalid-reference checks remain. The earlier pre-update failed run is not counted as a pass. The new source-version test also proves a laboratory version 2 may be receipt 1 in another explicitly selected request context.

Current next checks: final full tests/lint/boundaries, optimized build, source-version 2 doctor review with original history retained, final narrow picker/sheet proof and a second shared table-picker smoke. The broader goal remains active; native imaging report receipt still needs its own owner/field review rather than being silently treated as a laboratory report.


## Final Check Queue And Recovery

After the intentional receipt-label expectation update and shared picker refinement, [all 696 tests plus workspace lint/boundaries/catalogue passed](final-tests-lint.log). The first full [optimized build](initial-production-build.log) passed before those last presentation refinements. The last [build attempt](priority-interrupted-build.log) compiled/typechecked/generated pages but was preempted during build tracing: supervisor exit 75, yielded-to-rcm-priority, 736 MiB observed under its 5120 MiB healthy-memory allowance. It is NOT a successful final build and NOT evidence of memory exhaustion or compiler failure. No type checking or guard was disabled, and no immediate retry loop was launched.

The shared queue had a confirmed live office-priority job. Current code/evidence remain preserved. [Walkthrough references and observed pending work](walkthrough-records.json) retain actual source/request URLs and the three receipt states. Next repeat the final build once the priority condition clears; reopen a normal local tab, inspect the saved state first, verify the full-width 390×844 receipt sheet/long selected label and metadata title, then review exact receipt 2 as the doctor. Do not replay the native receipt merely because the prior browser page is stale. Existing manual-reference receipt remains intentionally unreviewed.

## Next Owner Review — Imaging Is Different

The next imaging handoff cannot reuse a numeric laboratory version blindly. Existing ImagingReportView stores separate supplied report artifacts, sourceVersionText and sourceIssueContext; replacements point to replacesReportId with a change reason. The study separately owns anatomy/side, performer, completion and archive references, while its request owns local-patient versus source-only subject context. Receiving a report must not imply a completed study, PACS/image access or clinical review.

A later explicit imaging receipt should preserve exact artifact/study/request references, supplied version text, issuer/author/issue context/content, optional document and replacement provenance; validate the same actual patient/organisation/clinic and retain its own receipt sequence. Do not fabricate numeric source versions, import the laboratory verification/issue workflow, auto-match names, map source-only identity or merge a replacement into an old review. This is reviewed next-step scope only, not implemented imaging receipt or a new schema decision.


A later retry occurred only after the priority job had ended and the queue reported no active/queued jobs. A new office-priority request then preempted that [second attempt](priority-interrupted-build-second.log) during tracing as well: exit 75, 882 MiB observed, no compiler/type error. No third build was immediately launched. A later quiet-period check found another office job queued, so the final visual gate is still open. Preserve this as an in-progress checkpoint rather than claiming final production or narrow-layout success.

## Resumed Built Validation — 8 December 2026

The later imaging handoff full run passed **701 tests and a complete optimized Webpack build**, covering the shared receipt/picker changes. [Build evidence](../imaging-clinical-194/tests-and-first-build.log). Earlier preempted builds above remain recorded as interrupted attempts, not retroactively passing runs.

The saved same-request laboratory flow was reopened from actual browser state. At390×844 the corrected sheet is390px wide with client/scroll width389; [after screenshot](receipt-sheet-narrow-after.jpg) retains a bounded selected label and full accessible value. Selected source2 was discarded through the normal dirty-state confirmation without adding another receipt. A separate table Columns control was searched for Source Reference, toggled off/on and restored successfully.

Dr Nandini opened exact receipt2/source2 with the central Receipt Version2 / Report Review title, and [recorded its independent review](reviewed-amendment-final.md) at5:28pm. [Final history](final-history.md) preserves receipt1's original4:59pm review and both original receipt times. [Only the manual-reference item remains pending](manual-reference-still-pending.md). Native source module visibility was not expanded. Console warnings/errors empty. Final source-label cleanup is recorded with the later imaging proof.
