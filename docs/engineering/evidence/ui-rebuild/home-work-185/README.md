# Assigned Home-Service Work — Increment185

The existing Team Work page now has Coordination and Home Services tabs. Coordination retains the original work/report projection; its report denominator and source query are unchanged. Home Services uses a separate source-owned projection of planned allocations and handover accounts. My Work uses the same projection for current assigned recipients. The source commands, versions, clinical scope and acceptance rules are unchanged.

## Meaning And Access

The source reader checks the fixture account/site, home-service duty, source-specific readable population, source-linked patient access and explicit clinic scope. A different site or a non-home-service receptionist gets no projected home work. Source patient context can be retained text where a local patient link was not captured; no fabricated patient ID is created. Table identities stay internal; public identifiers remain route parameters.

Personal work includes the assigned person’s current unclosed service allocation and named-receiver handover. Recorded decline is excluded from the recipient’s active My Work but remains unresolved in the lead queue; this does not transfer responsibility to a fabricated new owner. Cancellation removes the allocation from pending work, and a receiver completion account removes that handover. Sender withdrawal does not cancel already accepted receiver responsibility. A departure/service account does not certify all remaining care complete. A revised service version requires its own acceptance account; historical acceptance is not copied forward. The service version and number of recorded actions are separate columns, not a made-up root revision.

The lead queue has staged receiver/type/source-account sheet filters, pending/all-account scopes, searchable choices and existing shadcn/TanStack sorting, grouping, pagination, density and page/actor/clinic view preferences. Cards describe the applied cohort; text search only narrows the table. No assignment, decline or completion occurs from viewing/filtering a record. My Work cards include a Home-Service Work count; service and handover remain independent rows even when they concern the same patient.

## Browser Evidence

Anjali/North’s new tab shows18pending records (16awaiting,2accepted). [Initial lead view](lead-home-work.md). Handover-only filter returns9 (8awaiting,1accepted). [Filtered view](handover-filter.md). Existing Coordination still has61active records afterward.

Doctor My Work search for Asha Sharma shows three separate records: waiting consultation, home allocation and instruction handover. [My Work](doctor-my-work.md). Open Handover Account opens the exact original handover1, retaining Accepted—Work Pending, original captured scope and incomplete instructions. [Same source](same-source.md). No source action was submitted in this review. Switching the doctor to Jaipur then searching Asha shows0, with the clinic’s different56task cohort. [Scope](other-clinic.md). Restored Anjali/North.

[Source at390px](same-source-narrow.jpg), [lead queue at390px](lead-narrow.jpg): document width390, title remains visible, table scrolling contained. Viewport restored. Inspected console had no errors; completed temporary review tab closed.

## Verification And Limits

Initial focused existing home-service/handover/Team Work tests, whole-workspace types, lint and boundaries passed. Additional version/departure checks and final suite are recorded after completion. Real grants, staffing competence, absence/cover policy, clinical service completion, mobile/offline integration, API/database access and hosting remain deferred. The lead tab is not an authority to accept or impersonate the assigned receiver; actual source forms retain their original action guards. No report metric is redefined by adding this separate queue.

Final checks:681unit tests/127files, type contracts, whole-workspace typechecks, lint, architecture boundaries(7workspaces/1,652modules) and30catalogue pins passed through the shared resource queue. Documentation links passed with no errors. Four added tests cover same-source personal/lead projection, clinic/duty denial, accepted/declined/withdrawn/completed handover distinctions, unchanged source records, service-version acceptance isolation, departure not auto-completion, and independently filtered service/handover states. Final browser state filter Handover·Awaiting Receiver returns8handovers and no service allocations; [trace](exact-state-filter.md). My Work’s final card shows8home-service records for the retained Anjali/North fixture account; [card trace](final-my-work-card.md). Card is a scoped count, not proof of clinical competence or validity of every historical fixture assignment. No production build rerun; the earlier memory-limited build remains incomplete.
