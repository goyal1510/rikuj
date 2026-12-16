# Nested Record Navigation — 223

Patient Scheduling now contains separate Appointments and Arrivals links. Clinical History contains Consultations, Hospital Care (where permitted), Recorded Work, Prescriptions and Investigations. The existing shared shadcn sidebar and collapsible components render these groups from central typed page metadata; no independent patient-only sidebar implementation was introduced.

Existing appointment and capture URLs remain unchanged. Arrivals has its own route, and Walk-In selects that sidebar child. Existing clinical-history landing links resolve to the explicit consultations or hospital route using the prior authorized, patient-specific hospital-first selection. Child routes remain scoped to the same patient and selected clinic. Groups with no visible children are omitted. This is browser-local visibility and fake data, not server authorization.

Workflow filters use **All Statuses**. Scheduling status controls sit in the table toolbar rather than a separate content row. Geographic state fields and internal state values are unchanged. Separate record destinations belong in sidebar navigation; local cohorts and paired workspaces (My Work/Team Work, inbox/help, dispensing/allocation work) retain local controls. This does not claim every content tab is inappropriate or migrated.

## Verification

[Final guarded validation](validation.log) passed: 756 tests / 141 files, app lint, architecture boundaries (7 workspaces / 1,715 modules), complete optimized build and TypeScript. Earlier shared UI types/lint and focused 41-test checks passed in the [initial log](initial-memory-limited-checks.log). [Documentation checks](docs-check.log) passed. Six new dynamic routes supplement the prior route set; 185 static pages remain generated. The first optimized build exceeded the 4 GiB job ceiling; it was not a passing build. The successful final build used a lower 2 GiB Node heap. The intermediate full suite found one obsolete assertion that Walk-In should select Appointments; it now correctly selects Arrivals, while booking selects Appointments. Its [failed receipt](stale-expectation-check.log) is retained rather than represented as a pass. No database/API, migration, real authentication or hosting work is included. Local and unpushed.

## Built Browser Review

- [Appointments](appointments.jpg): same Asha patient, no content tabs; All Statuses sits with search and table controls. Selecting Cancelled shows zero matching rows; restoring All Statuses restores both appointments.
- Arrivals opens its independent URL and retains active sidebar selection after reload. Asha currently has no arrival records; no record was created to manufacture data for this navigation check.
- [Clinical History](clinical-history.jpg): separate consultation and prescription views open with the correct active child and no content tabs. North hides Hospital Care. The legacy clinical-records landing resolves to Consultations for this clinic patient.
- [Hospital history](hospital-history.jpg): the existing Rohan example resolves through its legacy clinical-records URL to Hospital Care and retains the departed stay with two note entries. This is the same stay, not a new admission.
- [Narrow sidebar](narrow-sidebar.jpg): at 390×844 the drawer is 288 px wide, within the 390 px document; nested links remain available. Enter toggles a group, Tab reaches its first child, and clicking Scheduling in desktop icon mode expands the sidebar and exposes its children.
- Fake Anjali/North context, 240 px sidebar width and normal viewport restored. No record writes; temporary filter restored, directory search cleared. No browser warnings/errors observed in the final built-app check.

The route/permission tests cover reception hiding Clinical History, Hospital Care visibility by enabled site, empty-group omission and unknown-group validation. This is not real RBAC certification. Table/model filters, existing URLs and protected database files remain unchanged apart from the documented new view routes and navigation ancestry.
