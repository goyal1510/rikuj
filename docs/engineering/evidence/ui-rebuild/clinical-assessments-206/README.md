# Manual Clinical Assessments — Increment 206

## Gap And Implementation

Consultation overview had signed/free-text notes, independent observations and patient history but no separately attributed assessment. It now captures a manual assessment, documented certainty and clinical author, with source event timing/evidence separate from the recording actor/time. Diagnosis code/system/version are optional supplied values; code and system must travel together. No terminology, diagnosis, clinical certainty, treatment, bill or note signature is generated.

The existing care-contracts package owns typed input, version records and field metadata. Existing clinical browser storage gains an optional assessments array, preserving earlier contacts; no new storage owner, API, database or migration. The assigned doctor's existing fictional local action guard applies. Administrator clinical read access remains unchanged, without assessment write controls. This is not a production privilege rule or real access implementation.

Optional same-contact observation associations retain exact source-version snapshots with a user-supplied link basis. New selections use the displayed current version. When reopening an earlier assessment, its earlier selected version remains visible; a separate expected-current-version token detects a source changing while the editor is open. An intentionally retained historical version is supported without pretending it is current. Use Current Observation Versions explicitly replaces displayed source selections, not the previously recorded assessment. Unavailable or ambiguous associations fail, with no guessed source.

An update requires a reason and appends a version. Earlier assessment, observation and signed-note content remain independent. Retry references are checked across operations; stale assessment/source selections fail without writes. Shared appendVersion supplies the version increment mechanism. Observations and assessments now use one generic version-list presentation owned by @rikuj/ui, composed with a thin clinical WorkspaceLink adapter; no copied card/history layout. The new exact assessment-version route is centrally registered. Recorded Changes emits generic assessment recording metadata, and Patient Clinical History links its assessment count to the original contact.

## Browser Evidence So Far

On localhost, Anjali/North read the existing Ananya Shah returning consultation SVR-CON-00900162 with zero Record Assessment controls. Switching through fake entry to assigned Dr Nandini Rao exposed the editor. The original signed note from 8:16pm remained unchanged throughout the witnessed flow.

1. Recorded assessment SVR-ASM-00900165 version1 at 8:30pm with manual source attribution and no fabricated finding or diagnosis code.
2. Recorded a separate Source Text observation, then explicitly linked observation version1 with a stated basis while appending assessment version2 at 8:31pm.
3. Corrected the observation wording. [Captured overview](retained-finding.md) shows assessment version2 still holding its original observation version1 text and Observation Changed Since Assessment. The original signed narrative remains visible and unchanged.
4. Reopening Update Assessment retained version1 in its source preview. Use Current Observation Versions visibly switched the preview to observation version2. Subsequent save and navigation were attempted, but the local server exited before the exact historical page loaded. Neither successful version3 persistence nor final source-page/narrow/console checks is claimed yet.

A multi-select automation attempt encountered ambiguous combobox matching because its portal search input shares related accessible wording; scoping to the named Sheet resolved it. No duplicate option click/save was performed. The interrupted browser error tab could not be closed through the wrapper's error-page URL policy; no policy bypass or cleanup success claimed.

## Resumed Browser Proof — 8 December 2026

The bounded local server was restarted after confirming its earlier process and listener were terminal. The attempted save had persisted assessment version3 at8:32pm. [Current saved assessment](current-assessment.md) shows the revised narrative and explicitly selected observation version2; the original signed note remains unchanged. [Historical version2](historical-assessment.md) retains the original assessment and observation version1 with Later Version Exists / Observation Changed Since Assessment. Neither Record nor Update Assessment is exposed on the exact-source page.

[Patient Clinical History](patient-history.md) keeps both consultations, counting one assessment on the returning contact, not three revisions. [Recorded Changes](recorded-changes.md) shows the three generic assessment recording/update events without assessment text or codes. Its version2 row opens the exact historical source, read-only for Anjali. No duplicate assessment was created by the updates.

