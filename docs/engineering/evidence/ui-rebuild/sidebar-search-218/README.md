# Full-Card Actions, Sidebar Search And Detail Actions — 218

Owner: Codex. Local fictional staff-web UI only. The [current presentation contract](../../../../applications/first-flow-ui-specification.md#current-shared-page-presentation--16-december-2026) supersedes217search placement and separate desktop Edit action.

## Changes

- Shared actionable MetricCard uses a native button across its entire rectangle, including value and blank space, with pressed state and keyboard focus. Informational metrics remain informational; no invented filter action.
- Sidebar search uses one persistent workspace controller, existing shadcn/Radix Sheet/Command primitives, and Ctrl/Cmd+K. Trigger is below customer/clinic selectors and has an icon-only collapsed form. Top-bar search is removed. Mobile trigger closes navigation before opening search. Fake unsigned entry does not activate the shortcut.
- Detail PageHeader reference actions are consolidated into one dropdown. Existing Button/link action handlers, visibility predicates and disabled states stay with their owners. Patient Edit is no longer hidden in the desktop menu or duplicated outside. Saved-view Rename remains a sheet-backed action with explicit menu context.

## Verification

Results will be added only when witnessed. No DB/API, migration, hosting, real login or push.

## Witnessed Built-App Results

[Initial validation](initial-validation.log) passed shared UI typecheck/lint but rejected setting a platform-shortcut label synchronously in an effect. The label now states both Ctrl/⌘ and no platform effect is needed. [Next attempt](priority-interruption.log) was interrupted with exit75 for RCM priority; not counted as a pass. After the queue reported no active/queued job, [resumed validation](final-validation.log) exited0: app lint,752tests/141files,7-workspace/1708-module boundaries and complete185-static-page optimized build, including application TypeScript. Shared source was unchanged after its initial type/lint pass. [1251-source fingerprint](source-fingerprint.json) still matches the built source/asset set.

- Patient Directory's four hit-target buttons span the card rectangle (226px inside228px borders in the desktop check). Clicking the center/value area of Needs Review shows14records; Space on Total Patients restores120. Selected card has a visible border and pressed state. No record mutation.
- [Sidebar search at desktop](patients-sidebar-search-desktop.jpg) sits below clinic selection, with Ctrl/⌘ K shown. No Search Pages trigger exists in the top bar. The palette [desktop](search-desktop.jpg) auto-focuses its input; Escape restores the sidebar trigger. Search Collections → actual collections page and Cmd+K/Control+K → Patient Directory both work. A first broad body-selector key operation timed out; retargeting the actual focused trigger produced usable search results, then successful navigation. No application change or pass inferred from that timeout.
- Collapsed navigation retains its search icon; Control+K opens and accepts typed query. At390px with mobile navigation closed, Cmd+K opens search and accepts query. [Narrow palette](search-narrow.jpg). Opening mobile navigation then clicking Search closes that navigation and focuses the search input; one dialog remains. No document overflow.
- Patient [desktop Actions](patient-actions-wide.jpg) and [390px Actions](patient-actions-narrow.jpg) both expose Edit Details, Request Correction and Copy Reference in one menu. Selecting Edit navigates to this exact patient's existing edit form; submit controls remain inside the form. No standalone desktop Edit duplicate.
- The saved Stock Exceptions report (SVR-RPV-00900007) exposes Rename and Open Report With Selection in the same shared menu. Rename opens its existing sheet with the original name. Cancel closes without writing; Escape closes the menu. Thus a custom sheet-backed action keeps its state and focus rather than disappearing when selected.
-1280px and390px document widths match viewports. Browser warning/error log empty for final rebuilt checks. Viewport reset; final tab Patient Directory, Anjali/North, total120and no selected status filter. Nothing was committed or pushed; no database/API/hosting changes.

Earlier216/217receipts are preserved as history and do not claim to fingerprint218source.
