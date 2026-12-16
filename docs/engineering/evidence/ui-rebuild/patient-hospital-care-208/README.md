# Patient Clinical History: Hospital Care — Increment208 Feature Verified

Patient Clinical History previously listed consultations/work/prescriptions/investigations but omitted the hospital stay's notes, observations and assessments. The existing page now has a Hospital Care tab when its target hospital page is visible. With actual same-patient admitted stays, the initial tab shows Hospital Care, avoiding an empty consultation view for a patient whose care is recorded on a stay. User-selected tabs are not overwritten by later data updates; changing patient or workspace resets the local tab context. No new route or sidebar destination.

The pure patientStayCareRows owner first validates the real fixture account/context, both canonical patient.care and hospital.care page visibility, the readable patient and exact business/clinic/patient association. No cross-clinic aggregation, name matching or global capability fallback for an unknown account. Nurse fixture access remains through the existing hospital pages; this does not grant that fixture a consultation-search/patient-history capability. Recommendation-only work is distinct from an admitted stay. Departed stays remain visible.

Only summary references, admission timing, derived existing stay label and recorded-source counts reach the table. Clinical note bodies, diagnosis codes and evidence text are excluded. Observation/assessment counts count records rather than versions; Note Entries includes existing append-only care-note corrections and is labelled accordingly. Unknown/invalid timing is not replaced with today or a source recommendation date. Initial chronology uses real instants; the date column also has an ascending instant comparator and the installed TanStack9.3.1 sortUndefined:last behaviour for interactive sorting across offsets.

The shared table provides existing per-user/page/clinic columns, sort, grouping, density and paging preferences. Count links open the actual stay's Observations, Assessments or Care Notes anchors. Admission links open the same Care Record. The new care-notes section anchor is readable and stable, with no internal UUID in the URL. A single hospitalStateTone presentation owner replaces repeated existing tone logic in the queues/record summaries/new patient table; this is current local presentation, not persisted database option/colour configuration.

## Earlier Checks — Superseded By Full Feature Validation Below

[Initial app typecheck](initial-types-interrupted.log) yielded to office priority(exit75) after type generation, so is not a pass. [Target run](targeted-lint-finding.log):8tests/2files and app typecheck passed. The supplied command also named a nonexistent historical hospital.test.ts path; Vitest ran the two actual matched files only, not a third hospital-baseline file. The later full-suite validation below includes the actual existing hospital tests. Lint then found an unused hospitalStateTone import because one pre-existing summary used an inline ternary instead of the neutral badge pattern. That actual summary now consumes the shared helper; the fix does not invent a new stay state.

## Completed Feature Validation And Built Walkthrough

[Full feature validation](full-suite-optimized-build.log):745tests/140files, type contracts, app lint, boundaries(7workspaces/1707modules), dependency pins and the complete one-worker optimized Webpack build passed. [Catalogue](catalogue.json) remains161staff/29deferred and666mounted/registered patterns. This tab adds no baseline destination or standalone route. These are scoped checks, not666accepted workflows or real grants.

Anjali/Jaipur opens the actual stay's Open Patient action, then Clinical History for Ananya Chauhan, patient SVR-PAT-00900102. [Patient chart](patient-chart.md) opens with Hospital Care active and one actual stay:1observation,1assessment and2care-note entries. It does not create a consultation or count revisions as separate observations.

- [Observation count drill](observation-drill.md) opens SVR-STY-00900102/care#observations, showing the current36.700 °C/version2. The section starts at viewportY56 below the header.
-2Entries opens the new care-notes anchor atY56 and retains the original/corrected entries. Browser Back restores the patient chart.
- [Assessment count drill](assessment-drill.md) opens the same stay's assessment section. Its recorded assessment still contains observation version1/36.800 °C with changed-source warning, rather than rewriting it to version2.
- Switching to North Clinic clears that hospital patient's chart: [unavailable state](wrong-clinic.md), zero Hospital Care tabs and zero observation-count links. Switching back to Jaipur restores the same counts without new records.
- [390px patient table](chart-narrow-before.png):document/main390/390, table scroll stays inside its container and existing tab/control wrapping remains readable. Ordinary [North clinic history](clinic-regression.md) retains its two consultations and counts with no Hospital Care tab. Fake context restored Anjali/North, viewport reset and owned tab closed; console warnings/errors empty. No new clinical/financial record was created during208browser review.

## Footer Finding And Current Remaining Gate

Review of the real one-row table found shared DataTable copy saying1Records. The shared footer now selects Record for1and Records otherwise. No per-page override or new component. The screenshot above preserves the observed pre-fix state. This is copy only: no data, count, paging, filter or selection logic changed, and no implementation-mirroring test was added.

[Post-copy UI typecheck/lint passed](footer-copy-build-interrupted.log). Its subsequent optimized build yielded to office priority(exit75,3646MiB observed under healthy-memory5120MiB allowance, ambient pressure1) during compilation. The745-test/full-build result predates this one-line copy fix; it is not relabelled as a post-copy build pass. Final rendered singular-copy verification remains open and will use the next complete current-source build rather than blind retries while office work continues. The built feature workflow proof above stands at its exact scope.

Only the owned review listener was stopped before replacing build output. No real permissions, DB/API/migration, hosting or push. Broader staff-page acceptance remains active; source authority, staff/shift policy and external integrations are not invented from these view counts.

## Later Footer Closure — 14 December 2026

The209/210optimized build and actual singular/plural table rendering now pass. [Current finance-table proof](../finance-table-209/README.md) closes the shared footer finding retained above; the earlier interruption remains historical evidence. Broader final UI acceptance is still active.
