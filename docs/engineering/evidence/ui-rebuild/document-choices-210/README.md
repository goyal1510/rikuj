# Readable Source Document Choices — Increment210

Owner: Codex. Local fictional staff UI,14December2026. Continues reconciled R02 without a new sharing, clinical, access or release policy.

## Finding And Change

Sharing selection and both referral document selectors showed filenames alone. Same-named copies could not be distinguished by purpose or recording context even though commands correctly bind exact document metadata. The existing source-selection owner now supplies one scoped choice projection to all three consumers: filename, recorded purpose and site-timezone recording label, retaining the original public reference as the internal picker value. It reuses the existing shared recorded-label formatter; no second label format or generic UI primitive is introduced.

Choice population validates the existing local context and readable patient, then filters the exact patient/business/clinic. It does not include other patients, sites or businesses, infer document versions, change source records or grant access. Same human labels are not identity keys; the labelled recording time retains the existing minute presentation, so the projection does not claim labels are globally unique. Exact metadata/history remain authoritative.

## Tests And Current Limits

Two added cases cover same-named copies with distinct purposes/recording days, stable internal selection values without showing hashes/IDs, unchanged input data and excluded patient/site/business populations. The consolidated full validation passed751tests/141files, type contracts, app lint,7workspace boundaries/1708modules and30dependency pins. [Full output](full-suite-build-interrupted.log). Its production build was interrupted by sustained system memory pressure (supervisor75; observed503MiBunder5120MiBallowance, pressure2). This is not a compiler-error or build-pass claim. Existing disclosure and correction tests retain exact-version freezing, reviewer/check/recipient bases, late old-version receipt, stale-source/retry and actual later correction result boundaries.

## Development Browser Witness

Anjali/North opens existing Mira Personal Copy Request, then Actions→Revise Selection. [Observed choice](selection-choices-dev.md) includes rikuj-patient-evidence.txt, Prior Appointment Note and Recorded2Dec2026in the same shared searchable control. The existing selected document remains selected; no selection revision is saved. Cancel returns to the same request.

Record Account→Approval Account for current selection2is attempted with filled source fields. [Blocked result](unfrozen-approval-blocked-dev.md): Freeze The Exact Selection Before Reviewing It. Own unsaved form values are discarded through the normal confirmation; [request remains Selection Draft](unchanged-request-dev.md). No approval, release, recipient grant, file transmission or source change occurs. Fake context remains Anjali/North, viewport reset, console warnings/errors empty and owned tab closed.

## Optimized Follow-Through And R02 Acceptance

After the earlier pressure interruption, macOS pressure was directly observed normal(level1) and the shared queue idle. A narrower build-only command then passed under the unchanged resource guard: [optimized build](optimized-build.log), one worker,185static pages and full Next TypeScript checking; no full-suite/lint repetition and no disabled checking. This is the same209/210source tested above.

The optimized server reopened the same Mira request and [the original selected choice](choices-built.md). [390px selector](choice-narrow-built.jpg) was visually reviewed: dialog256px, document390px, long choice wraps inside the control, selected count1and original source/recipient text retained. Closing the picker and Cancel saved no revision. The fake account/site remains Anjali/North and console warnings/errors were empty.

R02is closed at its specified local UI scope using current source review,23passing disclosure/correction regression cases in the751-test suite, the unchanged earlier [document workflow browser audit](../audit-177/resume-2026-12-07/autoqa-evidence/b08-flow.md) and current picker/unfrozen-approval witnesses. That evidence covers exact selection metadata, changed recipient/version without inherited checks, missing/uncertain evidence, real later compatible correction results, unchanged original source records and scope/retry boundaries. The changed picker is additionally proved on the optimized build. Existing approval/refusal/release/receipt records remain supplied local source accounts, not legal authority or actual transmission. No new permission, document sharing or live action is activated.