[390px historical detail](historical-narrow.png) has document/main widths390/390. [390px editor](editor-narrow.png) has width390/client389/scroll389. These are the visible viewport captures; internally scrolling content extends beyond the image. Dirty Close→dismiss retains the entered reason; Close→accept removes the unsaved text without a fourth version. Viewport reset, fake staff context restored to Anjali/North, owned temporary tab closed, warning/error console empty.

A later account-selector automation tried an unselected Anjali option, but the entry form already defaulted to selected Anjali. Fresh state confirmed the selection; closing the selector and continuing restored the intended account. No second account change or data write was inferred from that selector timeout.

The restarted Webpack server's macOS vmmap physical footprint was3.5GiB, peak3.8GiB after this bounded route review. This is not RSS and not proof of a leak or a full application memory benchmark. Its owned launcher was stopped after browser proof; port3191 listener was verified absent, freeing its footprint before queued validation. No other process or automation was stopped.

## Earlier Automated Attempts

[First combined run](targeted-types-lint-finding.log):23targeted tests/5files, type contracts, application and shared-UI typechecks passed. Application lint then found one unused rest-destructuring variable in assessment recording. The variable was removed by using the extracted observationRefs for the actual source-selection loop, without altering saved fields or source checks.

[Follow-through](follow-through-interrupted.log):23targeted tests passed again after the fix, and type contracts passed; the application typecheck yielded to office priority(exit75,391MiB observed, healthy-memory5120MiB allowance). This is not a completed post-fix app typecheck. A [shorter remaining workload](shorter-checks-interrupted.log), omitting those repeated typechecks, was likewise preempted as its full unit suite started(exit75,259MiB observed, standard4096MiB allowance). It did not finish the suite, lint or architecture checks. These jobs are terminal; no validation process is still queued and no further retry is running.

Earlier [format/type attempt](initial-validation-interrupted.log) completed formatting but yielded during application typechecking(exit75,1312MiB observed). All interruptions preserve the existing office-priority and memory rules. No guard limits were raised and no unrelated process/schedule was stopped. Do not label resource interruptions as test failures or passes, and do not blindly repeat the same workload while office jobs continue arriving.

## Completed Current-Source Unit, Lint And Architecture Checks

After the office backlog cleared behind its final active job and the owned dev server was stopped, the [fresh remaining-check run](completed-unit-lint-architecture.log) completed with exit0: both app/shared-UI lint, boundaries(7workspaces/1698modules),30dependency pins and the full737tests/138files passed. This includes the corrected assessment variable and all five new assessment tests. No test or lint rule was disabled. Earlier interruptions/finding above retain their actual results.

[Fresh catalogue evidence](catalogue.json):161staff/conditional concepts plus29deferred audiences;664central runtime patterns and664mounted pages; no missing concepts or mounts. These counts prove structural correspondence, not664accepted workflows. The new assessment version is a contextual route, not another baseline destination.

[One-worker optimized build attempt](optimized-build-interrupted.log) was interrupted during compilation by a newly queued office job(exit75,3122MiB observed under the approved healthy-memory5120MiB allowance, ambient pressure1). It was not a compiler error, memory-limit failure or passing build. No production smoke is claimed. [Standalone current-source app typecheck](completed-current-typecheck.log) subsequently completed with exit0; no full-build retry is running. The complete optimized build/built-page smoke remains a final acceptance gate. No repeated lint/full-suite run is needed absent a code change or new failure. Browser proof above is complete at its bounded scope. The completed standalone typecheck with unit/lint/browser proof gates the next UI increment; keep the full optimized gate open rather than substituting those checks for it. Wider hospital/ward/assignment and full staff-catalogue acceptance remain separate work; real DB/API/auth/hosting and further pushes are deferred.


## Later Optimized Gate Closed

[Increment207](../stay-clinical-207/README.md) completed742tests/139files and the full one-worker optimized Webpack build including current206source. Its built clinic regression opens the same historical assessment version2 and retained original observation, with clean console. This closes the current optimized/built-smoke gate at that bounded scope; the earlier interrupted attempts remain unmodified.
