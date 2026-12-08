# Structured Hospital Care Sources — Increment 207

The existing Stay Care Record now captures independent source observations and assessments, alongside its retained general care notes and investigations. Old cases without the optional arrays remain readable. Source value/uncertainty/units, clinical author and source-event timing are independent from recording actor/time. An assessment need not invent a finding or code. Selected same-stay observation versions are copied into an immutable assessment snapshot with an explicit relationship basis. Later observation corrections leave that assessment snapshot intact and visibly signal changed source versions.

## Ownership And Boundaries

The existing clinical contract owns schemas/fields, assessment-to-observation snapshot checks and value representations. Existing observation/assessment editors now accept an explicit context-specific recording callback; a hospital stay is never fabricated into a consultation. Versioned cards, source details and source previews are reused. Pure selectRecordVersion in the existing values package owns canonical exact-version selection for both consultation and stay sources. Central hospital metadata owns two new read-only source routes. Stay History links every recording/update to its actual version.

The hospital owner resolves the real scoped stay and readable patient, requires its existing admitted-care context and uses the existing hospital-clinical/hospital-nursing fixture capture duties. Both may record attributed supplied documentation; this is not a new real grant, clinical authorship, sign-off or accepted ward/shift responsibility. The local own-recorder correction boundary matches existing care-note capture, not a universal amendment rule. Missing source, stale version, ambiguous identity, mismatched receipt or wrong scope rejects without writes. Updating a stay cannot overwrite a different scope with the same reference. Hospital source receipts protect retry across the two new capture commands; no platform-wide or live API replay guarantee is implied.

Local HOBS/HASM example references distinguish these fictional stay sources from consultation sources; they are used for routing/reference, not default table columns. This does not select or migrate production identifier kinds/allocators. Actual public-ID/UUID/audit policy remains in the existing database contracts. No new browser-store owner, database/API/migration, hosted action or external request.

## Automated Proof

The [initial target run](initial-targeted-fixture-failure.log) passed17checks and failed one ambiguity assertion. Investigation showed its test fixture compared object identity across separate JSON store reads, so the duplicate was never inserted. The corrected fixture identifies the actual scoped parent and now tests a real ambiguous source; a separate negative uses an actual source from another stay rather than a missing reference. [Final targeted run](targeted-types-lint.log):18tests/4files, app typecheck/lint and boundaries passed.

[Full current-source validation and optimized build](full-suite-optimized-build.log):742tests/139files, type contracts and dependency pins passed. Explicit Webpack compilation(25.3seconds), full TypeScript(10.6seconds), one-worker page collection, all185static outputs, optimization and tracing completed with exit0. The standard resource profile applied(4096MiB job/3072MiB default Node); build Node old-space was reduced to2048MiB with existing instrumentation preserved. No checks/worker guards were disabled or memory limits raised. Earlier206priority interruptions remain historical results.

[Catalogue](catalogue.json):161staff/conditional +29deferred baseline destinations;666registered/mounted patterns with no missing mappings. Route counts are not666accepted workflows. This complete build also includes the earlier203–206code; built clinic regression below closes their current optimized gate at the witnessed scope.

## Built Browser Walkthrough

Anjali/North initially could not open this hospital-only route and reached the existing My Day fallback. After selecting Jaipur Hospital, existing Ananya Chauhan stay SVR-STY-00900102 retained its two general care-note entries and Admitted state, with zero observation/assessment capture controls for Anjali.

- Kavita/Jaipur records [supplied observation](nurse-observation.md) SVR-HOBS-00000001 at9:14pm:36.800 °C, supplied ward sheet, morning source timing explicitly without an exact measurement time. No normal/abnormal interpretation or conversion.
- Dr Nandini/Jaipur sees the same source with zero Correct Observation controls for the nurse's entry. The doctor records [assessment](doctor-assessment.md) SVR-HASM-00000001 at9:15pm, using the supplied provisional narrative/qualified source author and deliberately selecting observation version1.
- Nurse sees zero Update Assessment controls for that doctor's capture, then appends an own observation correction to36.700 °C. [Retained assessment](retained-assessment.md) still contains36.800 °C/version1 and flags Observation Changed Since Assessment. General care notes and actual stay state remain unchanged.
- [Exact historical observation](historical-observation.md) and [exact assessment](exact-assessment.md) use hospital-owned routes and shared source details, with no write controls. Malformed version01 [does not fall back](invalid-version.md).
- [Stay History](stay-history.md) has10events: the three new source recordings/updates plus the original seven facts. Observation Recorded opens exact version1, not the current version2. Source body/values are not added to that summary table.
- [390px source](source-narrow.png):document/main390/390. [Correction Sheet](correction-narrow.png):width390/client389/scroll389. Dirty Close→dismiss retains the entered reason; accepting discard leaves observation version2, with no third version. Images are viewport captures of internally scrollable content.
- Restoring Anjali/North and opening [built consultation assessment version2](built-clinic-regression.md) retains its old finding, Later Version Exists and changed-source indicator. Console warning/error entries empty; viewport reset, owned tab closed.

All browser records are fictional local storage, separate from Git recovery. No actual clinical care, staff assignment, billing, medicine, sign-off, discharge or receipt event is inferred from source capture. Actual hospital-source aggregation into Patient Clinical History is the next connecting UI gap; real permissions, interfaces and policy remain deferred.
