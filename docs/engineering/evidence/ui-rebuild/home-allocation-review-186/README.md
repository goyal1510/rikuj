# Home Allocation Source Review — Increment186

This increment fixes a review-data/source mismatch exposed by the new shared work queues. It does not introduce real workforce eligibility, clinical privileges, source approval policy or backend validation.

## Finding And Changes

The earlier bulk dataset named the coordinator as the field assignee, created an allocation while the arrangement was still proposed and the request had no acceptance account, and could create a same-person handover at a site without a field account. Those states did not satisfy the existing allocation command’s own prerequisites. Schema validation alone had not caught the connected workflow mismatch.

Fresh dataset generation now uses the existing field-account list: doctor at North, nurse at Jaipur. It creates an explicit fictional scoped scheduling acceptance account, an agreed arrangement with its actual request-event/decision snapshot, then an unaccepted field allocation and a distinct named receiver handover. This does not record attendance, clinical work, payment or competence verification. Riverbend retains intake/proposed arrangements and independent equipment enquiries because no available field account exists there; it does not get a fabricated allocation or self-handover. No account/grant was added merely to populate a page.

Installation keeps its existing preservation contract. Existing browser records, edits, versions, receipts and installed markers are not overwritten or reset to the new baseline. Historical3,627record counts describe the earlier dataset. The generated volume is still tested for deterministic populated stores and storage budget; this refinement changes that historical count.

A source-owned allocation review helper now checks the existing fixture assignee list, current arrangement version/agreement account and current request acceptance account. Team Work shows a short Review Needed chip and a review filter; source detail shows the exact issues and a Review Arrangement link. It never accepts, closes, reassigns or rewrites a source record. My Work links an affected current assignment to Review Allocation. Parent-source subscriptions keep these indicators current. A revised or unavailable parent is a review warning; it does not revoke separately readable historical work or silently cancel accepted responsibility.

The revision form retains an unavailable assignee by recorded display name in a disabled option, with Review Needed; it no longer exposes an internal account identifier through the generic unmapped-value fallback. A valid new choice is still required by the existing save command.

## Witnessed Retained-Record Correction

On localhost Anjali/North’s review filter showed8retained allocations. [Queue](retained-review-queue.md). Aarav Shah’s existing allocation1 showed three separate issues: field account unavailable, arrangement agreement missing, request acceptance missing. [Reasons](retained-allocation-reasons.md).

Followed Review Arrangement → Open Request. Recorded a scoped scheduling acceptance with explicit care/timing limits using the existing request form. Revised the same arrangement to an agreement account, version2, with a change reason. The allocation still showed an invalid assignee and changed arrangement basis. Revised the same allocation to Dr Nandini Rao against arrangement2 with a reason. Review warnings cleared, allocation2 remained unaccepted, and no clinical work or payment was recorded. [Corrected allocation](repaired-allocation.md). [Version history](preserved-allocation-versions.md) retains version1/coordinator/arrangement1 and version2/doctor/arrangement2. Existing child handover/equipment source snapshots were not silently updated.

A second retained allocation’s editor displayed Anjali Sharma·Review Needed rather than an internal account code. [Label](retained-assignee-label.md). It was not changed or saved. [390px editor](allocation-review-narrow.jpg): document width390, viewport restored, console errors absent.

## Updated-Installation Check

The separate127.0.0.1 origin installed the updated bulk examples while preserving its existing Mira Sethi allocation and table preferences. It is not claimed to be an entirely empty browser. North showed17home work records including the pre-existing Mira record; bulk allocations named the doctor and showed no allocation-review gaps. [Installed rows](updated-installation.md). The review-needed filter returned0. [Filter](updated-installation-review-filter.md). No localhost storage was deleted or edited through hidden browser APIs. Both review tabs closed; retained account was Anjali/North.

## Checks And Remaining Limits

Initial30focused home/review-data tests, whole-workspace types/lint and boundaries passed. The updated20-test focused run also exercises the complete command-level source correction, preserving old allocation versions and events, plus fresh connected allocation prerequisites, distinct handover actors and no fabricated Riverbend field allocation. Final suite results follow when complete.

Browser source actions persisted only to the local fictional origin. No Supabase/database/API changes, remote migration, real authentication, hosting or live communication occurred. Clinical competence/licensing, commercial agreement validity, actual field activity, temporary cover and real authority remain outside this proof. Existing conflicting browser examples remain visible for deliberate review rather than silent repair.

Final verification:683unit tests in127files, type contracts, whole-workspace types, lint, boundaries(7workspaces/1,653modules),30catalogue pins and documentation links all passed. The full suite includes the final source-correction integration test. No production build rerun; the earlier memory-guard build remains incomplete. No protected database path changed.

Evidence self-review found the first saved narrow image incorrectly scaled to390×219. It was replaced after a settled accessibility/screenshot observation with a verified390×844 capture, document width390. No styling claim relies on the malformed initial image.
