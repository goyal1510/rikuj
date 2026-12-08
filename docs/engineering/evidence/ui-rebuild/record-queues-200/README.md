# Record Queue Controls — Increment200

## Scope

Sharing and correction queues now place their existing work filters inside the shared DataTable toolbar. Correction work adds Result Records Linked and a combined response selector using only existing scoped records and the canonical correctionStatus function. All Requests/Without Linked Result remain supported. Summary cards use the full authorized local population independently of selected rows; owner/document/clinical source and approval histories are unchanged. These are local fixture guards, not server authorization. No disclosures, clinical corrections, blob transfers or authority changes were performed.

## Witnessed Browser Checks

Anjali/North correction queue:10requests,10without linked result,0linked. Owner Acceptance filter returns2requests while totals stay10/10/0; Result Records Linked combined with acceptance returns0; All Requests restores2accepted requests. Clarify Referral Document Purpose opens its existing captured Referral Letter.txt source and unchanged authority/acceptance context. Sharing:10requests,2selections,0receipt accounts; Selection Frozen returns2rows, with original totals intact. [Filtered queue text](sharing-filtered.md). [390px screenshot](sharing-narrow.png) reviewed: shared controls wrap, page scroll/client width390, table retains its independent horizontal area. Console warnings/errors empty.

## Validation

App typecheck passed. The following whole-app lint/test sequence was interrupted at lint by sustained system memory pressure(exit75); tests had not run. The chat-owned dev server was stopped, then narrower two-file lint and two owner suites were queued under the same shared resource guard. The narrower two-file lint and both owner suites passed:21tests/2files, exit0. [Targeted output](targeted-validation.log). No current production build claimed. Earlier199current-source713test pass retains its own exact source scope.
