# Shared Action Menus And Click-To-Copy References — 221

Local fictional staff-web UI scope. The patient screenshot is an example, not the implementation boundary.

## Shared Contract

- `@rikuj/ui/action-icon` owns typed action meanings rendered through UiIcon/Lucide at the existing size/stroke. Page owners explicitly select the intent; runtime labels are not parsed to guess an icon. Existing icons are preserved.
- Existing page/record/row menu items and page-level CTAs receive meaningful leading icons. Saved-view sheet launchers and Support Request use the same owner. Sort commands reuse the owner; selection checkboxes/radio options and informational notifications keep their native indicators.
- RecordReference is shared across record families. The displayed reference is the copy action, with one leading copy icon. No separate Copy Reference row. On successful copy the icon becomes a check, tooltip becomes Copied, and an sr-only live announcement replaces the bulky visible success caption. Clipboard failure retains a compact visible fallback; no claim of testing failure injection unless recorded below.
- Actions retain labels, hrefs, handlers, disabled states and permission conditions. No business, clinical or financial authority is added. User/business names and underlying references are unchanged.

## Review And Validation

Results will be recorded when witnessed. No DB/API, migration, hosting or push.

## Witnessed Verification

[Validation](validation.log) exited0: app lint,754tests/141files, public type contracts,7-workspace/1709-module boundaries and complete185-static-page optimized Webpack build including application TypeScript. Shared UI typecheck/lint passed in the [prior check](priority-interruption.log) before that job yielded with exit75 for RCM priority; that interruption itself is not a pass. [Initial typecheck](initial-typecheck.log) caught an optional feedback/reference guard, which was corrected before the later checks. [1253-file source/export-contract fingerprint](source-fingerprint.json) remains unchanged since the successful build.

[Presentation-only AST audit](presentation-only-ast-audit.json) checked120modified app/shared-table files against HEAD, excluding only the new icon imports/elements and whitespace. No other labels, route/permission props, handlers or control-flow differences. It intentionally excludes the reference control's new feedback/copy UI and the new shared icon module. [Initial render-site inventory](action-icon-inventory.json) records276annotated app sites; explicit saved-view and support launchers bring this to278app render sites, plus shared sort/reference controls. These are render sites, not278unique business actions. Existing icons were retained, avoiding duplicates.

[Patient menu](patient-menu.jpg): Edit Details, Request Correction and the reference itself, each with one16px UiIcon. [Actual copy receipt](patient-menu-copy.json): clicking SVR-PAT-00000002 writes that exact value to the clipboard, swaps the copy icon for a check and sets Copied tooltip. Menu remains three items/high115px, with an sr-only live announcement rather than another visible caption. [Copied screenshot](patient-menu-copied.jpg). The clipboard was initially empty; the clipboard helper rejected writing an empty item array, so it was returned to empty using its supported writeText operation. No private clipboard contents were logged or saved. Reopening the menu restores the copy icon. Copy-denied failure injection was not performed; its compact fallback is source-reviewed only.

Selecting Edit still opens the same patient's edit form and preserves its form submit controls. [Representative menu audit](sample-menu-icon-audit.json): appointment commands, bill-draft actions, saved-report row actions and shared sort commands each render exactly one icon per visible action. Saved Selection opens the same saved view, Rename opens the existing sheet with the original name, Cancel leaves it unchanged. No archive/check-in/cancellation or financial action was executed. [Appointment menu](appointment-menu.jpg) shows this is not a patient-only implementation.

[390px patient menu](patient-menu-narrow.jpg): three items, one icon each,115px high;185px menu fits the390px document with no overflow. Final browser warning/error log empty. Viewport reset; final review tab is Kabir's record with Actions open, fake Anjali/North and the user's existing sidebar width retained. No record data was mutated. This increment is local/unpushed after2ae1c28; no DB/API, migration or hosting changes.
